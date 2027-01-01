# 五十音道場（`jp-kana-dojo`）專案交接文件

> 本文件供開啟新對話框時快速接續開發與維護使用。  
> 最後更新時間：2027-01-01  
> 專案路徑：`c:\Users\gemini\Documents\gemini\jp_kana_dojo`  
> GitHub Repo：`jp-kana-dojo`  
> 線上網址：https://philemon9161.github.io/jp-kana-dojo/

---

## 一、專案定位與設計原則
- **獨立專案**：由原 `jp_daily_duo/kana/` 獨立拆分而成，專注於日語五十音互動學習。
- **技術棧**：純靜態 Vanilla HTML / CSS / JS（無建置步驟、無外部 CDN 依賴、遵守嚴格 CSP `default-src 'self'`），可直接離線或透過 GitHub Pages 執行。
- **視覺風格**：**日式和紙教材＋朱紅印章（Hanko）＋微遊戲感**色票（`--washi-bg: #F7F4EC`、`--indigo: #1F4E79`、`--vermilion: #C44536`、`--matcha: #3E6B48`、`--yamabuki: #B37E1E`）。
- **本機儲存相容性**：`localStorage` 保留既有鍵名（`jp_daily:kana:v1:<profileId>`、`jp_daily:v3:active_profile`、`jp_daily:v3:speech_rate`），以便在同一個 GitHub Pages 網域（`philemon9161.github.io`）下無痛承接既有學習紀錄。

---

## 二、檔案結構總覽

| 檔案／資料夾 | 用途說明 |
| :--- | :--- |
| `index.html` | 獨立入口頁（桌機頂部導覽＋手機底部單手導覽、語速／音效／預留聲優切換鍵、PWA manifest、版本參數 `?v=7`） |
| `manifest.webmanifest` | 獨立 PWA 設定檔 |
| `kana.css` | 和紙教材設計系統、印章蓋章動效、筆順 SVG 樣式、RWD 與 `@media (hover: hover)` 防手機殘留藍框 |
| `kana_data.js` | 完整 46 清音（字源漢字、平／片聯想口訣、發音撇步、示範單字）、25 濁音／半濁音、33 拗音、10 組雙胞胎易混淆組、每行 5 個解鎖生字（共 50 字）、28 個拼圖單字 |
| `kana_strokes.js` | KanjiVG（CC BY-SA 3.0）92 字標準筆順向量路徑與起筆編號座標（46 平假名＋46 片假名，27 KB） |
| `kana_audio_manifest.js` | 239 個音檔與可用聲優清單（自動生成） |
| `kana_audio.js` | MP3 優先（含記憶體快取與 `AUDIO.preload()` 預載）＋ Web Speech API 備援＋ Web Audio API 合成遊戲音效 |
| `kana_store.js` | 熟練度四段熱力圖（0–3）、道場 20 枚印章（平假名 10＋片假名 10）、閃電戰高分、最高連擊與弱點假名統計 |
| `kana_app.js` | 四大頁籤完整互動控制器與快捷鍵處理 |
| `audio/nanami/*.mp3` | 239 個 MP3：104 個 MIT 開源真人標準五十音 ＋ 135 個 Gemini Native TTS（`Aoede`）自然單字音檔（合計約 1.8 MB） |
| `scripts/build_kana_audio_gemini.py` | Gemini Native TTS 批次產音與靜音切分腳本（保留 104 真人五十音，重產全部單字） |
| `scripts/build_kana_audio.py` | 備用 `edge-tts` 批次產音腳本 |
| `scripts/build_kana_strokes.py` | 從 KanjiVG 抓取並打包 92 字筆順 SVG 的腳本 |
| `pyproject.toml` | Python 音訊建置工具相依設定（`edge-tts`） |
| `AUDIO_CREDITS.md` | 音訊（MIT `veardk/just-gojuon`、`edge-tts`）與筆順（CC BY-SA 3.0 KanjiVG）授權標示 |
| `ROADMAP.md` | 獨立後優先規劃與 Phase 2 進階遊戲化清單 |
| `README.md` | 專案說明、本機預覽指令與線上網址 |
| `.nojekyll` / `.gitignore` | GitHub Pages 靜態發布設定與 Git 忽略清單 |

---

## 三、已完成功能摘要（Phase 1 完成）

1. **五十音圖鑑**
   - 支援「清音 46／濁音 25／拗音 33」與「平假名／片假名／雙排」切換，格子依熟練度自動變色。
   - 點開詳細卡提供：平／片假名字源與口訣、發音撇步、可點擊發音的實例單字、**KanjiVG 92 字標準筆順動畫（▶ 播放筆順、◀ 上一筆／下一筆 ▶、起筆 1・2・3 編號、底字開關）**、同格 Canvas 手寫描紅板。
   - 詳細卡底部設有固定式「`← 上一個假名`｜`進度／回圖鑑`｜`下一個假名 →`」導覽列，保留平／片假名與底字設定，桌機支援 `←`/`→` 方向鍵切換。
2. **分行道場（平／片雙軌強化版）**
   - 平假名 10 行（`あ行`～`わ行`）＋片假名 10 行（`ア行`～`ワ行`）雙模式微課程：認識假名 → **假名交叉重複 3 輪** → 中場達陣 → **5 個生字／片假名外來語（附外語原字與生活註解）交叉重複 2 輪**（第 1 輪聽音選義、第 2 輪積木拼字）。
   - **錯題回流直到全對**：答錯會延後 2–3 題重新插回佇列並標示 **`↻ 錯題重練`**；進度條只在答對時推進，全數答對才蓋上朱紅「済」印章。
3. **趣味挑戰場（加速清爽版）**
   - **聽音閃電戰**：支援 `30s 極速` / `60s 標準`，每 5 連擊加時 **`+2s`**，答對 0.14 秒防誤觸閃綠後清空換題（不連出同字）。
   - **雙胞胎找碴**：專攻 `あ/お`、`ぬ/め`、`わ/ね/れ`、`シ/ツ/ソ/ン` 等 10 組易混淆字，答錯顯示辨別口訣。
   - **平片消消樂**：6 組平片假名配對消除，配錯紅框 0.32 秒自動復原。
   - **單字積木拼圖**：28 個生活平假名與片假名外來語拼字。
   - **統一流暢手感**：背景預載 MP3、答對自動清爽切題（不留長文字回饋條與手機殘留藍框）、桌機支援 `1–4` 選答案 / `Space` 重播音訊 / `Enter` 繼續。
4. **印章與弱點**
   - 20 枚雙軌印章牆（平假名 10 枚＋片假名 10 枚朱紅印章）、學習統計、自動追蹤弱點假名與「一鍵弱點特訓」。

---

## 四、待辦與未來規劃（詳見 `ROADMAP.md`）
- [ ] **PWA 離線快取（Service Worker）**（快取全部網頁與約 1.8 MB 音檔）。
- [ ] **學習進度匯出／匯入（JSON 備份）**（跨裝置同步熟練度與印章）。
- [ ] **逐筆跟寫判定模式、手寫盲測模式、分行道場手寫關卡**。
- [ ] **擴充男聲切換（`ja-JP-KeitaNeural`）**：執行 `.\.venv\Scripts\python.exe scripts/build_kana_audio.py --voice keita` 即可自動啟用頂部「聲（女／男）」切換鈕。
- [ ] **和紙線條聯想小插畫（46 清音）**。

---

## 五、新對話框快速接續指令（可直接複製貼上）
```text
請先閱讀 c:\Users\gemini\Documents\gemini\jp_kana_dojo\HANDOFF.md 與 ROADMAP.md，延續《五十音道場》（jp-kana-dojo）的開發。我接下來想要進行：[填入你想做的項目]
```
