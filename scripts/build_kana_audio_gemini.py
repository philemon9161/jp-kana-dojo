r"""Batch Japanese vocabulary MP3 synthesizer for 五十音道場 using Gemini Native TTS.

Supports batched synthesis (e.g. 16-18 words per API request, separated by clear pauses
and split via ffmpeg silencedetect with exact segment count verification) so all 135
vocabulary words complete within ~8 API requests (< 10 RPD free tier limit).

Preserves the 104 open-source human-recorded Gojuon kana MP3s untouched.

Usage:
  $env:GEMINI_API_KEY = [Environment]::GetEnvironmentVariable("GEMINI_API_KEY", "User")
  python scripts/build_kana_audio_gemini.py --voice Aoede --batch-size 18
"""

from __future__ import annotations

import argparse
import base64
import hashlib
import json
import os
import re
import shutil
import subprocess
import time
import urllib.error
import urllib.request
import wave
from pathlib import Path

ROOT_DIR = Path(__file__).resolve().parent.parent
DATA_JS = ROOT_DIR / "kana_data.js"
AUDIO_DIR = ROOT_DIR / "audio" / "nanami"
STAGING_DIR = ROOT_DIR / "audio" / "_gemini_staging"
MANIFEST_JS = ROOT_DIR / "kana_audio_manifest.js"

MODEL = "gemini-2.5-flash-preview-tts"
API_URL = f"https://generativelanguage.googleapis.com/v1beta/models/{MODEL}:generateContent"


def make_filename(text: str) -> str:
    digest = hashlib.md5(text.encode("utf-8")).hexdigest()[:10]
    return f"k_{digest}.mp3"


def extract_kana_and_words(js_text: str) -> tuple[list[str], list[str]]:
    kana_seen: dict[str, None] = {}
    for m in re.finditer(r'\bhira:\s*"([^"]+)"', js_text):
        kana_seen.setdefault(m.group(1), None)

    word_seen: dict[str, None] = {}
    for m in re.finditer(r'\bjp:\s*"([^"]+)"', js_text):
        w = m.group(1)
        if w not in kana_seen:
            word_seen.setdefault(w, None)

    return list(kana_seen.keys()), list(word_seen.keys())


def call_gemini_tts(prompt: str, voice_name: str, api_key: str) -> bytes:
    payload = {
        "contents": [{"parts": [{"text": prompt}]}],
        "generationConfig": {
            "responseModalities": ["AUDIO"],
            "speechConfig": {
                "voiceConfig": {
                    "prebuiltVoiceConfig": {"voiceName": voice_name}
                }
            },
        },
    }
    body_bytes = json.dumps(payload).encode("utf-8")

    last_err = ""
    for attempt in range(4):
        req = urllib.request.Request(
            API_URL,
            data=body_bytes,
            headers={
                "Content-Type": "application/json",
                "x-goog-api-key": api_key,
            },
            method="POST",
        )
        try:
            with urllib.request.urlopen(req, timeout=120) as resp:
                data = json.loads(resp.read().decode("utf-8"))
            part = data["candidates"][0]["content"]["parts"][0]["inlineData"]
            return base64.b64decode(part["data"])
        except urllib.error.HTTPError as e:
            err_text = e.read().decode("utf-8", errors="replace")
            last_err = f"HTTP {e.code}: {err_text[:350]}"
            if e.code == 429:
                if "PerDay" in err_text or "free_tier_requests" in err_text:
                    raise RuntimeError(f"Daily quota exhausted: {last_err}") from e
                time.sleep(25)
            elif e.code >= 500:
                time.sleep(4 * (attempt + 1))
            else:
                raise RuntimeError(last_err) from e
        except Exception as exc:  # noqa: BLE001
            last_err = str(exc)
            time.sleep(3 * (attempt + 1))

    raise RuntimeError(f"Gemini TTS failed after retries: {last_err}")


def detect_speech_segments(wav_path: Path, ffmpeg_bin: str, expected_count: int) -> list[tuple[float, float]] | None:
    """Detect speech segments using ffmpeg silencedetect across adaptive thresholds."""
    with wave.open(str(wav_path), "rb") as wf:
        total_dur = wf.getnframes() / float(wf.getframerate())

    # Try silence durations from strict to relaxed to match exact expected_count
    candidates = [
        (-42, 0.55),
        (-40, 0.45),
        (-38, 0.40),
        (-44, 0.65),
        (-36, 0.35),
        (-45, 0.50),
        (-35, 0.30),
    ]
    best_segs: list[tuple[float, float]] | None = None
    best_diff = 999

    for db, min_sil in candidates:
        res = subprocess.run(
            [
                ffmpeg_bin, "-i", str(wav_path),
                "-af", f"silencedetect=noise={db}dB:d={min_sil}",
                "-f", "null", "-",
            ],
            capture_output=True,
            text=True,
        )
        starts = [float(x) for x in re.findall(r"silence_start:\s*([\d.]+)", res.stderr)]
        ends = [float(x) for x in re.findall(r"silence_end:\s*([\d.]+)", res.stderr)]

        # Pair silence intervals
        silences: list[tuple[float, float]] = []
        for idx, st in enumerate(starts):
            en = ends[idx] if idx < len(ends) else total_dur
            silences.append((st, en))

        # Invert silences to speech segments
        segs: list[tuple[float, float]] = []
        cursor = 0.0
        for st, en in silences:
            if st - cursor >= 0.16:
                segs.append((max(0.0, cursor - 0.04), min(total_dur, st + 0.08)))
            cursor = en
        if total_dur - cursor >= 0.16:
            segs.append((max(0.0, cursor - 0.04), total_dur))

        diff = abs(len(segs) - expected_count)
        if diff < best_diff:
            best_diff = diff
            best_segs = segs
        if len(segs) == expected_count:
            return segs

    print(f"  [WARN] Segment count mismatch: got {len(best_segs) if best_segs else 0}, expected {expected_count}", flush=True)
    return None


def synth_batch(
    batch_idx: int,
    words: list[str],
    voice_name: str,
    api_key: str,
    ffmpeg_bin: str,
) -> bool:
    # Use clear numbered-free line breaks with explicit 1.2s pause instruction
    lines = "\n\n".join(f"{w}。" for w in words)
    prompt = (
        f"Read the following {len(words)} Japanese vocabulary words one by one in a warm, "
        "clear standard Tokyo Japanese teacher voice. Pause for about 1.2 seconds of complete "
        "silence after each word. Do not read numbers, do not add explanations, and do not skip any word:\n\n"
        f"{lines}"
    )

    print(f"[batch {batch_idx}] Requesting {len(words)} words ({words[0]} .. {words[-1]})...", flush=True)
    pcm_bytes = call_gemini_tts(prompt, voice_name, api_key)

    batch_wav = STAGING_DIR / f"_batch_{batch_idx:02d}.wav"
    with wave.open(str(batch_wav), "wb") as wf:
        wf.setnchannels(1)
        wf.setsampwidth(2)
        wf.setframerate(24000)
        wf.writeframes(pcm_bytes)

    segs = detect_speech_segments(batch_wav, ffmpeg_bin, len(words))
    if not segs or len(segs) != len(words):
        return False

    for w, (st, en) in zip(words, segs):
        out_mp3 = STAGING_DIR / make_filename(w)
        subprocess.run(
            [
                ffmpeg_bin, "-y",
                "-ss", f"{st:.3f}",
                "-to", f"{en:.3f}",
                "-i", str(batch_wav),
                "-ar", "24000", "-ac", "1", "-b:a", "96k",
                str(out_mp3), "-loglevel", "error",
            ],
            check=True,
        )
        assert out_mp3.exists() and out_mp3.stat().st_size > 800, f"Clip too small for {w}"

    batch_wav.unlink(missing_ok=True)
    print(f"[batch {batch_idx}] OK! Split into {len(words)} clean MP3s.", flush=True)
    return True


def main() -> None:
    parser = argparse.ArgumentParser(description="Build Gemini Native TTS MP3 audio for 五十音道場 vocabulary")
    parser.add_argument("--voice", default="Aoede", help="Gemini prebuilt voice name (default: Aoede)")
    parser.add_argument("--batch-size", type=int, default=18, help="Words per API request (default: 18)")
    parser.add_argument("--force", action="store_true", help="Regenerate already staged MP3s")
    args = parser.parse_args()

    api_key = os.environ.get("GEMINI_API_KEY", "").strip()
    if not api_key:
        raise SystemExit("ERROR: GEMINI_API_KEY is not set.")

    ffmpeg_bin = shutil.which("ffmpeg")
    if not ffmpeg_bin:
        raise SystemExit("ERROR: ffmpeg not found in PATH.")

    js_text = DATA_JS.read_text(encoding="utf-8")
    kana_list, word_list = extract_kana_and_words(js_text)
    STAGING_DIR.mkdir(parents=True, exist_ok=True)
    AUDIO_DIR.mkdir(parents=True, exist_ok=True)

    pending = [
        w for w in word_list
        if args.force or not (STAGING_DIR / make_filename(w)).exists()
        or (STAGING_DIR / make_filename(w)).stat().st_size < 1000
    ]
    print(
        f"[gemini-tts] Kana preserved: {len(kana_list)} | Total words: {len(word_list)} | "
        f"Pending: {len(pending)} (batch_size={args.batch_size})",
        flush=True,
    )

    batches = [pending[i:i + args.batch_size] for i in range(0, len(pending), args.batch_size)]
    failed_batches = 0

    for idx, batch in enumerate(batches, 1):
        ok = synth_batch(idx, batch, args.voice, api_key, ffmpeg_bin)
        if not ok:
            failed_batches += 1
        if idx < len(batches):
            # Stay gently under 3 RPM free-tier burst limit
            time.sleep(21)

    # Final verification of all words
    still_missing = [
        w for w in word_list
        if not (STAGING_DIR / make_filename(w)).exists()
        or (STAGING_DIR / make_filename(w)).stat().st_size < 800
    ]
    if still_missing:
        print(f"[gemini-tts] Incomplete: {len(still_missing)} words remaining ({failed_batches} failed batches). Re-run to finish.", flush=True)
        raise SystemExit(1)

    # Copy all staged word MP3s into audio/nanami (never touching the 104 human kana MP3s)
    kana_files = {make_filename(k) for k in kana_list}
    for w in word_list:
        fname = make_filename(w)
        assert fname not in kana_files, f"Hash collision with kana file: {w}"
        shutil.copy2(STAGING_DIR / fname, AUDIO_DIR / fname)

    all_texts = kana_list + word_list
    files_map = {t: make_filename(t) for t in all_texts}
    manifest = {
        "defaultVoice": "nanami",
        "voices": [{"id": "nanami", "label": f"女聲 (Gemini {args.voice})"}],
        "basePath": "audio",
        "files": files_map,
    }
    manifest_code = (
        "/* Auto-generated by scripts/build_kana_audio_gemini.py — do not edit manually */\n"
        "(function (global) {\n"
        '  "use strict";\n'
        "  global.KANA_AUDIO_MANIFEST = "
        + json.dumps(manifest, ensure_ascii=False, indent=2)
        + ";\n"
        "})(window);\n"
    )
    MANIFEST_JS.write_text(manifest_code, encoding="utf-8")

    shutil.rmtree(STAGING_DIR, ignore_errors=True)
    total_kb = sum(p.stat().st_size for p in AUDIO_DIR.glob("*.mp3")) / 1024
    print(f"[gemini-tts] DONE! {len(all_texts)} clips in manifest ({len(kana_list)} human kana + {len(word_list)} Gemini {args.voice} words) | Total: {total_kb:.1f} KB", flush=True)


if __name__ == "__main__":
    main()
