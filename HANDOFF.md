# 五十音道場（`jp-kana-dojo`）專案交接文件

> 本文件供開啟新對話框時快速接續開發與維護使用。  
> 最後更新時間：2027-01-02  
> 專案路徑：`c:\Users\gemini\Documents\gemini\jp_kana_dojo`  
> GitHub Repo：`https://github.com/philemon9161/jp-kana-dojo`  
> 最新已推送 Commit：`cb0b88f`（`origin/main`）  
> 線上網址：https://philemon9161.github.io/jp-kana-dojo/

---

## 一、專案定位與設計原則
- **獨立專案**：由原 `jp_daily_duo/kana/` 獨立拆分而成（原專案完全未更動），專注於日語五十音互動學習。
- **技術棧**：純靜態 Vanilla HTML / CSS / JS（無建置步驟、無外部 CDN 依賴、遵守嚴格 CSP `default-src 'self'`），可直接離線或透過 GitHub Pages 執行。
- **視覺風格**：**日式和紙教材＋朱紅印章（Hanko）＋微遊戲感**色票（`--washi-bg: #F7F4EC`、`--indigo: #1F4E79`、`--vermilion: #C44536`、`--matcha: #3E6B48`、`--yamabuki: #B37E1E`）。
- **本機儲存相容性**：
  - `localStorage` 保留既有鍵名（`jp_daily:kana:v1:<profileId>`、`jp_daily:v3:active_profile`、`jp_daily:v3:speech_rate`），以便在同一個 GitHub Pages 網域（`philemon9161.github.io`）下無痛承接既有學習紀錄。
  - `clearedRows`（平假名 10 行）與 `clearedKataRows`（片假名 10 行）分開儲存，100% 向下相容舊紀錄。

---

## 二、檔案結構總覽

| 檔案／資料夾 | 用途說明 |
| :--- | :--- |
| `index.html` | 獨立入口頁（桌機頂部導覽＋手機底部單手導覽、語速／音效／預留聲優切換鍵、PWA manifest、靜態版本參數 `?v=8`） |
| `manifest.webmanifest` | 獨立 PWA 設定檔 |
| `kana.css` | 和紙教材設計系統、印章蓋章動效、筆順 SVG 樣式、RWD 與 `@media (hover: hover)` 防手機殘留藍框 |
| `kana_data.js` | 46 清音（字源漢字、平／片聯想口訣、發音撇步、示範單字）、25 濁音／半濁音、33 拗音、10 組雙胞胎易混淆組、平假名每行 5 生字（50 字）、片假名每行 5 外來語（50 字，附外語原字與生活註解）、28 個拼圖單字 |
| `kana_strokes.js` | KanjiVG（CC BY-SA 3.0）92 字標準筆順向量路徑與起筆編號座標（46 平假名＋46 片假名，27 KB） |
| `kana_audio_manifest.js` | 239 個音檔與可用聲優清單（自動生成） |
| `kana_audio.js` | MP3 優先（音檔快取參數 `?v=6`、記憶體快取與 `AUDIO.preload()` 預載）＋ Web Speech API 備援＋ Web Audio API 合成遊戲音效 |
| `kana_store.js` | 熟練度四段熱力圖（0–3）、道場 20 枚印章（平假名 10＋片假名 10）、閃電戰高分、最高連擊與弱點假名統計 |
| `kana_app.js` | 四大頁籤完整互動控制器與快捷鍵處理 |
| `audio/nanami/*.mp3` | 239 個 MP3：104 個 MIT 開源真人標準五十音 ＋ 135 個 `ja-JP-NanamiNeural` 原速漢字引導單字音檔（合計約 2.17 MB） |
| `scripts/build_kana_audio.py` | 正式批次產音腳本（保留 104 真人五十音，以 `ja-JP-NanamiNeural` 原速 `+0%`＋安全漢字重音引導重產全部 135 單字） |
| `scripts/build_kana_audio_gemini.py` | 備用 Gemini Native TTS 批次產音與靜音切分腳本 |
| `scripts/build_kana_strokes.py` | 從 KanjiVG 抓取並打包 92 字筆順 SVG 的腳本 |
| `pyproject.toml` | Python 音訊建置工具相依設定（`edge-tts`） |
| `AUDIO_CREDITS.md` | 音訊與筆順授權標示 |
| `ROADMAP.md` | 獨立後優先規劃與 Phase 2 進階遊戲化清單 |
| `README.md` | 專案說明、本機預覽指令與線上網址 |
| `.nojekyll` / `.gitignore` | GitHub Pages 靜態發布設定與 Git 忽略清單（已忽略本機 `audio_preview/` 試聽資料夾） |

---

## 三、已完成功能摘要（Phase 1 + 片假名道場完成）

1. **五十音圖鑑**
   - 支援「清音 46／濁音 25／拗音 33」與「平假名／片假名／雙排」切換，格子依熟練度自動變色。
   - 詳細卡提供：平／片假名字源與口訣、發音撇步、可發音實例單字、**KanjiVG 92 字標準筆順動畫（▶ 播放、◀ 上一筆／下一筆 ▶、起筆 1・2・3 編號、底字開關）**、同格 Canvas 手寫描紅板，以及底部上下字導覽與鍵盤 `←`/`→` 切換。
2. **分行道場（平／片雙軌強化版）**
   - 頂部支援「平假名（X/10）｜片假名（Y/10）」切換，共 20 個分行微課程：認識假名 → **假名交叉重複 3 輪** → 中場達陣 → **5 個生字／片假名外來語（附外語原字與台灣用語生活註解）交叉重複 2 輪**（第 1 輪聽音選義、第 2 輪積木拼字）。
   - **錯題回流直到全對**：答錯會延後 2–3 題重新插回佇列並標示 **`↻ 錯題重練`**；全數答對才蓋上朱紅「済」印章。
3. **趣味挑戰場**
   - 30s/60s 聽音閃電戰（每 5 連擊 `+2s`）、10 組雙胞胎找碴（含 `シ/ツ/ソ/ン`）、平片消消樂、28 字單字積木拼圖，桌機支援 `1–4` / `Space` / `Enter`。
4. **印章與弱點**
   - **20 枚朱紅雙軌印章牆**（平假名 10 枚＋片假名 10 枚，點擊任一印章可直接開練該行）、學習統計、自動追蹤弱點假名與「一鍵弱點特訓」。
   - **學習進度備份與還原（JSON）**：支援匯出 JSON 檔、複製／貼上備份碼，以及「合併進度（保留較高熟練度與全部印章）」／「覆蓋還原」雙模式，方便手機與電腦跨裝置同步。

---

## 四、音訊選型實測紀錄（接手避坑備忘）

為初學者教材尋找「發音最準且自然」的單字音源，本輪已於本機 `audio_preview/` 實測並比較四種引擎：
1. **Gemini Native TTS（`gemini-2.5-flash-preview-tts`, `Aoede` 等）**：語氣像真人，但屬多語系英文底層模型，無日語重音辭典，實測對孤立單字出現嚴重發音幻覺與洋腔（如 `アイス→バイス`、`うみ` 與 `エアコン` 重音失準），且免費層每日限 10 次請求。**不建議用於初學者單字教材**。
2. **VOICEVOX（Colab CPU：`四国めたん`、`九州そら`、`満別花丸`、`波音リツ`、`No.7 アナウンス`、`もち子さん`）**：重音準確，但角色聲線偏動畫感或唸孤立單字顯得有氣無力（`No.7`）。
3. **Style-Bert-VITS2（JP-Extra on Colab T4：`jvnv-F1 / F2`）**：重音準確，但使用者試聽後認為人聲質感仍未達滿意標準。
4. **微軟原生 `ja-JP-NanamiNeural`（原速 `+0%`＋安全漢字重音引導）✅ 目前採用**：
   - 東京腔重音最穩定，取消先前 `-5%` 拉慢後機械感減輕。
   - **關鍵防呆**：對單字送漢字引導重音時，必須排除容易被唸成音讀或多音的漢字（實測 `空→くう`、`月→がつ`、`口→ぐち`、`船→せん`、`車→しゃ`、`明日→あす` 等已排除並改回平假名），並完成 **135 / 135 全部單字 100% 逐字聽檢**。
   - **後續升級方向**：若未來要再顯著提升自然度，建議考慮商業級原生日語 TTS（如 Google Cloud Chirp 3 HD 日語女聲、Azure `MayuNeural`／`ShioriNeural`）或逐字補齊開源真人詞典錄音。

---

## 五、待辦與未來規劃（詳見 `ROADMAP.md`）
- [ ] **PWA 離線快取（Service Worker）**（快取全部網頁與約 2.17 MB 音檔，支援完全離線使用）。
- [x] **學習進度匯出／匯入（JSON 備份）**（跨裝置同步熟練度與 20 枚印章）。
- [ ] **逐筆跟寫判定模式、手寫盲測模式、分行道場手寫關卡**。
- [ ] **擴充男聲切換（`ja-JP-KeitaNeural`）**。
- [ ] **和紙線條聯想小插畫（46 清音）**。

---

## 六、新對話框快速接續指令（可直接複製貼上）
```text
請先閱讀 c:\Users\gemini\Documents\gemini\jp_kana_dojo\HANDOFF.md 與 ROADMAP.md，延續《五十音道場》（jp-kana-dojo）的開發。我接下來想要進行：[填入你想做的項目]
```
