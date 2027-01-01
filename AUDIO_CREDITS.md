# 五十音道場音訊與筆順授權說明 (Audio & Stroke Credits)

本專案採用「真人標準五十音 ＋ 神經網路單字朗讀」雙軌音訊架構：

1. **104 個日語假名標準發音（46 清音、20 濁音、5 半濁音、33 拗音）**
   - 來源：[veardk/just-gojuon](https://github.com/veardk/just-gojuon)（`public/sounds/`）
   - 授權：MIT License（Copyright (c) 2025 Levon）

2. **範例、道場與拼圖單字朗讀（135 個日語詞彙）**
   - 來源：Google Gemini Native TTS（`gemini-2.5-flash-preview-tts`，聲線 `Aoede`），透過 [scripts/build_kana_audio_gemini.py](scripts/build_kana_audio_gemini.py) 預先產出。

3. **92 個平假名／片假名標準筆順向量資料**
   - 來源：[KanjiVG](https://github.com/KanjiVG/kanjivg)（透過 [scripts/build_kana_strokes.py](scripts/build_kana_strokes.py) 打包為 `kana_strokes.js`）
   - 授權：Creative Commons Attribution-Share Alike 3.0 (CC BY-SA 3.0)
