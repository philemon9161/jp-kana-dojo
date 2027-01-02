r"""Batch Japanese vocabulary MP3 synthesizer for 五十音道場 using edge-tts (NanamiNeural).

- Preserves the 104 MIT open-source human-recorded Gojuon kana MP3s untouched.
- Synthesizes all 135 vocabulary words (from kana_data.js `jp: "..."` fields)
  using `ja-JP-NanamiNeural` at natural speed (`rate="+0%"`), passing unambiguous
  Kanji forms where available so the Japanese TTS engine resolves standard Tokyo
  pitch accent accurately.

Usage:
  .\.venv\Scripts\python.exe scripts/build_kana_audio.py --voice nanami --force
"""

from __future__ import annotations

import argparse
import asyncio
import hashlib
import json
import re
from pathlib import Path

import edge_tts

KANA_DIR = Path(__file__).resolve().parent.parent
DATA_JS = KANA_DIR / "kana_data.js"
AUDIO_ROOT = KANA_DIR / "audio"
MANIFEST_JS = KANA_DIR / "kana_audio_manifest.js"

VOICE_MAP = {
    "nanami": "ja-JP-NanamiNeural",
    "keita": "ja-JP-KeitaNeural",
}

VOICE_LABELS = {
    "nanami": "女聲 (Nanami)",
    "keita": "男聲 (Keita)",
}

# Unambiguous Kanji forms to guide accurate standard Tokyo pitch accent.
# Words with multiple readings (e.g. 明日 あす/あした, 私 わたくし/わたし, 日本 にっぽん/にほん)
# are intentionally kept in hiragana so the reading matches `jp` 100%.
KANJI_ACCENT_GUIDES = {
    "あめ": "雨",
    "いぬ": "犬",
    "うみ": "海",
    "えき": "駅",
    "おちゃ": "お茶",
    "かさ": "傘",
    "きって": "切手",
    "くつ": "靴",
    "けしき": "景色",
    "こども": "子供",
    "さくら": "桜",
    "しお": "塩",
    "すし": "寿司",
    "せかい": "世界",
    "たまご": "卵",
    "ちず": "地図",
    "てがみ": "手紙",
    "とけい": "時計",
    "なつ": "夏",
    "にく": "肉",
    "ねこ": "猫",
    "のり": "海苔",
    "はな": "花",
    "ひと": "人",
    "ふゆ": "冬",
    "へや": "部屋",
    "ほし": "星",
    "みず": "水",
    "むし": "虫",
    "めがね": "眼鏡",
    "もも": "桃",
    "やま": "山",
    "ゆき": "雪",
    "よる": "夜",
    "らいねん": "来年",
    "りんご": "林檎",
    "るす": "留守",
    "れきし": "歴史",
    "ろうそく": "蝋燭",
    "みずをのむ": "水を飲む",
    "ほんをよむ": "本を読む",
    "ほん": "本",
    "あい": "愛",
    "あお": "青",
    "いえ": "家",
    "うえ": "上",
    "あか": "赤",
    "いけ": "池",
    "こえ": "声",
    "かお": "顔",
    "あさ": "朝",
    "すいか": "西瓜",
    "かに": "蟹",
    "はし": "箸",
    "みみ": "耳",
    "ゆめ": "夢",
    "みかん": "蜜柑",
    "かわ": "川",
    # Dakuon & Youon vocabulary accent guides (unambiguous Kanji only)
    "がっこう": "学校",
    "ぎんこう": "銀行",
    "ぐあい": "具合",
    "げんき": "元気",
    "ごはん": "ご飯",
    "ざっし": "雑誌",
    "じかん": "時間",
    "かぜ": "風",
    "かぞく": "家族",
    "だいがく": "大学",
    "はなぢ": "鼻血",
    "ちぢむ": "縮む",
    "つづく": "続く",
    "みかづき": "三日月",
    "でんしゃ": "電車",
    "でんわ": "電話",
    "まど": "窓",
    "かばん": "鞄",
    "えび": "海老",
    "ぶた": "豚",
    "べんとう": "弁当",
    "ぼうし": "帽子",
    "てんぷら": "天ぷら",
    "さんぽ": "散歩",
    "きゅうり": "胡瓜",
    "きょう": "今日",
    "きょうと": "京都",
    "しゃしん": "写真",
    "しゅくだい": "宿題",
    "しょうゆ": "醤油",
    "ちゅうい": "注意",
    "こんにゃく": "蒟蒻",
    "ぎゅうにゅう": "牛乳",
    "ひょうか": "評価",
    "みょうじ": "名字",
    "りゃくご": "略語",
    "りゅうがく": "留学",
    "りょこう": "旅行",
    "りょうり": "料理",
    "ぎゅうにく": "牛肉",
    "ぎゅうどん": "牛丼",
    "ぎょうざ": "餃子",
    "ぎょうれつ": "行列",
    "じゅうしょ": "住所",
    "さんびゃく": "三百",
    "びょういん": "病院",
    "びょうき": "病気",
    "はっぴょう": "発表",
}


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


def make_filename(text: str) -> str:
    digest = hashlib.md5(text.encode("utf-8")).hexdigest()[:10]
    return f"k_{digest}.mp3"


def tts_input_for(word: str) -> tuple[str, str]:
    """Return (tts_text, rate) with Kanji accent guide at natural +0% rate."""
    return KANJI_ACCENT_GUIDES.get(word, word), "+0%"


async def synth_one(
    sem: asyncio.Semaphore,
    text: str,
    voice_name: str,
    out_path: Path,
    force: bool,
) -> tuple[str, bool, str]:
    if not force and out_path.exists() and out_path.stat().st_size > 200:
        return text, True, "cached"

    tts_text, rate = tts_input_for(text)
    async with sem:
        last_err = ""
        for attempt in range(3):
            try:
                comm = edge_tts.Communicate(text=tts_text, voice=voice_name, rate=rate)
                await comm.save(str(out_path))
                if out_path.exists() and out_path.stat().st_size > 200:
                    return text, True, "ok"
                last_err = "empty file"
            except Exception as exc:  # noqa: BLE001
                last_err = str(exc)
                await asyncio.sleep(0.8 * (attempt + 1))
        return text, False, last_err


async def build_voice(voice_key: str, force: bool, concurrency: int) -> None:
    voice_name = VOICE_MAP[voice_key]
    js_text = DATA_JS.read_text(encoding="utf-8")
    kana_list, word_list = extract_kana_and_words(js_text)

    out_dir = AUDIO_ROOT / voice_key
    out_dir.mkdir(parents=True, exist_ok=True)

    print(
        f"[kana-tts] Voice: {voice_key} ({voice_name}, rate=+0%) | "
        f"Kana preserved: {len(kana_list)} | Words to build: {len(word_list)}",
        flush=True,
    )
    sem = asyncio.Semaphore(concurrency)
    tasks = [
        synth_one(sem, w, voice_name, out_dir / make_filename(w), force)
        for w in word_list
    ]
    results = await asyncio.gather(*tasks)

    ok_count = sum(1 for _, ok, _ in results if ok)
    cached_count = sum(1 for _, ok, status in results if ok and status == "cached")
    failed = [(t, err) for t, ok, err in results if not ok]

    print(f"[kana-tts] Done: {ok_count}/{len(word_list)} OK ({cached_count} cached, {len(failed)} failed)", flush=True)
    for t, err in failed[:10]:
        print(f"  FAILED: {t} -> {err}", flush=True)
    if failed:
        raise SystemExit(1)

    available_voices = []
    for vk in VOICE_MAP:
        vdir = AUDIO_ROOT / vk
        if vdir.is_dir() and any(vdir.glob("*.mp3")):
            available_voices.append({"id": vk, "label": VOICE_LABELS[vk]})

    all_texts = kana_list + word_list
    kana_aliases = {"ぢ": "じ", "づ": "ず", "を": "お"}
    files_map = {t: make_filename(kana_aliases.get(t, t)) for t in all_texts}
    manifest = {
        "defaultVoice": "nanami" if any(v["id"] == "nanami" for v in available_voices) else available_voices[0]["id"],
        "voices": available_voices,
        "basePath": "audio",
        "files": files_map,
    }

    manifest_code = (
        "/* Auto-generated by scripts/build_kana_audio.py — do not edit manually */\n"
        "(function (global) {\n"
        '  "use strict";\n'
        "  global.KANA_AUDIO_MANIFEST = "
        + json.dumps(manifest, ensure_ascii=False, indent=2)
        + ";\n"
        "})(window);\n"
    )
    MANIFEST_JS.write_text(manifest_code, encoding="utf-8")
    total_kb = sum(p.stat().st_size for p in out_dir.glob("*.mp3")) / 1024
    print(f"[kana-tts] Manifest written: {MANIFEST_JS.name} ({len(all_texts)} clips) | Total size ({voice_key}): {total_kb:.1f} KB", flush=True)


def main() -> None:
    parser = argparse.ArgumentParser(description="Build edge-tts MP3 audio for 五十音道場 vocabulary")
    parser.add_argument("--voice", choices=list(VOICE_MAP.keys()), default="nanami")
    parser.add_argument("--force", action="store_true", help="Regenerate existing vocabulary MP3 files")
    parser.add_argument("--concurrency", type=int, default=6)
    args = parser.parse_args()
    asyncio.run(build_voice(args.voice, args.force, args.concurrency))


if __name__ == "__main__":
    main()
