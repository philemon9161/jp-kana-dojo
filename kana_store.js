/* ==========================================================================
   日々日本語・五十音道場 — Progress & Mastery Store (window.KANA_STORE)
   - Namespaced localStorage ready for multi-profile merge with jp_daily_duo
   - Tracks per-kana mastery levels (0..3), cleared row hanko stamps,
     blitz high score, max combo, and weakest kana list
   ========================================================================== */
(function (global) {
  "use strict";

  var KEY_PREFIX = "jp_daily:kana:v1:";
  var ACTIVE_PROFILE_KEY = "jp_daily:v3:active_profile";

  function getActiveProfileId() {
    try {
      var id = global.localStorage && global.localStorage.getItem(ACTIVE_PROFILE_KEY);
      if (id && id.trim()) return id.trim();
    } catch (_e) {}
    return "default";
  }

  function getStorageKey() {
    return KEY_PREFIX + getActiveProfileId();
  }

  function defaultState() {
    return {
      version: 1,
      kana: {},          // { [id]: { seen, correct, wrong, streak, level } }
      clearedRows: {},   // { [rowId]: timestamp } (Hiragana dojo)
      clearedKataRows: {}, // { [rowId]: timestamp } (Katakana dojo)
      stats: {
        totalAnswered: 0,
        totalCorrect: 0,
        bestBlitzScore: 0,
        bestCombo: 0,
        matchCleared: 0,
        puzzleCleared: 0,
        twinCleared: 0
      }
    };
  }

  function load() {
    try {
      var raw = global.localStorage && global.localStorage.getItem(getStorageKey());
      if (!raw) return defaultState();
      var parsed = JSON.parse(raw);
      var base = defaultState();
      if (parsed && typeof parsed === "object") {
        base.kana = parsed.kana || {};
        base.clearedRows = parsed.clearedRows || {};
        base.clearedKataRows = parsed.clearedKataRows || {};
        base.stats = Object.assign(base.stats, parsed.stats || {});
      }
      return base;
    } catch (_e) {
      return defaultState();
    }
  }

  function save(state) {
    try {
      if (global.localStorage) {
        global.localStorage.setItem(getStorageKey(), JSON.stringify(state));
      }
    } catch (_e) {}
  }

  function computeLevel(rec) {
    if (!rec || (rec.correct === 0 && rec.wrong === 0 && rec.seen === 0)) return 0;
    var total = rec.correct + rec.wrong;
    var acc = total > 0 ? rec.correct / total : 0;
    if (rec.correct >= 4 && acc >= 0.8 && rec.streak >= 2) return 3; // 精通 (matcha)
    if (rec.correct >= 2 && acc >= 0.6) return 2;                    // 熟悉 (yamabuki)
    return 1;                                                         // 練習中 (indigo-tint)
  }

  function markSeen(kanaId) {
    if (!kanaId) return;
    var state = load();
    var rec = state.kana[kanaId] || { seen: 0, correct: 0, wrong: 0, streak: 0, level: 0 };
    rec.seen += 1;
    rec.level = Math.max(rec.level, 1);
    state.kana[kanaId] = rec;
    save(state);
  }

  function recordAnswer(kanaId, isCorrect, currentCombo) {
    var state = load();
    state.stats.totalAnswered += 1;
    if (isCorrect) state.stats.totalCorrect += 1;
    if (currentCombo && currentCombo > state.stats.bestCombo) {
      state.stats.bestCombo = currentCombo;
    }
    if (kanaId) {
      var rec = state.kana[kanaId] || { seen: 0, correct: 0, wrong: 0, streak: 0, level: 0 };
      rec.seen += 1;
      if (isCorrect) {
        rec.correct += 1;
        rec.streak += 1;
      } else {
        rec.wrong += 1;
        rec.streak = 0;
      }
      rec.level = computeLevel(rec);
      state.kana[kanaId] = rec;
    }
    save(state);
    return state;
  }

  function markRowCleared(rowId, script) {
    if (!rowId) return;
    var state = load();
    if (script === "kata") {
      state.clearedKataRows[rowId] = Date.now();
    } else {
      state.clearedRows[rowId] = Date.now();
    }
    save(state);
  }

  function recordBlitzScore(score, maxCombo) {
    var state = load();
    if (score > state.stats.bestBlitzScore) state.stats.bestBlitzScore = score;
    if (maxCombo > state.stats.bestCombo) state.stats.bestCombo = maxCombo;
    save(state);
  }

  function incrementGameClear(key) {
    var state = load();
    if (typeof state.stats[key] === "number") {
      state.stats[key] += 1;
      save(state);
    }
  }

  function getKanaLevel(kanaId) {
    var state = load();
    var rec = state.kana[kanaId];
    return rec ? rec.level : 0;
  }

  function getMasterySummary(allIds) {
    var state = load();
    var mastered = 0;
    var learning = 0;
    var total = allIds.length;
    for (var i = 0; i < total; i++) {
      var rec = state.kana[allIds[i]];
      if (!rec) continue;
      if (rec.level >= 3) mastered++;
      else if (rec.level >= 1) learning++;
    }
    var clearedHiraCount = Object.keys(state.clearedRows).length;
    var clearedKataCount = Object.keys(state.clearedKataRows).length;
    return {
      total: total,
      mastered: mastered,
      learning: learning,
      clearedHiraCount: clearedHiraCount,
      clearedKataCount: clearedKataCount,
      clearedRowCount: clearedHiraCount + clearedKataCount,
      stats: state.stats,
      clearedRows: state.clearedRows,
      clearedKataRows: state.clearedKataRows,
      kanaMap: state.kana
    };
  }

  function getWeakestKana(allItems, limit) {
    var state = load();
    var scored = [];
    for (var i = 0; i < allItems.length; i++) {
      var item = allItems[i];
      var rec = state.kana[item.id];
      if (!rec || (rec.wrong === 0 && rec.level >= 3)) continue;
      var total = rec.correct + rec.wrong;
      var errorRate = total > 0 ? rec.wrong / total : 0;
      if (rec.wrong > 0 || rec.level < 3) {
        scored.push({
          item: item,
          wrong: rec.wrong,
          correct: rec.correct,
          level: rec.level,
          score: rec.wrong * 3 + errorRate * 5 + (3 - rec.level)
        });
      }
    }
    scored.sort(function (a, b) {
      return b.score - a.score;
    });
    return scored.slice(0, limit || 10);
  }

  function resetProgress() {
    save(defaultState());
  }

  function toNonNegInt(val) {
    var n = Number(val);
    if (!isFinite(n) || n < 0) return 0;
    return Math.floor(n);
  }

  function sanitizeState(raw) {
    if (!raw || typeof raw !== "object" || Array.isArray(raw)) return null;
    var hasKnownKey = ("kana" in raw) || ("clearedRows" in raw) || ("clearedKataRows" in raw) || ("stats" in raw);
    if (!hasKnownKey) return null;

    var out = defaultState();
    if (raw.kana && typeof raw.kana === "object" && !Array.isArray(raw.kana)) {
      var kanaKeys = Object.keys(raw.kana);
      for (var i = 0; i < kanaKeys.length; i++) {
        var kid = kanaKeys[i];
        var rec = raw.kana[kid];
        if (!rec || typeof rec !== "object") continue;
        var clean = {
          seen: toNonNegInt(rec.seen),
          correct: toNonNegInt(rec.correct),
          wrong: toNonNegInt(rec.wrong),
          streak: toNonNegInt(rec.streak),
          level: 0
        };
        clean.level = Math.max(Math.min(toNonNegInt(rec.level), 3), computeLevel(clean));
        if (clean.seen > 0 && clean.level === 0) clean.level = 1;
        out.kana[kid] = clean;
      }
    }

    if (raw.clearedRows && typeof raw.clearedRows === "object" && !Array.isArray(raw.clearedRows)) {
      var hKeys = Object.keys(raw.clearedRows);
      for (var h = 0; h < hKeys.length; h++) {
        if (raw.clearedRows[hKeys[h]]) {
          out.clearedRows[hKeys[h]] = toNonNegInt(raw.clearedRows[hKeys[h]]) || Date.now();
        }
      }
    }

    if (raw.clearedKataRows && typeof raw.clearedKataRows === "object" && !Array.isArray(raw.clearedKataRows)) {
      var kKeys = Object.keys(raw.clearedKataRows);
      for (var k = 0; k < kKeys.length; k++) {
        if (raw.clearedKataRows[kKeys[k]]) {
          out.clearedKataRows[kKeys[k]] = toNonNegInt(raw.clearedKataRows[kKeys[k]]) || Date.now();
        }
      }
    }

    if (raw.stats && typeof raw.stats === "object" && !Array.isArray(raw.stats)) {
      var statKeys = Object.keys(out.stats);
      for (var s = 0; s < statKeys.length; s++) {
        var sk = statKeys[s];
        if (sk in raw.stats) {
          out.stats[sk] = toNonNegInt(raw.stats[sk]);
        }
      }
    }

    return out;
  }

  function mergeStates(current, incoming) {
    var out = defaultState();

    // Merge kana: preserve higher mastery / richer practice record
    var allKana = {};
    var cKeys = Object.keys(current.kana || {});
    var iKeys = Object.keys(incoming.kana || {});
    for (var a = 0; a < cKeys.length; a++) allKana[cKeys[a]] = true;
    for (var b = 0; b < iKeys.length; b++) allKana[iKeys[b]] = true;

    var mergedKeys = Object.keys(allKana);
    for (var m = 0; m < mergedKeys.length; m++) {
      var id = mergedKeys[m];
      var cur = current.kana[id];
      var inc = incoming.kana[id];
      if (!cur) {
        out.kana[id] = Object.assign({}, inc);
      } else if (!inc) {
        out.kana[id] = Object.assign({}, cur);
      } else {
        var curScore = cur.level * 10000 + cur.correct * 10 + cur.seen;
        var incScore = inc.level * 10000 + inc.correct * 10 + inc.seen;
        out.kana[id] = Object.assign({}, incScore >= curScore ? inc : cur);
      }
    }

    // Union of cleared rows (keep earliest non-zero timestamp)
    out.clearedRows = Object.assign({}, current.clearedRows, incoming.clearedRows);
    out.clearedKataRows = Object.assign({}, current.clearedKataRows, incoming.clearedKataRows);

    // Stats: take max of each counter
    var statKeys = Object.keys(out.stats);
    for (var s = 0; s < statKeys.length; s++) {
      var sk = statKeys[s];
      out.stats[sk] = Math.max(toNonNegInt(current.stats[sk]), toNonNegInt(incoming.stats[sk]));
    }
    return out;
  }

  function exportBackup() {
    var prefs = {};
    try {
      if (global.localStorage) {
        var rate = global.localStorage.getItem("jp_daily:v3:speech_rate");
        var sfx = global.localStorage.getItem("jp_daily:kana:v1:sfx_enabled");
        var voice = global.localStorage.getItem("jp_daily:kana:v1:voice");
        if (rate !== null) prefs.speechRate = parseFloat(rate);
        if (sfx !== null) prefs.sfxEnabled = sfx !== "0";
        if (voice !== null) prefs.voice = voice;
      }
    } catch (_e) {}

    return {
      app: "jp-kana-dojo",
      schemaVersion: 1,
      exportedAt: new Date().toISOString(),
      profileId: getActiveProfileId(),
      data: load(),
      preferences: prefs
    };
  }

  function importBackup(input, mode) {
    var parsed = input;
    if (typeof input === "string") {
      try {
        parsed = JSON.parse(input);
      } catch (_e) {
        return { ok: false, error: "JSON 格式錯誤，請確認檔案或備份內容是否完整。" };
      }
    }
    if (!parsed || typeof parsed !== "object") {
      return { ok: false, error: "無法辨識的備份格式。" };
    }
    if (parsed.app && parsed.app !== "jp-kana-dojo") {
      return { ok: false, error: "此檔案不是《五十音道場》的備份檔。" };
    }

    var rawData = parsed.data && typeof parsed.data === "object" ? parsed.data : parsed;
    var incoming = sanitizeState(rawData);
    if (!incoming) {
      return { ok: false, error: "備份內容缺少學習紀錄欄位（kana / clearedRows / stats）。" };
    }

    var resolvedMode = mode === "replace" ? "replace" : "merge";
    var finalState = resolvedMode === "merge" ? mergeStates(load(), incoming) : incoming;
    save(finalState);

    // Optionally restore preferences on replace mode
    if (resolvedMode === "replace" && parsed.preferences && typeof parsed.preferences === "object") {
      try {
        if (global.localStorage) {
          var p = parsed.preferences;
          if ([0.7, 0.85, 1.0, 1.15].indexOf(p.speechRate) !== -1) {
            global.localStorage.setItem("jp_daily:v3:speech_rate", String(p.speechRate));
          }
          if (typeof p.sfxEnabled === "boolean") {
            global.localStorage.setItem("jp_daily:kana:v1:sfx_enabled", p.sfxEnabled ? "1" : "0");
          }
        }
      } catch (_e) {}
    }

    var mastered = 0;
    var kIds = Object.keys(finalState.kana);
    for (var i = 0; i < kIds.length; i++) {
      if (finalState.kana[kIds[i]] && finalState.kana[kIds[i]].level >= 3) mastered++;
    }
    return {
      ok: true,
      mode: resolvedMode,
      summary: {
        mastered: mastered,
        clearedHiraCount: Object.keys(finalState.clearedRows).length,
        clearedKataCount: Object.keys(finalState.clearedKataRows).length,
        clearedRowCount: Object.keys(finalState.clearedRows).length + Object.keys(finalState.clearedKataRows).length,
        totalAnswered: finalState.stats.totalAnswered
      }
    };
  }

  global.KANA_STORE = {
    load: load,
    markSeen: markSeen,
    recordAnswer: recordAnswer,
    markRowCleared: markRowCleared,
    recordBlitzScore: recordBlitzScore,
    incrementGameClear: incrementGameClear,
    getKanaLevel: getKanaLevel,
    getMasterySummary: getMasterySummary,
    getWeakestKana: getWeakestKana,
    resetProgress: resetProgress,
    exportBackup: exportBackup,
    importBackup: importBackup
  };
})(window);
