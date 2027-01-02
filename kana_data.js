/* ==========================================================================
   日々日本語・五十音道場 — Complete Kana Dataset (window.KANA_DATA)
   - 46 Seion (清音) with Kanji origins, visual mnemonics, pronunciation tips,
     and real-life vocabulary examples
   - 25 Dakuon / Handakuon (濁音・半濁音) & 33 Youon (拗音)
   - Twin Confusable Groups (雙胞胎找碴), Row-Unlocked Words, Puzzle Words
   ========================================================================== */
(function (global) {
  "use strict";

  var ROWS = [
    { id: "a", label: "あ行", kataLabel: "ア行", sub: "母音五兄弟", badge: "あ", kataBadge: "ア", color: "indigo", tip: "日文最核心的 5 個母音，嘴型比中文更緊湊短促，不拖尾音。" },
    { id: "ka", label: "か行", kataLabel: "カ行", sub: "k + 母音", badge: "か", kataBadge: "カ", color: "indigo", tip: "子音 k 放在字首略帶氣音，放在字中則較輕柔（接近不送氣的ㄍ）。" },
    { id: "sa", label: "さ行", kataLabel: "サ行", sub: "s + 母音", badge: "さ", kataBadge: "サ", color: "indigo", tip: "注意「し (shi)」發音接近「西」，不是「思」。" },
    { id: "ta", label: "た行", kataLabel: "タ行", sub: "t + 母音", badge: "た", kataBadge: "タ", color: "indigo", tip: "注意兩個特別音：「ち (chi)」念「七」、「つ (tsu)」念輕促的「次」。" },
    { id: "na", label: "な行", kataLabel: "ナ行", sub: "n + 母音", badge: "な", kataBadge: "ナ", color: "indigo", tip: "鼻音 n 搭配五個母音，發音自然平穩，很像台語或國語的ㄋ音。" },
    { id: "ha", label: "は行", kataLabel: "ハ行", sub: "h + 母音", badge: "は", kataBadge: "ハ", color: "indigo", tip: "注意「ふ (fu)」不是上下唇咬齒的 f，而是雙唇微開輕吹氣的音。" },
    { id: "ma", label: "ま行", kataLabel: "マ行", sub: "m + 母音", badge: "ま", kataBadge: "マ", color: "indigo", tip: "雙唇閉合發 m 音，非常穩定好記，很多美食單字都在這行。" },
    { id: "ya", label: "や行", kataLabel: "ヤ行", sub: "y + a/u/o", badge: "や", kataBadge: "ヤ", color: "indigo", tip: "現代日文只有 3 個字（や、ゆ、よ），也是組成「拗音」的重要主角。" },
    { id: "ra", label: "ら行", kataLabel: "ラ行", sub: "r + 母音", badge: "ら", kataBadge: "ラ", color: "indigo", tip: "日文的 r 不是英文捲舌音，而是舌尖輕彈上顎一下，介於 l 與 r 之間。" },
    { id: "wa", label: "わ行", kataLabel: "ワ行", sub: "わ・を・ん", badge: "わ", kataBadge: "ワ", color: "indigo", tip: "「を」幾乎只當助詞用（發音同 お）；「ん」是鼻音撥音，絕不出現在字首。" }
  ];

  // 46 Seion (row 0..9, col 0..4 for a,i,u,e,o; null slots handled by col index)
  var SEION = [
    // あ行
    {
      id: "a", row: "a", col: 0, hira: "あ", kata: "ア", romaji: "a",
      zhHint: "類似「阿」，嘴巴自然微張、短促不拖音。",
      hiraOrigin: "安", kataOrigin: "阿",
      hiraMnemonic: "草書的「安」字：頭上一橫加彎彎的弧線，像「安」靜坐著的人喊「阿！」。",
      kataMnemonic: "「阿」字的左耳旁變形，像一把大「斧」頭（a）斜切下來。",
      words: [
        { jp: "あめ", kanji: "雨／飴", zh: "雨／糖果", romaji: "ame" },
        { jp: "アイス", kanji: "", zh: "冰淇淋", romaji: "aisu" }
      ]
    },
    {
      id: "i", row: "a", col: 1, hira: "い", kata: "イ", romaji: "i",
      zhHint: "類似「衣」，嘴角微向兩側拉，不要太用力。",
      hiraOrigin: "以", kataOrigin: "伊",
      hiraMnemonic: "「以」字簡化成的左右兩筆，像兩隻「鰻魚」排排站，左長右短。",
      kataMnemonic: "「伊」字的單人旁（亻），念起來就是「伊 (i)」。",
      words: [
        { jp: "いぬ", kanji: "犬", zh: "狗", romaji: "inu" },
        { jp: "いちご", kanji: "苺", zh: "草莓", romaji: "ichigo" }
      ]
    },
    {
      id: "u", row: "a", col: 2, hira: "う", kata: "ウ", romaji: "u",
      zhHint: "嘴唇不要像中文「烏」那樣嘟起，保持自然放鬆微開，從喉嚨發出短促的 u。",
      hiraOrigin: "宇", kataOrigin: "宇",
      hiraMnemonic: "「宇」宙的寶蓋頭變圓，像被拳頭打到肚子彎腰喊「嗚 (u)！」。",
      kataMnemonic: "「宇」的寶蓋頭（宀）拉長右邊一撇，方方正正的「屋 (u)」頂。",
      words: [
        { jp: "うみ", kanji: "海", zh: "大海", romaji: "umi" },
        { jp: "うどん", kanji: "", zh: "烏龍麵", romaji: "udon" }
      ]
    },
    {
      id: "e", row: "a", col: 3, hira: "え", kata: "エ", romaji: "e",
      zhHint: "類似台語「蝦」的韻母或英文 egg 的 e，不是中文的「鵝」。",
      hiraOrigin: "衣", kataOrigin: "江",
      hiraMnemonic: "像「元」字一筆連寫，又像一個人在跑步喊「欸 (e) 等等我！」。",
      kataMnemonic: "直接寫成「工」字！想成「工 (e)」程師每天都在說「欸？」。",
      words: [
        { jp: "えき", kanji: "駅", zh: "車站", romaji: "eki" },
        { jp: "エアコン", kanji: "", zh: "冷氣機", romaji: "eakon" }
      ]
    },
    {
      id: "o", row: "a", col: 4, hira: "お", kata: "オ", romaji: "o",
      zhHint: "嘴唇略圓但不必太嘟，接近短促的「歐」。",
      hiraOrigin: "於", kataOrigin: "於",
      hiraMnemonic: "「於」字草書，右上方有一顆小點像高爾夫球飛出去，驚呼「喔 (o)！」。",
      kataMnemonic: "長得很像中文的「才」字，原來是「才」華洋溢的「喔 (o)」！",
      words: [
        { jp: "おちゃ", kanji: "お茶", zh: "茶", romaji: "ocha" },
        { jp: "オレンジ", kanji: "", zh: "柳橙", romaji: "orenji" }
      ]
    },

    // か行
    {
      id: "ka", row: "ka", col: 0, hira: "か", kata: "カ", romaji: "ka",
      zhHint: "類似「卡」，字中時氣音變輕。",
      hiraOrigin: "加", kataOrigin: "加",
      hiraMnemonic: "就是「加」字右邊的「口」變成一點！多出一點「力」氣「卡 (ka)」進去。",
      kataMnemonic: "直接拿「加」字的左半邊「力」，有力氣就能「卡 (ka)」嚓剪開！",
      words: [
        { jp: "かさ", kanji: "傘", zh: "雨傘", romaji: "kasa" },
        { jp: "カメラ", kanji: "", zh: "相機", romaji: "kamera" }
      ]
    },
    {
      id: "ki", row: "ka", col: 1, hira: "き", kata: "キ", romaji: "ki",
      zhHint: "類似「Ki」（英文 key 的短音）。",
      hiraOrigin: "幾", kataOrigin: "幾",
      hiraMnemonic: "長得超像一把復古「鑰匙 (key)」！上面兩道齒痕，下面一個圓握把。",
      kataMnemonic: "鑰匙 (key) 的上半部齒痕，兩橫一斜俐落好認。",
      words: [
        { jp: "きって", kanji: "切手", zh: "郵票", romaji: "kitte" },
        { jp: "ケーキ", kanji: "", zh: "蛋糕", romaji: "keeki" }
      ]
    },
    {
      id: "ku", row: "ka", col: 2, hira: "く", kata: "ク", romaji: "ku",
      zhHint: "k + 不嘟嘴的 u，輕輕送氣。",
      hiraOrigin: "久", kataOrigin: "久",
      hiraMnemonic: "一個向左張開的鳥嘴（＜），像布穀鳥在叫「咕 (ku) 咕！」。",
      kataMnemonic: "取自「久」字的上半部，像一個帥「酷 (ku)」的 7 字造型。",
      words: [
        { jp: "くつ", kanji: "靴", zh: "鞋子", romaji: "kutsu" },
        { jp: "クラス", kanji: "", zh: "班級", romaji: "kurasu" }
      ]
    },
    {
      id: "ke", row: "ka", col: 3, hira: "け", kata: "ケ", romaji: "ke",
      zhHint: "k + e，類似英文 ke(t) 的短音。",
      hiraOrigin: "計", kataOrigin: "介",
      hiraMnemonic: "來自「計」字，左邊一豎、右邊十字，像計算機（ke）的形狀。",
      kataMnemonic: "長得像「竹」字的右半邊，也可以想成英文 K 稍微轉個角度。",
      words: [
        { jp: "けしき", kanji: "景色", zh: "風景", romaji: "keshiki" },
        { jp: "ケチャップ", kanji: "", zh: "番茄醬", romaji: "kechappu" }
      ]
    },
    {
      id: "ko", row: "ka", col: 4, hira: "こ", kata: "コ", romaji: "ko",
      zhHint: "k + o，短促清脆。",
      hiraOrigin: "己", kataOrigin: "己",
      hiraMnemonic: "「己」字簡化，上下兩道弧線像兩枚金「幣 (coin)」上下疊著。",
      kataMnemonic: "「己」字的上半邊框框，像一個打開左邊的「口 (ko)」字。",
      words: [
        { jp: "こども", kanji: "子供", zh: "小孩", romaji: "kodomo" },
        { jp: "コーヒー", kanji: "", zh: "咖啡", romaji: "koohii" }
      ]
    },

    // さ行
    {
      id: "sa", row: "sa", col: 0, hira: "さ", kata: "サ", romaji: "sa",
      zhHint: "類似「撒」，舌尖靠近上齒背輕輕送氣。",
      hiraOrigin: "左", kataOrigin: "散",
      hiraMnemonic: "和「き」只差一橫！像一把只有一齒的鑰匙，或「左」字草書。",
      kataMnemonic: "就是中文的草字頭「艹」！右邊那一豎往左彎，像「撒 (sa)」下的草種子。",
      words: [
        { jp: "さくら", kanji: "桜", zh: "櫻花", romaji: "sakura" },
        { jp: "サラダ", kanji: "", zh: "沙拉", romaji: "sarada" }
      ]
    },
    {
      id: "shi", row: "sa", col: 1, hira: "し", kata: "シ", romaji: "shi",
      zhHint: "接近中文「西」，不要捲舌。",
      hiraOrigin: "之", kataOrigin: "之",
      hiraMnemonic: "像一根彎彎的「吸 (shi)」管，或是釣魚鉤。",
      kataMnemonic: "像一張微笑的臉（兩點直排，下面由下往上挑），對你笑「嘻 (shi) 嘻」。",
      words: [
        { jp: "しお", kanji: "塩", zh: "鹽巴", romaji: "shio" },
        { jp: "シャツ", kanji: "", zh: "襯衫", romaji: "shatsu" }
      ]
    },
    {
      id: "su", row: "sa", col: 2, hira: "す", kata: "ス", romaji: "su",
      zhHint: "s + 不嘟嘴的 u，嘴唇放平，像輕輕發出「絲」帶點 u。",
      hiraOrigin: "寸", kataOrigin: "須",
      hiraMnemonic: "中間打一個圓圈再往左甩，像拿筷子捲「壽司 (sushi)」或拉麵。",
      kataMnemonic: "像一個正在滑雪（ski）衝刺的人，咻一聲「速 (su)」度超快！",
      words: [
        { jp: "すし", kanji: "寿司", zh: "壽司", romaji: "sushi" },
        { jp: "スープ", kanji: "", zh: "湯", romaji: "suupu" }
      ]
    },
    {
      id: "se", row: "sa", col: 3, hira: "せ", kata: "セ", romaji: "se",
      zhHint: "s + e，短促有力。",
      hiraOrigin: "世", kataOrigin: "世",
      hiraMnemonic: "就是「世」界的「世」去掉最左邊一豎！念起來剛好接近台語「世 (se)」。",
      kataMnemonic: "比平假名更精簡的「世」字，兩筆就寫完。",
      words: [
        { jp: "せかい", kanji: "世界", zh: "世界", romaji: "sekai" },
        { jp: "セーター", kanji: "", zh: "毛衣", romaji: "seetaa" }
      ]
    },
    {
      id: "so", row: "sa", col: 4, hira: "そ", kata: "ソ", romaji: "so",
      zhHint: "s + o，接近「搜」的短音。",
      hiraOrigin: "曽", kataOrigin: "曽",
      hiraMnemonic: "上面 Z 字下面 C 字一筆連寫，像縫紉機（sew）車出來的鋸齒線。",
      kataMnemonic: "取自「曽」字頭上兩點，一點一長撇由上往下，注意和「ン」區分！",
      words: [
        { jp: "そら", kanji: "空", zh: "天空", romaji: "sora" },
        { jp: "ソース", kanji: "", zh: "醬汁", romaji: "soosu" }
      ]
    },

    // た行
    {
      id: "ta", row: "ta", col: 0, hira: "た", kata: "タ", romaji: "ta",
      zhHint: "類似「他」，在字中會稍輕一點。",
      hiraOrigin: "太", kataOrigin: "多",
      hiraMnemonic: "左邊是「十」，右邊是「こ」，合起來就像英文的「t + a」＝ ta！",
      kataMnemonic: "就是「多」字的一半「夕」！夕陽西下「他 (ta)」回家了。",
      words: [
        { jp: "たまご", kanji: "卵", zh: "雞蛋", romaji: "tamago" },
        { jp: "タクシー", kanji: "", zh: "計程車", romaji: "takushii" }
      ]
    },
    {
      id: "chi", row: "ta", col: 1, hira: "ち", kata: "チ", romaji: "chi",
      zhHint: "接近中文「七」，不要捲舌。",
      hiraOrigin: "知", kataOrigin: "千",
      hiraMnemonic: "長得超像數字「5」，想像「5」跟「7 (chi)」是好兄弟！",
      kataMnemonic: "就是中文的「千」字！台語「千 (chhian)」的開頭音就是 chi。",
      words: [
        { jp: "ちず", kanji: "地図", zh: "地圖", romaji: "chizu" },
        { jp: "チーズ", kanji: "", zh: "起司", romaji: "chiizu" }
      ]
    },
    {
      id: "tsu", row: "ta", col: 2, hira: "つ", kata: "ツ", romaji: "tsu",
      zhHint: "接近「次」但嘴唇略帶 u 的氣流，短促清脆。",
      hiraOrigin: "川", kataOrigin: "川",
      hiraMnemonic: "像海嘯（tsunami）捲起來的一道大浪花！",
      kataMnemonic: "「川」字三筆變形：上排兩短點橫排，右邊一撇由上往下衝！",
      words: [
        { jp: "つき", kanji: "月", zh: "月亮", romaji: "tsuki" },
        { jp: "ツアー", kanji: "", zh: "旅行團", romaji: "tsuaa" }
      ]
    },
    {
      id: "te", row: "ta", col: 3, hira: "て", kata: "テ", romaji: "te",
      zhHint: "t + e，不拖音。",
      hiraOrigin: "天", kataOrigin: "天",
      hiraMnemonic: "像一隻彎曲的「手」（日文手就是 て te！），或是英文大寫 T 尾巴彎起來。",
      kataMnemonic: "來自「天」字，像一根電線桿（T）加上一撇，傳送「電 (te)」波。",
      words: [
        { jp: "てがみ", kanji: "手紙", zh: "信件", romaji: "tegami" },
        { jp: "テスト", kanji: "", zh: "測驗", romaji: "tesuto" }
      ]
    },
    {
      id: "to", row: "ta", col: 4, hira: "と", kata: "ト", romaji: "to",
      zhHint: "t + o，類似短促的「托」。",
      hiraOrigin: "止", kataOrigin: "止",
      hiraMnemonic: "像一根腳趾頭（toe）扎到一根刺！",
      kataMnemonic: "就是中文的「卜」字，蘿「蔔 (to)」站得直挺挺的。",
      words: [
        { jp: "とけい", kanji: "時計", zh: "時鐘／手錶", romaji: "tokei" },
        { jp: "トマト", kanji: "", zh: "番茄", romaji: "tomato" }
      ]
    },

    // な行
    {
      id: "na", row: "na", col: 0, hira: "な", kata: "ナ", romaji: "na",
      zhHint: "類似「那」。",
      hiraOrigin: "奈", kataOrigin: "奈",
      hiraMnemonic: "來自「奈」字：上面十字，右邊一點，下面打結，像「那 (na)」個蝴蝶結。",
      kataMnemonic: "取「奈」字上面的一橫一撇，俐落的十字偏左，像刀子（knife）。",
      words: [
        { jp: "なつ", kanji: "夏", zh: "夏天", romaji: "natsu" },
        { jp: "ナイフ", kanji: "", zh: "餐刀", romaji: "naifu" }
      ]
    },
    {
      id: "ni", row: "na", col: 1, hira: "に", kata: "ニ", romaji: "ni",
      zhHint: "類似「尼」。",
      hiraOrigin: "仁", kataOrigin: "仁",
      hiraMnemonic: "來自「仁」字，左邊一豎右邊一個「二」，日文數字 2 就是 に (ni)！",
      kataMnemonic: "直接寫成中文的「二」！上短下長，念「に (ni)」。",
      words: [
        { jp: "にく", kanji: "肉", zh: "肉", romaji: "niku" },
        { jp: "ニュース", kanji: "", zh: "新聞", romaji: "nyuusu" }
      ]
    },
    {
      id: "nu", row: "na", col: 2, hira: "ぬ", kata: "ヌ", romaji: "nu",
      zhHint: "n + 不嘟嘴的 u。",
      hiraOrigin: "奴", kataOrigin: "奴",
      hiraMnemonic: "「奴」字草書，尾巴多打了一個圈圈！想成筷子捲起一團「麵條 (noodle)」。",
      kataMnemonic: "取自「奴」字右邊的「又」，像兩根筷子夾住麵條 (noodle)。",
      words: [
        { jp: "ぬいぐるみ", kanji: "", zh: "絨毛娃娃", romaji: "nuigurumi" },
        { jp: "ヌードル", kanji: "", zh: "麵條", romaji: "nuudoru" }
      ]
    },
    {
      id: "ne", row: "na", col: 3, hira: "ね", kata: "ネ", romaji: "ne",
      zhHint: "n + e，短促平穩。",
      hiraOrigin: "祢", kataOrigin: "祢",
      hiraMnemonic: "右邊尾巴捲成小圈圈，像「貓咪 (neko)」蜷起來的尾巴！",
      kataMnemonic: "就是中文的示字旁「礻」，源自「祢」字的左邊。",
      words: [
        { jp: "ねこ", kanji: "猫", zh: "貓咪", romaji: "neko" },
        { jp: "ネクタイ", kanji: "", zh: "領帶", romaji: "nekutai" }
      ]
    },
    {
      id: "no", row: "na", col: 4, hira: "の", kata: "ノ", romaji: "no",
      zhHint: "n + o，非常常見的助詞「的」。",
      hiraOrigin: "乃", kataOrigin: "乃",
      hiraMnemonic: "繞一圈像禁止標誌「NO！」的圓圈，台灣招牌也超常見「の」！",
      kataMnemonic: "「乃」字的第一筆，簡潔有力的一撇「ノ」，說「NO」乾脆俐落。",
      words: [
        { jp: "のり", kanji: "海苔", zh: "海苔", romaji: "nori" },
        { jp: "ノート", kanji: "", zh: "筆記本", romaji: "nooto" }
      ]
    },

    // は行
    {
      id: "ha", row: "ha", col: 0, hira: "は", kata: "ハ", romaji: "ha",
      zhHint: "類似「哈」。當助詞時讀作「wa」。",
      hiraOrigin: "波", kataOrigin: "八",
      hiraMnemonic: "左邊一豎、右邊十字打結，像英文 H + a，開心大笑「哈 (ha) 哈！」。",
      kataMnemonic: "就是中文的「八」字！八字鬍大叔笑起來「哈 (ha) 哈哈」。",
      words: [
        { jp: "はな", kanji: "花", zh: "花朵", romaji: "hana" },
        { jp: "ハンバーガー", kanji: "", zh: "漢堡", romaji: "hanbaagaa" }
      ]
    },
    {
      id: "hi", row: "ha", col: 1, hira: "ひ", kata: "ヒ", romaji: "hi",
      zhHint: "接近「嘻」，氣流從舌面與硬顎間輕輕送出。",
      hiraOrigin: "比", kataOrigin: "比",
      hiraMnemonic: "長得像一張大大咧開的笑臉嘴巴，發出「嘻 (hi) 嘻」笑聲！",
      kataMnemonic: "取自「比」字的左半邊「匕」，像一隻「匕 (hi)」首。",
      words: [
        { jp: "ひと", kanji: "人", zh: "人", romaji: "hito" },
        { jp: "ヒーロー", kanji: "", zh: "英雄", romaji: "hiiroo" }
      ]
    },
    {
      id: "fu", row: "ha", col: 2, hira: "ふ", kata: "フ", romaji: "fu",
      zhHint: "雙唇微開輕輕吹氣（像吹熄蠟燭），上齒不要咬下唇。",
      hiraOrigin: "不", kataOrigin: "不",
      hiraMnemonic: "像「富 (Fu)」士山山頂飄著一朵白雲，左右還有兩棵小樹。",
      kataMnemonic: "像富士山的一側山坡，只有一筆，輕吹一口氣「呼 (fu)」。",
      words: [
        { jp: "ふゆ", kanji: "冬", zh: "冬天", romaji: "fuyu" },
        { jp: "フルーツ", kanji: "", zh: "水果", romaji: "furuutsu" }
      ]
    },
    {
      id: "he", row: "ha", col: 3, hira: "へ", kata: "ヘ", romaji: "he",
      zhHint: "h + e。當方向助詞時讀作「e」。",
      hiraOrigin: "部", kataOrigin: "部",
      hiraMnemonic: "平片假名幾乎長一模一樣！像一座小山丘或微笑的眼睛「へ」。",
      kataMnemonic: "和平假名「へ」幾乎完全相同，線條稍微硬挺一點。",
      words: [
        { jp: "へや", kanji: "部屋", zh: "房間", romaji: "heya" },
        { jp: "ヘルメット", kanji: "", zh: "安全帽", romaji: "herumetto" }
      ]
    },
    {
      id: "ho", row: "ha", col: 4, hira: "ほ", kata: "ホ", romaji: "ho",
      zhHint: "類似「齁」的短音。",
      hiraOrigin: "保", kataOrigin: "保",
      hiraMnemonic: "比「は」多了一頂帽子（兩橫不出頭），像聖誕老人戴帽子喊「Ho Ho Ho！」。",
      kataMnemonic: "取自「保」字右下方的「木」字簡化，像「ホ」裡有十字與兩點。",
      words: [
        { jp: "ほし", kanji: "星", zh: "星星", romaji: "hoshi" },
        { jp: "ホテル", kanji: "", zh: "飯店", romaji: "hoteru" }
      ]
    },

    // ま行
    {
      id: "ma", row: "ma", col: 0, hira: "ま", kata: "マ", romaji: "ma",
      zhHint: "類似「媽」。",
      hiraOrigin: "末", kataOrigin: "末",
      hiraMnemonic: "來自「末」字，兩橫穿過一豎再打結，像「媽 (ma)」媽綁起圍裙。",
      kataMnemonic: "像媽媽張開雙臂的側面，兩筆折角乾脆好認。",
      words: [
        { jp: "まち", kanji: "町", zh: "城鎮／街道", romaji: "machi" },
        { jp: "マンゴー", kanji: "", zh: "芒果", romaji: "mangoo" }
      ]
    },
    {
      id: "mi", row: "ma", col: 1, hira: "み", kata: "ミ", romaji: "mi",
      zhHint: "類似「咪」。",
      hiraOrigin: "美", kataOrigin: "三",
      hiraMnemonic: "長得像數字「21」，想像「21」歲正是「美 (mi)」麗的年紀！",
      kataMnemonic: "三條斜斜的「貓咪 (mi)」鬍鬚，就是「三」字斜寫！",
      words: [
        { jp: "みず", kanji: "水", zh: "水", romaji: "mizu" },
        { jp: "ミルク", kanji: "", zh: "牛奶", romaji: "miruku" }
      ]
    },
    {
      id: "mu", row: "ma", col: 2, hira: "む", kata: "ム", romaji: "mu",
      zhHint: "m + 不嘟嘴的 u。",
      hiraOrigin: "武", kataOrigin: "牟",
      hiraMnemonic: "像一頭乳牛的側臉，右上角還有一隻耳朵，叫著「哞 (mu)〜」。",
      kataMnemonic: "就是「牟」字上面那個「厶」！牛叫聲就是「牟 (mu)」。",
      words: [
        { jp: "むし", kanji: "虫", zh: "昆蟲", romaji: "mushi" },
        { jp: "ムード", kanji: "", zh: "氣氛", romaji: "muudo" }
      ]
    },
    {
      id: "me", row: "ma", col: 3, hira: "め", kata: "メ", romaji: "me",
      zhHint: "m + e，日文的「眼睛」就念 め (me)。",
      hiraOrigin: "女", kataOrigin: "女",
      hiraMnemonic: "「女」字草書！和「ぬ」很像，但「め」沒有尾巴小圈圈，像一隻「眼 (me)」睛。",
      kataMnemonic: "取自「女」字交叉的那兩筆，像一個俐落的打叉「メ」。",
      words: [
        { jp: "めがね", kanji: "眼鏡", zh: "眼鏡", romaji: "megane" },
        { jp: "メロン", kanji: "", zh: "哈密瓜", romaji: "meron" }
      ]
    },
    {
      id: "mo", row: "ma", col: 4, hira: "も", kata: "モ", romaji: "mo",
      zhHint: "m + o，類似短促的「摸」。",
      hiraOrigin: "毛", kataOrigin: "毛",
      hiraMnemonic: "就是中文的「毛 (mo)」字！想成在釣魚鉤上多加（more）兩隻餌。",
      kataMnemonic: "也是「毛」字去掉捲尾，兩橫一豎折，方正版的毛。",
      words: [
        { jp: "もも", kanji: "桃", zh: "水蜜桃", romaji: "momo" },
        { jp: "モデル", kanji: "", zh: "模特兒", romaji: "moderu" }
      ]
    },

    // や行
    {
      id: "ya", row: "ya", col: 0, hira: "や", kata: "ヤ", romaji: "ya",
      zhHint: "類似「呀」。",
      hiraOrigin: "也", kataOrigin: "也",
      hiraMnemonic: "來自「也」字，像一隻長角氂牛（yak）的側影。",
      kataMnemonic: "同樣來自「也」字，比平假名少了右邊一點，更俐落有角。",
      words: [
        { jp: "やま", kanji: "山", zh: "山", romaji: "yama" },
        { jp: "ヤクルト", kanji: "", zh: "養樂多", romaji: "yakuruto" }
      ]
    },
    {
      id: "yu", row: "ya", col: 2, hira: "ゆ", kata: "ユ", romaji: "yu",
      zhHint: "y + 不嘟嘴的 u，接近輕促的「優」。",
      hiraOrigin: "由", kataOrigin: "由",
      hiraMnemonic: "像一條向右游的熱帶魚！日本溫泉暖簾上常寫著大大的「ゆ（湯）」。",
      kataMnemonic: "像潛水艇伸出水面的潛望鏡，底下一橫是水面。",
      words: [
        { jp: "ゆき", kanji: "雪", zh: "雪", romaji: "yuki" },
        { jp: "ユニクロ", kanji: "", zh: "UNIQLO", romaji: "yunikuro" }
      ]
    },
    {
      id: "yo", row: "ya", col: 4, hira: "よ", kata: "ヨ", romaji: "yo",
      zhHint: "類似「優」的 o 音（yo）。",
      hiraOrigin: "与", kataOrigin: "與",
      hiraMnemonic: "像一顆垂著繩子的「溜溜球 (yo-yo)」，隨時可以甩出去！",
      kataMnemonic: "像左右反轉的英文大寫「E」，三橫對齊右邊，念「喲 (yo)！」。",
      words: [
        { jp: "よる", kanji: "夜", zh: "夜晚", romaji: "yoru" },
        { jp: "ヨーグルト", kanji: "", zh: "優格", romaji: "yooguruto" }
      ]
    },

    // ら行
    {
      id: "ra", row: "ra", col: 0, hira: "ら", kata: "ラ", romaji: "ra",
      zhHint: "舌尖輕彈上顎一下（介於 la 與 ra 之間），不捲舌。",
      hiraOrigin: "良", kataOrigin: "良",
      hiraMnemonic: "像數字「5」戴了一頂小帽子，像一隻可愛的兔子（rabbit）。",
      kataMnemonic: "像一碗「拉 (ra)」麵的蓋子微掀開，飄出香味！",
      words: [
        { jp: "らいねん", kanji: "来年", zh: "明年", romaji: "rainen" },
        { jp: "ラーメン", kanji: "", zh: "拉麵", romaji: "raamen" }
      ]
    },
    {
      id: "ri", row: "ra", col: 1, hira: "り", kata: "リ", romaji: "ri",
      zhHint: "舌尖輕彈發 ri/li，像「利」的輕音。",
      hiraOrigin: "利", kataOrigin: "利",
      hiraMnemonic: "就是「利」字的右半邊（刂），兩條河岸像一條「河流 (river)」。",
      kataMnemonic: "和平假名幾乎一樣！只是左邊那一豎不帶回勾，更筆直。",
      words: [
        { jp: "りんご", kanji: "林檎", zh: "蘋果", romaji: "ringo" },
        { jp: "リボン", kanji: "", zh: "緞帶", romaji: "ribon" }
      ]
    },
    {
      id: "ru", row: "ra", col: 2, hira: "る", kata: "ル", romaji: "ru",
      zhHint: "舌尖輕彈 + 不嘟嘴的 u。",
      hiraOrigin: "留", kataOrigin: "流",
      hiraMnemonic: "像數字「3」尾巴多繞一個紅寶石（ruby）圈圈！對照「ろ」沒有圈圈。",
      kataMnemonic: "取自「流」字右下方，像樹「根 (root)」分開的兩條腿。",
      words: [
        { jp: "るす", kanji: "留守", zh: "不在家", romaji: "rusu" },
        { jp: "ルール", kanji: "", zh: "規則", romaji: "ruuru" }
      ]
    },
    {
      id: "re", row: "ra", col: 3, hira: "れ", kata: "レ", romaji: "re",
      zhHint: "舌尖輕彈 + e。",
      hiraOrigin: "礼", kataOrigin: "礼",
      hiraMnemonic: "跟「ね」「わ」是三胞胎！但「れ」的尾巴向右踢出去，像在「練 (re)」踢腿！",
      kataMnemonic: "就是「礼」字的右半邊，像一個大大的打勾「レ」，準備好（ready）！",
      words: [
        { jp: "れきし", kanji: "歴史", zh: "歷史", romaji: "rekishi" },
        { jp: "レモン", kanji: "", zh: "檸檬", romaji: "remon" }
      ]
    },
    {
      id: "ro", row: "ra", col: 4, hira: "ろ", kata: "ロ", romaji: "ro",
      zhHint: "舌尖輕彈 + o。",
      hiraOrigin: "呂", kataOrigin: "呂",
      hiraMnemonic: "長得像數字「3」，比「る」少了尾巴的小圈圈，是一條暢通的「路 (road)」。",
      kataMnemonic: "就是中文的「口」字！取自「呂」字的一半，像機器人（robot）的方頭。",
      words: [
        { jp: "ろうそく", kanji: "蝋燭", zh: "蠟燭", romaji: "rousoku" },
        { jp: "ロボット", kanji: "", zh: "機器人", romaji: "robotto" }
      ]
    },

    // わ行
    {
      id: "wa", row: "wa", col: 0, hira: "わ", kata: "ワ", romaji: "wa",
      zhHint: "類似「哇」，雙唇不必過度收圓。",
      hiraOrigin: "和", kataOrigin: "和",
      hiraMnemonic: "三胞胎中最圓潤的一位！大大的圓肚子像「哇 (wa)」吃太飽了。",
      kataMnemonic: "「和」字右邊「口」打開底部，像一隻「青蛙 (wa)」張開嘴。",
      words: [
        { jp: "わたし", kanji: "私", zh: "我", romaji: "watashi" },
        { jp: "ワイン", kanji: "", zh: "葡萄酒", romaji: "wain" }
      ]
    },
    {
      id: "wo", row: "wa", col: 2, hira: "を", kata: "ヲ", romaji: "o (wo)",
      zhHint: "現代日文發音與「お」相同，主要用來當文法助詞（受詞標記）。",
      hiraOrigin: "遠", kataOrigin: "乎",
      hiraMnemonic: "像一個人站在懸崖邊喊「喔 (o)！好高！」。幾乎只當助詞出現。",
      kataMnemonic: "兩橫加一撇，平常很少出現，多半只在漫畫擬聲詞或特殊標記看到。",
      words: [
        { jp: "みずをのむ", kanji: "水を飲む", zh: "喝水", romaji: "mizu o nomu" },
        { jp: "ほんをよむ", kanji: "本を読む", zh: "看書", romaji: "hon o yomu" }
      ]
    },
    {
      id: "n", row: "wa", col: 4, hira: "ん", kata: "ン", romaji: "n",
      zhHint: "鼻音撥音，自成一拍，絕不會出現在單字的第一個字。",
      hiraOrigin: "无", kataOrigin: "尓",
      hiraMnemonic: "長得就像英文小寫的「n」！念起來就是鼻音「嗯 (n)」。",
      kataMnemonic: "只有一點＋由下往上挑的一畫（單眼眨眼），注意別跟「ソ」搞混！",
      words: [
        { jp: "ほん", kanji: "本", zh: "書本", romaji: "hon" },
        { jp: "パン", kanji: "", zh: "麵包", romaji: "pan" }
      ]
    }
  ];

  // 8 Extra Dojo Tracks: 5 Dakuon/Handakuon + 3 Grouped Youon (each supports Hiragana & Katakana)
  var EXTRA_ROWS = [
    { id: "ga", label: "が行", kataLabel: "ガ行", sub: "g + 母音（か行＋゛）", badge: "が", kataBadge: "ガ", category: "dakuon", color: "indigo", tip: "か行加上濁點「゛」變成聲帶震動的 g 音。" },
    { id: "za", label: "ざ行", kataLabel: "ザ行", sub: "z + 母音（さ行＋゛）", badge: "ざ", kataBadge: "ザ", category: "dakuon", color: "indigo", tip: "さ行加上濁點「゛」，注意「じ (ji)」接近「基」的濁音。" },
    { id: "da", label: "だ行", kataLabel: "ダ行", sub: "d + 母音（た行＋゛）", badge: "だ", kataBadge: "ダ", category: "dakuon", color: "indigo", tip: "た行加上濁點「゛」，其中「ぢ＝じ」「づ＝ず」現代讀音相同，僅少數連濁詞使用。" },
    { id: "ba", label: "ば行", kataLabel: "バ行", sub: "b + 母音（は行＋゛）", badge: "ば", kataBadge: "バ", category: "dakuon", color: "indigo", tip: "は行加上濁點「゛」變成雙唇濁音 b。" },
    { id: "pa", label: "ぱ行", kataLabel: "パ行", sub: "p + 母音（は行＋゜半濁音）", badge: "ぱ", kataBadge: "パ", category: "dakuon", color: "indigo", tip: "は行加上半濁點「゜」變成清脆的爆破音 p，外來語與擬聲詞超高頻。" },
    { id: "youon1", label: "拗音・上", kataLabel: "拗音・上", sub: "きゃ・しゃ・ちゃ（9 字高頻拗音）", badge: "きゃ", kataBadge: "キャ", category: "youon", color: "indigo", tip: "い段大字＋小寫「ゃ・ゅ・ょ」合念成 1 拍，是最常出現的拗音組合。" },
    { id: "youon2", label: "拗音・中", kataLabel: "拗音・中", sub: "にゃ・ひゃ・みゃ・りゃ（12 字生活拗音）", badge: "にゃ", kataBadge: "ニャ", category: "youon", color: "indigo", tip: "發音連貫滑過成 1 拍，注意小寫「ゃ・ゅ・ょ」不要寫成大字。" },
    { id: "youon3", label: "拗音・下", kataLabel: "拗音・下", sub: "ぎゃ・じゃ・びゃ・ぴゃ（12 字濁／半濁拗音）", badge: "ぎゃ", kataBadge: "ギャ", category: "youon", color: "indigo", tip: "濁音與半濁音的拗音，包含牛乳、醫院、果汁等超高頻日常詞彙。" }
  ];

  // Dakuon & Handakuon (濁音・半濁音 25 字)
  var DAKUON = [
    { row: "が行", rowId: "ga", items: [
      { id: "ga", row: "ga", category: "dakuon", hira: "が", kata: "ガ", romaji: "ga", baseRule: "か + ゛ → が", zhHint: "聲帶震動的 ga（接近台語「我」的起音），在字中常帶輕微鼻濁音。", words: [{ jp: "がっこう", kanji: "学校", zh: "學校", romaji: "gakkou" }, { jp: "ガス", kanji: "", zh: "瓦斯／氣體", romaji: "gasu" }] },
      { id: "gi", row: "ga", category: "dakuon", hira: "ぎ", kata: "ギ", romaji: "gi", baseRule: "き + ゛ → ぎ", zhHint: "聲帶震動的 gi，舌根輕貼軟顎發音。", words: [{ jp: "ぎんこう", kanji: "銀行", zh: "銀行", romaji: "ginkou" }, { jp: "ギター", kanji: "", zh: "吉他", romaji: "gitaa" }] },
      { id: "gu", row: "ga", category: "dakuon", hira: "ぐ", kata: "グ", romaji: "gu", baseRule: "く + ゛ → ぐ", zhHint: "g + 不嘟嘴的 u，輕短有力。", words: [{ jp: "ぐあい", kanji: "具合", zh: "身體狀況／情形", romaji: "guai" }, { jp: "グラス", kanji: "", zh: "玻璃杯", romaji: "gurasu" }] },
      { id: "ge", row: "ga", category: "dakuon", hira: "げ", kata: "ゲ", romaji: "ge", baseRule: "け + ゛ → げ", zhHint: "g + e，類似英文 get 的起音。", words: [{ jp: "げんき", kanji: "元気", zh: "有精神／健康", romaji: "genki" }, { jp: "ゲーム", kanji: "", zh: "遊戲", romaji: "geemu" }] },
      { id: "go", row: "ga", category: "dakuon", hira: "ご", kata: "ゴ", romaji: "go", baseRule: "こ + ゛ → ご", zhHint: "g + o，短促清脆，日文數字 5 就是 ご。", words: [{ jp: "ごはん", kanji: "ご飯", zh: "白飯／餐點", romaji: "gohan" }, { jp: "ゴルフ", kanji: "", zh: "高爾夫球", romaji: "gorufu" }] }
    ]},
    { row: "ざ行", rowId: "za", items: [
      { id: "za", row: "za", category: "dakuon", hira: "ざ", kata: "ザ", romaji: "za", baseRule: "さ + ゛ → ざ", zhHint: "z + a，舌尖靠近齒齦並讓聲帶震動。", words: [{ jp: "ざっし", kanji: "雑誌", zh: "雜誌", romaji: "zasshi" }, { jp: "デザート", kanji: "", zh: "甜點", romaji: "dezaato" }] },
      { id: "ji", row: "za", category: "dakuon", hira: "じ", kata: "ジ", romaji: "ji", baseRule: "し + ゛ → じ", zhHint: "念 ji（接近英文 jeans 的起音），現代日文 95% 的 ji 音都寫「じ」。", words: [{ jp: "じかん", kanji: "時間", zh: "時間", romaji: "jikan" }, { jp: "ジーンズ", kanji: "", zh: "牛仔褲", romaji: "jiinzu" }] },
      { id: "zu", row: "za", category: "dakuon", hira: "ず", kata: "ズ", romaji: "zu", baseRule: "す + ゛ → ず", zhHint: "z + 不嘟嘴的 u，現代日文絕大多數 zu 音都寫「ず」。", words: [{ jp: "ちず", kanji: "地図", zh: "地圖", romaji: "chizu" }, { jp: "ズボン", kanji: "", zh: "長褲", romaji: "zubon" }] },
      { id: "ze", row: "za", category: "dakuon", hira: "ぜ", kata: "ゼ", romaji: "ze", baseRule: "せ + ゛ → ぜ", zhHint: "z + e，類似英文 zero 的前半音。", words: [{ jp: "かぜ", kanji: "風／風邪", zh: "風／感冒", romaji: "kaze" }, { jp: "ゼロ", kanji: "", zh: "零", romaji: "zero" }] },
      { id: "zo", row: "za", category: "dakuon", hira: "ぞ", kata: "ゾ", romaji: "zo", baseRule: "そ + ゛ → ぞ", zhHint: "z + o，聲帶震動滑出 o 音。", words: [{ jp: "かぞく", kanji: "家族", zh: "家人", romaji: "kazoku" }, { jp: "リゾート", kanji: "", zh: "度假村", romaji: "rizooto" }] }
    ]},
    { row: "だ行", rowId: "da", items: [
      { id: "da", row: "da", category: "dakuon", hira: "だ", kata: "ダ", romaji: "da", baseRule: "た + ゛ → だ", zhHint: "聲帶震動的 da，類似台語「踏」的起音。", words: [{ jp: "だいがく", kanji: "大学", zh: "大學", romaji: "daigaku" }, { jp: "ダンス", kanji: "", zh: "跳舞", romaji: "dansu" }] },
      { id: "dji", row: "da", category: "dakuon", hira: "ぢ", kata: "ヂ", romaji: "ji", baseRule: "ち + ゛ → ぢ（同音 じ）", zhHint: "現代發音與「じ (ji)」完全相同！只出現在少數連濁詞（如「鼻血 はなぢ」）。", words: [{ jp: "はなぢ", kanji: "鼻血", zh: "流鼻血", romaji: "hanaji" }, { jp: "ちぢむ", kanji: "縮む", zh: "縮水／縮小", romaji: "chijimu" }] },
      { id: "dzu", row: "da", category: "dakuon", hira: "づ", kata: "ヅ", romaji: "zu", baseRule: "つ + ゛ → づ（同音 ず）", zhHint: "現代發音與「ず (zu)」完全相同！多見於複合連濁詞（如「続く つづく」）。", words: [{ jp: "つづく", kanji: "続く", zh: "持續／接續", romaji: "tsuzuku" }, { jp: "みかづき", kanji: "三日月", zh: "新月／眉月", romaji: "mikazuki" }] },
      { id: "de", row: "da", category: "dakuon", hira: "で", kata: "デ", romaji: "de", baseRule: "て + ゛ → で", zhHint: "d + e，非常高頻的文法助詞與單字音。", words: [{ jp: "でんしゃ", kanji: "電車", zh: "電車", romaji: "densha" }, { jp: "デパート", kanji: "", zh: "百貨公司", romaji: "depaato" }] },
      { id: "do", row: "da", category: "dakuon", hira: "ど", kata: "ド", romaji: "do", baseRule: "と + ゛ → ど", zhHint: "d + o，類似短促的 do。", words: [{ jp: "まど", kanji: "窓", zh: "窗戶", romaji: "mado" }, { jp: "ドア", kanji: "", zh: "門", romaji: "doa" }] }
    ]},
    { row: "ば行", rowId: "ba", items: [
      { id: "ba", row: "ba", category: "dakuon", hira: "ば", kata: "バ", romaji: "ba", baseRule: "は + ゛ → ば", zhHint: "雙唇閉合再送出的濁音 ba。", words: [{ jp: "かばん", kanji: "鞄", zh: "包包／書包", romaji: "kaban" }, { jp: "バス", kanji: "", zh: "公車／巴士", romaji: "basu" }] },
      { id: "bi", row: "ba", category: "dakuon", hira: "び", kata: "ビ", romaji: "bi", baseRule: "ひ + ゛ → び", zhHint: "b + i，短促清晰。", words: [{ jp: "えび", kanji: "海老", zh: "蝦子", romaji: "ebi" }, { jp: "ビール", kanji: "", zh: "啤酒", romaji: "biiru" }] },
      { id: "bu", row: "ba", category: "dakuon", hira: "ぶ", kata: "ブ", romaji: "bu", baseRule: "ふ + ゛ → ぶ", zhHint: "b + 不嘟嘴的 u。", words: [{ jp: "ぶた", kanji: "豚", zh: "豬", romaji: "buta" }, { jp: "ブーツ", kanji: "", zh: "靴子", romaji: "buutsu" }] },
      { id: "be", row: "ba", category: "dakuon", hira: "べ", kata: "ベ", romaji: "be", baseRule: "へ + ゛ → べ", zhHint: "b + e，類似英文 bed 的起音。", words: [{ jp: "べんとう", kanji: "弁当", zh: "便當", romaji: "bentou" }, { jp: "ベッド", kanji: "", zh: "床", romaji: "beddo" }] },
      { id: "bo", row: "ba", category: "dakuon", hira: "ぼ", kata: "ボ", romaji: "bo", baseRule: "ほ + ゛ → ぼ", zhHint: "b + o，短促飽滿。", words: [{ jp: "ぼうし", kanji: "帽子", zh: "帽子", romaji: "boushi" }, { jp: "ボタン", kanji: "", zh: "按鈕／鈕扣", romaji: "botan" }] }
    ]},
    { row: "ぱ行（半濁音）", rowId: "pa", items: [
      { id: "pa", row: "pa", category: "dakuon", hira: "ぱ", kata: "パ", romaji: "pa", baseRule: "は + ゜ → ぱ", zhHint: "清脆的爆破音 pa（類似「怕」），字中氣音略輕。", words: [{ jp: "ぱちぱち", kanji: "", zh: "拍手聲／劈啪聲", romaji: "pachipachi" }, { jp: "パン", kanji: "", zh: "麵包", romaji: "pan" }] },
      { id: "pi", row: "pa", category: "dakuon", hira: "ぴ", kata: "ピ", romaji: "pi", baseRule: "ひ + ゜ → ぴ", zhHint: "清脆的 pi，常見於擬態詞與外來語。", words: [{ jp: "ぴかぴか", kanji: "", zh: "閃閃發亮", romaji: "pikapika" }, { jp: "ピザ", kanji: "", zh: "披薩", romaji: "piza" }] },
      { id: "pu", row: "pa", category: "dakuon", hira: "ぷ", kata: "プ", romaji: "pu", baseRule: "ふ + ゜ → ぷ", zhHint: "p + 不嘟嘴的 u。", words: [{ jp: "てんぷら", kanji: "天ぷら", zh: "天婦羅", romaji: "tenpura" }, { jp: "プール", kanji: "", zh: "游泳池", romaji: "puuru" }] },
      { id: "pe", row: "pa", category: "dakuon", hira: "ぺ", kata: "ペ", romaji: "pe", baseRule: "へ + ゜ → ぺ", zhHint: "p + e，類似英文 pen 的起音。", words: [{ jp: "ぺこぺこ", kanji: "", zh: "肚子餓扁扁", romaji: "pekopeko" }, { jp: "ペン", kanji: "", zh: "筆", romaji: "pen" }] },
      { id: "po", row: "pa", category: "dakuon", hira: "ぽ", kata: "ポ", romaji: "po", baseRule: "ほ + ゜ → ぽ", zhHint: "p + o，短促清脆。", words: [{ jp: "さんぽ", kanji: "散歩", zh: "散步", romaji: "sanpo" }, { jp: "ポケット", kanji: "", zh: "口袋", romaji: "poketto" }] }
    ]}
  ];

  // Youon (拗音 33 字)
  var YOUON = [
    { row: "き", rowId: "youon1", items: [
      { id: "kya", row: "youon1", category: "youon", hira: "きゃ", kata: "キャ", romaji: "kya", baseRule: "き + ゃ → きゃ（1 拍）", zhHint: "き 與小寫 ゃ 連成 1 拍快速滑出 kya，不要念成兩拍 ki-ya。", words: [{ jp: "きゃく", kanji: "客", zh: "客人", romaji: "kyaku" }, { jp: "キャンプ", kanji: "", zh: "露營", romaji: "kyanpu" }] },
      { id: "kyu", row: "youon1", category: "youon", hira: "きゅ", kata: "キュ", romaji: "kyu", baseRule: "き + ゅ → きゅ（1 拍）", zhHint: "き 與小寫 ゅ 合念 1 拍 kyu。", words: [{ jp: "きゅうり", kanji: "胡瓜", zh: "小黃瓜", romaji: "kyuuri" }, { jp: "キュート", kanji: "", zh: "可愛的", romaji: "kyuuto" }] },
      { id: "kyo", row: "youon1", category: "youon", hira: "きょ", kata: "キョ", romaji: "kyo", baseRule: "き + ょ → きょ（1 拍）", zhHint: "き 與小寫 ょ 合念 1 拍 kyo。", words: [{ jp: "きょう", kanji: "今日", zh: "今天", romaji: "kyou" }, { jp: "きょうと", kanji: "京都", zh: "京都", romaji: "kyouto" }] }
    ]},
    { row: "し", rowId: "youon1", items: [
      { id: "sha", row: "youon1", category: "youon", hira: "しゃ", kata: "シャ", romaji: "sha", baseRule: "し + ゃ → しゃ（1 拍）", zhHint: "接近「蝦」的輕音 sha，不要捲舌。", words: [{ jp: "しゃしん", kanji: "写真", zh: "照片", romaji: "shashin" }, { jp: "シャツ", kanji: "", zh: "襯衫", romaji: "shatsu" }] },
      { id: "shu", row: "youon1", category: "youon", hira: "しゅ", kata: "シュ", romaji: "shu", baseRule: "し + ゅ → しゅ（1 拍）", zhHint: "接近輕促的「修」但嘴唇不嘟起。", words: [{ jp: "しゅくだい", kanji: "宿題", zh: "作業", romaji: "shukudai" }, { jp: "シュガー", kanji: "", zh: "砂糖", romaji: "shugaa" }] },
      { id: "sho", row: "youon1", category: "youon", hira: "しょ", kata: "ショ", romaji: "sho", baseRule: "し + ょ → しょ（1 拍）", zhHint: "接近「休」偏 o 的短音 sho。", words: [{ jp: "しょうゆ", kanji: "醤油", zh: "醬油", romaji: "shouyu" }, { jp: "ショップ", kanji: "", zh: "商店", romaji: "shoppu" }] }
    ]},
    { row: "ち", rowId: "youon1", items: [
      { id: "cha", row: "youon1", category: "youon", hira: "ちゃ", kata: "チャ", romaji: "cha", baseRule: "ち + ゃ → ちゃ（1 拍）", zhHint: "接近「恰」但不捲舌，合念 1 拍。", words: [{ jp: "おちゃ", kanji: "お茶", zh: "茶", romaji: "ocha" }, { jp: "チャンス", kanji: "", zh: "機會", romaji: "chansu" }] },
      { id: "chu", row: "youon1", category: "youon", hira: "ちゅ", kata: "チュ", romaji: "chu", baseRule: "ち + ゅ → ちゅ（1 拍）", zhHint: "接近「秋」的不嘟嘴短音 chu。", words: [{ jp: "ちゅうい", kanji: "注意", zh: "注意／小心", romaji: "chuui" }, { jp: "チューブ", kanji: "", zh: "軟管／管子", romaji: "chuubu" }] },
      { id: "cho", row: "youon1", category: "youon", hira: "ちょ", kata: "チョ", romaji: "cho", baseRule: "ち + ょ → ちょ（1 拍）", zhHint: "ち 與小寫 ょ 合念 1 拍 cho。", words: [{ jp: "ちょっと", kanji: "", zh: "稍微／等一下", romaji: "chotto" }, { jp: "チョコ", kanji: "", zh: "巧克力", romaji: "choko" }] }
    ]},
    { row: "に", rowId: "youon2", items: [
      { id: "nya", row: "youon2", category: "youon", hira: "にゃ", kata: "ニャ", romaji: "nya", baseRule: "に + ゃ → にゃ（1 拍）", zhHint: "像小貓叫聲「喵 (nya)」，合念 1 拍。", words: [{ jp: "にゃんこ", kanji: "", zh: "小貓咪", romaji: "nyanko" }, { jp: "こんにゃく", kanji: "蒟蒻", zh: "蒟蒻", romaji: "konnyaku" }] },
      { id: "nyu", row: "youon2", category: "youon", hira: "にゅ", kata: "ニュ", romaji: "nyu", baseRule: "に + ゅ → にゅ（1 拍）", zhHint: "に 與小寫 ゅ 合念 1 拍 nyu。", words: [{ jp: "ぎゅうにゅう", kanji: "牛乳", zh: "鮮奶", romaji: "gyuunyuu" }, { jp: "ニュース", kanji: "", zh: "新聞", romaji: "nyuusu" }] },
      { id: "nyo", row: "youon2", category: "youon", hira: "にょ", kata: "ニョ", romaji: "nyo", baseRule: "に + ょ → にょ（1 拍）", zhHint: "に 與小寫 ょ 合念 1 拍 nyo。", words: [{ jp: "にょろにょろ", kanji: "", zh: "扭來扭去（擬態詞）", romaji: "nyoronyoro" }] }
    ]},
    { row: "ひ", rowId: "youon2", items: [
      { id: "hya", row: "youon2", category: "youon", hira: "ひゃ", kata: "ヒャ", romaji: "hya", baseRule: "ひ + ゃ → ひゃ（1 拍）", zhHint: "ひ 與小寫 ゃ 快速滑出 1 拍 hya。", words: [{ jp: "ひゃく", kanji: "百", zh: "一百", romaji: "hyaku" }] },
      { id: "hyu", row: "youon2", category: "youon", hira: "ひゅ", kata: "ヒュ", romaji: "hyu", baseRule: "ひ + ゅ → ひゅ（1 拍）", zhHint: "ひ 與小寫 ゅ 合念 1 拍 hyu（像風吹過的聲音）。", words: [{ jp: "ひゅうひゅう", kanji: "", zh: "呼呼風聲", romaji: "hyuuhyuu" }, { jp: "ヒューズ", kanji: "", zh: "保險絲", romaji: "hyuuzu" }] },
      { id: "hyo", row: "youon2", category: "youon", hira: "ひょ", kata: "ヒョ", romaji: "hyo", baseRule: "ひ + ょ → ひょ（1 拍）", zhHint: "ひ 與小寫 ょ 合念 1 拍 hyo。", words: [{ jp: "ひょう", kanji: "表", zh: "表格", romaji: "hyou" }, { jp: "ひょうか", kanji: "評価", zh: "評價", romaji: "hyouka" }] }
    ]},
    { row: "み", rowId: "youon2", items: [
      { id: "mya", row: "youon2", category: "youon", hira: "みゃ", kata: "ミャ", romaji: "mya", baseRule: "み + ゃ → みゃ（1 拍）", zhHint: "み 與小寫 ゃ 合念 1 拍 mya。", words: [{ jp: "みゃく", kanji: "脈", zh: "脈搏", romaji: "myaku" }] },
      { id: "myu", row: "youon2", category: "youon", hira: "みゅ", kata: "ミュ", romaji: "myu", baseRule: "み + ゅ → みゅ（1 拍）", zhHint: "み 與小寫 ゅ 合念 1 拍 myu，外來語常用。", words: [{ jp: "ミュージック", kanji: "", zh: "音樂", romaji: "myuujikku" }, { jp: "ミュージアム", kanji: "", zh: "博物館", romaji: "myuujiamu" }] },
      { id: "myo", row: "youon2", category: "youon", hira: "みょ", kata: "ミョ", romaji: "myo", baseRule: "み + ょ → みょ（1 拍）", zhHint: "み 與小寫 ょ 合念 1 拍 myo。", words: [{ jp: "みょうじ", kanji: "名字", zh: "姓氏", romaji: "myouji" }] }
    ]},
    { row: "り", rowId: "youon2", items: [
      { id: "rya", row: "youon2", category: "youon", hira: "りゃ", kata: "リャ", romaji: "rya", baseRule: "り + ゃ → りゃ（1 拍）", zhHint: "舌尖輕彈滑出 rya，合念 1 拍。", words: [{ jp: "りゃくご", kanji: "略語", zh: "簡稱／縮寫", romaji: "ryakugo" }] },
      { id: "ryu", row: "youon2", category: "youon", hira: "りゅ", kata: "リュ", romaji: "ryu", baseRule: "り + ゅ → りゅ（1 拍）", zhHint: "り 與小寫 ゅ 合念 1 拍 ryu。", words: [{ jp: "りゅうがく", kanji: "留学", zh: "留學", romaji: "ryuugaku" }, { jp: "リュック", kanji: "", zh: "後背包", romaji: "ryukku" }] },
      { id: "ryo", row: "youon2", category: "youon", hira: "りょ", kata: "リョ", romaji: "ryo", baseRule: "り + ょ → りょ（1 拍）", zhHint: "り 與小寫 ょ 合念 1 拍 ryo，旅遊超高頻。", words: [{ jp: "りょこう", kanji: "旅行", zh: "旅行", romaji: "ryokou" }, { jp: "りょうり", kanji: "料理", zh: "料理／做菜", romaji: "ryouri" }] }
    ]},
    { row: "ぎ", rowId: "youon3", items: [
      { id: "gya", row: "youon3", category: "youon", hira: "ぎゃ", kata: "ギャ", romaji: "gya", baseRule: "ぎ + ゃ → ぎゃ（1 拍）", zhHint: "濁音 ぎ 與小寫 ゃ 合念 1 拍 gya。", words: [{ jp: "ぎゃく", kanji: "逆", zh: "相反", romaji: "gyaku" }, { jp: "ギャグ", kanji: "", zh: "笑話／梗", romaji: "gyagu" }] },
      { id: "gyu", row: "youon3", category: "youon", hira: "ぎゅ", kata: "ギュ", romaji: "gyu", baseRule: "ぎ + ゅ → ぎゅ（1 拍）", zhHint: "濁音 ぎ 與小寫 ゅ 合念 1 拍 gyu。", words: [{ jp: "ぎゅうにく", kanji: "牛肉", zh: "牛肉", romaji: "gyuuniku" }, { jp: "ぎゅうどん", kanji: "牛丼", zh: "牛丼／牛肉飯", romaji: "gyuudon" }] },
      { id: "gyo", row: "youon3", category: "youon", hira: "ぎょ", kata: "ギョ", romaji: "gyo", baseRule: "ぎ + ょ → ぎょ（1 拍）", zhHint: "濁音 ぎ 與小寫 ょ 合念 1 拍 gyo。", words: [{ jp: "ぎょうざ", kanji: "餃子", zh: "煎餃／水餃", romaji: "gyouza" }, { jp: "ぎょうれつ", kanji: "行列", zh: "排隊人龍", romaji: "gyouretsu" }] }
    ]},
    { row: "じ", rowId: "youon3", items: [
      { id: "ja", row: "youon3", category: "youon", hira: "じゃ", kata: "ジャ", romaji: "ja", baseRule: "じ + ゃ → じゃ（1 拍）", zhHint: "濁音 じ 與小寫 ゃ 合念 1 拍 ja。", words: [{ jp: "じゃがいも", kanji: "", zh: "馬鈴薯", romaji: "jagaimo" }, { jp: "ジャム", kanji: "", zh: "果醬", romaji: "jamu" }] },
      { id: "ju", row: "youon3", category: "youon", hira: "じゅ", kata: "ジュ", romaji: "ju", baseRule: "じ + ゅ → じゅ（1 拍）", zhHint: "濁音 じ 與小寫 ゅ 合念 1 拍 ju。", words: [{ jp: "じゅうしょ", kanji: "住所", zh: "住址", romaji: "juusho" }, { jp: "ジュース", kanji: "", zh: "果汁", romaji: "juusu" }] },
      { id: "jo", row: "youon3", category: "youon", hira: "じょ", kata: "ジョ", romaji: "jo", baseRule: "じ + ょ → じょ（1 拍）", zhHint: "濁音 じ 與小寫 ょ 合念 1 拍 jo。", words: [{ jp: "じょうず", kanji: "上手", zh: "擅長／厲害", romaji: "jouzu" }, { jp: "ジョギング", kanji: "", zh: "慢跑", romaji: "jogingu" }] }
    ]},
    { row: "び", rowId: "youon3", items: [
      { id: "bya", row: "youon3", category: "youon", hira: "びゃ", kata: "ビャ", romaji: "bya", baseRule: "び + ゃ → びゃ（1 拍）", zhHint: "濁音 び 與小寫 ゃ 合念 1 拍 bya。", words: [{ jp: "さんびゃく", kanji: "三百", zh: "三百", romaji: "sanbyaku" }] },
      { id: "byu", row: "youon3", category: "youon", hira: "びゅ", kata: "ビュ", romaji: "byu", baseRule: "び + ゅ → びゅ（1 拍）", zhHint: "濁音 び 與小寫 ゅ 合念 1 拍 byu，外來語常見。", words: [{ jp: "デビュー", kanji: "", zh: "出道／首次亮相", romaji: "debyuu" }, { jp: "ビュッフェ", kanji: "", zh: "自助餐", romaji: "byuffe" }] },
      { id: "byo", row: "youon3", category: "youon", hira: "びょ", kata: "ビョ", romaji: "byo", baseRule: "び + ょ → びょ（1 拍）", zhHint: "濁音 び 與小寫 ょ 合念 1 拍 byo。", words: [{ jp: "びょういん", kanji: "病院", zh: "醫院", romaji: "byouin" }, { jp: "びょうき", kanji: "病気", zh: "生病", romaji: "byouki" }] }
    ]},
    { row: "ぴ", rowId: "youon3", items: [
      { id: "pya", row: "youon3", category: "youon", hira: "ぴゃ", kata: "ピャ", romaji: "pya", baseRule: "ぴ + ゃ → ぴゃ（1 拍）", zhHint: "半濁音 ぴ 與小寫 ゃ 合念 1 拍 pya。", words: [{ jp: "はっぴゃく", kanji: "八百", zh: "八百", romaji: "happyaku" }] },
      { id: "pyu", row: "youon3", category: "youon", hira: "ぴゅ", kata: "ピュ", romaji: "pyu", baseRule: "ぴ + ゅ → ぴゅ（1 拍）", zhHint: "半濁音 ぴ 與小寫 ゅ 合念 1 拍 pyu。", words: [{ jp: "ピューマ", kanji: "", zh: "美洲獅", romaji: "pyuuma" }, { jp: "コンピュータ", kanji: "", zh: "電腦", romaji: "konpyuuta" }] },
      { id: "pyo", row: "youon3", category: "youon", hira: "ぴょ", kata: "ピョ", romaji: "pyo", baseRule: "ぴ + ょ → ぴょ（1 拍）", zhHint: "半濁音 ぴ 與小寫 ょ 合念 1 拍 pyo。", words: [{ jp: "はっぴょう", kanji: "発表", zh: "發表／報告", romaji: "happyou" }, { jp: "ぴょんぴょん", kanji: "", zh: "蹦蹦跳跳", romaji: "pyonpyon" }] }
    ]}
  ];

  // Confusable "Twin" Groups (雙胞胎找碴)
  var TWIN_GROUPS = [
    {
      id: "hira-ao", script: "hira", title: "あ vs お",
      ids: ["a", "o"],
      tip: "「あ」下面繞大圈沒點點；「お」右上方多一顆飛出去的小點點。"
    },
    {
      id: "hira-nume", script: "hira", title: "ぬ vs め",
      ids: ["nu", "me"],
      tip: "「ぬ (noodle)」尾巴多捲一圈像麵條；「め (眼)」尾巴乾脆停住沒捲圈。"
    },
    {
      id: "hira-wanere", script: "hira", title: "わ・ね・れ 三胞胎",
      ids: ["wa", "ne", "re"],
      tip: "「わ」大圓肚收進去；「ね」尾巴捲小圈像貓尾；「れ」尾巴往右外踢出去！"
    },
    {
      id: "hira-ruro", script: "hira", title: "る vs ろ",
      ids: ["ru", "ro"],
      tip: "「る」尾巴有圓圈像握著寶石；「ろ」尾巴空空如也像數字 3。"
    },
    {
      id: "hira-sachi", script: "hira", title: "さ vs ち vs き",
      ids: ["sa", "chi", "ki"],
      tip: "「さ」開口朝左、「ち」開口朝右（像 5）、「き」有兩道橫線。"
    },
    {
      id: "hira-haho", script: "hira", title: "は vs ほ vs ま",
      ids: ["ha", "ho", "ma"],
      tip: "「は」右邊一橫、「ほ」右邊兩橫不出頭、「ま」沒有左豎且兩橫穿過。"
    },
    {
      id: "kata-shitsu", script: "kata", title: "大魔王：シ・ツ・ソ・ン",
      ids: ["shi", "tsu", "so", "n"],
      tip: "口訣「シン向上挑、ツソ向下衝」！左邊直排點是 シ/ン，上面橫排點是 ツ/ソ。"
    },
    {
      id: "kata-kuketa", script: "kata", title: "ク・ケ・タ・ワ",
      ids: ["ku", "ke", "ta", "wa"],
      tip: "「ク」沒出頭、「タ」中間多一點像夕、「ケ」多一橫、「ワ」左邊是直豎。"
    },
    {
      id: "kata-ama", script: "kata", title: "ア vs マ vs ヤ",
      ids: ["a", "ma", "ya"],
      tip: "「ア」第二筆往左撇、「マ」第二筆往右下點、「ヤ」第二筆穿出頭。"
    },
    {
      id: "kata-noko", script: "kata", title: "コ vs ユ vs ヨ",
      ids: ["ko", "yu", "yo"],
      tip: "「コ」口字缺左邊、「ユ」底線往左右突出、「ヨ」中間多一橫。"
    }
  ];

  // Words unlocked progressively by row (5 words per row, using ONLY kana from this row & earlier rows!)
  var ROW_WORDS = {
    a: [
      { jp: "あい", kanji: "愛", zh: "愛", chars: ["あ", "い"] },
      { jp: "あお", kanji: "青", zh: "藍色", chars: ["あ", "お"] },
      { jp: "いえ", kanji: "家", zh: "家", chars: ["い", "え"] },
      { jp: "うえ", kanji: "上", zh: "上面", chars: ["う", "え"] },
      { jp: "あう", kanji: "会う", zh: "見面", chars: ["あ", "う"] }
    ],
    ka: [
      { jp: "あか", kanji: "赤", zh: "紅色", chars: ["あ", "か"] },
      { jp: "えき", kanji: "駅", zh: "車站", chars: ["え", "き"] },
      { jp: "いけ", kanji: "池", zh: "池塘", chars: ["い", "け"] },
      { jp: "こえ", kanji: "声", zh: "聲音", chars: ["こ", "え"] },
      { jp: "かお", kanji: "顔", zh: "臉", chars: ["か", "お"] }
    ],
    sa: [
      { jp: "すし", kanji: "寿司", zh: "壽司", chars: ["す", "し"] },
      { jp: "かさ", kanji: "傘", zh: "雨傘", chars: ["か", "さ"] },
      { jp: "あさ", kanji: "朝", zh: "早晨", chars: ["あ", "さ"] },
      { jp: "せかい", kanji: "世界", zh: "世界", chars: ["せ", "か", "い"] },
      { jp: "すいか", kanji: "西瓜", zh: "西瓜", chars: ["す", "い", "か"] }
    ],
    ta: [
      { jp: "くつ", kanji: "靴", zh: "鞋子", chars: ["く", "つ"] },
      { jp: "つき", kanji: "月", zh: "月亮", chars: ["つ", "き"] },
      { jp: "あした", kanji: "明日", zh: "明天", chars: ["あ", "し", "た"] },
      { jp: "とけい", kanji: "時計", zh: "時鐘", chars: ["と", "け", "い"] },
      { jp: "くち", kanji: "口", zh: "嘴巴", chars: ["く", "ち"] }
    ],
    na: [
      { jp: "いぬ", kanji: "犬", zh: "狗", chars: ["い", "ぬ"] },
      { jp: "ねこ", kanji: "猫", zh: "貓咪", chars: ["ね", "こ"] },
      { jp: "なつ", kanji: "夏", zh: "夏天", chars: ["な", "つ"] },
      { jp: "にく", kanji: "肉", zh: "肉", chars: ["に", "く"] },
      { jp: "かに", kanji: "蟹", zh: "螃蟹", chars: ["か", "に"] }
    ],
    ha: [
      { jp: "はな", kanji: "花", zh: "花朵", chars: ["は", "な"] },
      { jp: "ほし", kanji: "星", zh: "星星", chars: ["ほ", "し"] },
      { jp: "ひと", kanji: "人", zh: "人", chars: ["ひ", "と"] },
      { jp: "はし", kanji: "箸／橋", zh: "筷子／橋", chars: ["は", "し"] },
      { jp: "ふね", kanji: "船", zh: "船", chars: ["ふ", "ね"] }
    ],
    ma: [
      { jp: "うみ", kanji: "海", zh: "大海", chars: ["う", "み"] },
      { jp: "あめ", kanji: "雨", zh: "雨", chars: ["あ", "め"] },
      { jp: "もも", kanji: "桃", zh: "水蜜桃", chars: ["も", "も"] },
      { jp: "まち", kanji: "町", zh: "城鎮", chars: ["ま", "ち"] },
      { jp: "みみ", kanji: "耳", zh: "耳朵", chars: ["み", "み"] }
    ],
    ya: [
      { jp: "やま", kanji: "山", zh: "山", chars: ["や", "ま"] },
      { jp: "ゆき", kanji: "雪", zh: "雪", chars: ["ゆ", "き"] },
      { jp: "へや", kanji: "部屋", zh: "房間", chars: ["へ", "や"] },
      { jp: "ふゆ", kanji: "冬", zh: "冬天", chars: ["ふ", "ゆ"] },
      { jp: "ゆめ", kanji: "夢", zh: "夢／夢想", chars: ["ゆ", "め"] }
    ],
    ra: [
      { jp: "そら", kanji: "空", zh: "天空", chars: ["そ", "ら"] },
      { jp: "さくら", kanji: "桜", zh: "櫻花", chars: ["さ", "く", "ら"] },
      { jp: "よる", kanji: "夜", zh: "夜晚", chars: ["よ", "る"] },
      { jp: "のり", kanji: "海苔", zh: "海苔", chars: ["の", "り"] },
      { jp: "くるま", kanji: "車", zh: "汽車", chars: ["く", "る", "ま"] }
    ],
    wa: [
      { jp: "わたし", kanji: "私", zh: "我", chars: ["わ", "た", "し"] },
      { jp: "ほん", kanji: "本", zh: "書本", chars: ["ほ", "ん"] },
      { jp: "みかん", kanji: "蜜柑", zh: "橘子", chars: ["み", "か", "ん"] },
      { jp: "にほん", kanji: "日本", zh: "日本", chars: ["に", "ほ", "ん"] },
      { jp: "かわ", kanji: "川", zh: "河流", chars: ["か", "わ"] }
    ],
    // Dakuon & Handakuon (平假名濁音・半濁音 5 行)
    ga: [
      { jp: "がっこう", kanji: "学校", zh: "學校", chars: ["が", "っ", "こ", "う"] },
      { jp: "ぎんこう", kanji: "銀行", zh: "銀行", chars: ["ぎ", "ん", "こ", "う"] },
      { jp: "げんき", kanji: "元気", zh: "有精神／健康", chars: ["げ", "ん", "き"] },
      { jp: "ごはん", kanji: "ご飯", zh: "白飯／餐點", chars: ["ご", "は", "ん"] },
      { jp: "めがね", kanji: "眼鏡", zh: "眼鏡", chars: ["め", "が", "ね"] }
    ],
    za: [
      { jp: "ざっし", kanji: "雑誌", zh: "雜誌", chars: ["ざ", "っ", "し"] },
      { jp: "じかん", kanji: "時間", zh: "時間", chars: ["じ", "か", "ん"] },
      { jp: "ちず", kanji: "地図", zh: "地圖", chars: ["ち", "ず"] },
      { jp: "かぜ", kanji: "風", zh: "風／感冒", chars: ["か", "ぜ"] },
      { jp: "かぞく", kanji: "家族", zh: "家人", chars: ["か", "ぞ", "く"] }
    ],
    da: [
      { jp: "だいがく", kanji: "大学", zh: "大學", chars: ["だ", "い", "が", "く"] },
      { jp: "はなぢ", kanji: "鼻血", zh: "流鼻血", note: "連濁詞少數用「ぢ」的例子", chars: ["は", "な", "ぢ"] },
      { jp: "つづく", kanji: "続く", zh: "持續／接續", note: "連濁詞用「づ」的經典例子", chars: ["つ", "づ", "く"] },
      { jp: "でんわ", kanji: "電話", zh: "電話", chars: ["で", "ん", "わ"] },
      { jp: "まど", kanji: "窓", zh: "窗戶", chars: ["ま", "ど"] }
    ],
    ba: [
      { jp: "かばん", kanji: "鞄", zh: "包包／書包", chars: ["か", "ば", "ん"] },
      { jp: "えび", kanji: "海老", zh: "蝦子", chars: ["え", "び"] },
      { jp: "ぶた", kanji: "豚", zh: "豬", chars: ["ぶ", "た"] },
      { jp: "べんとう", kanji: "弁当", zh: "便當", chars: ["べ", "ん", "と", "う"] },
      { jp: "ぼうし", kanji: "帽子", zh: "帽子", chars: ["ぼ", "う", "し"] }
    ],
    pa: [
      { jp: "ぱちぱち", kanji: "", zh: "拍手聲／劈啪聲", note: "日文可愛擬聲詞", chars: ["ぱ", "ち", "ぱ", "ち"] },
      { jp: "ぴかぴか", kanji: "", zh: "閃閃發亮", note: "形容全新或發光", chars: ["ぴ", "か", "ぴ", "か"] },
      { jp: "てんぷら", kanji: "天ぷら", zh: "天婦羅", chars: ["て", "ん", "ぷ", "ら"] },
      { jp: "ぺこぺこ", kanji: "", zh: "肚子餓扁扁", note: "口語「おなかぺこぺこ」", chars: ["ぺ", "こ", "ぺ", "こ"] },
      { jp: "さんぽ", kanji: "散歩", zh: "散步", chars: ["さ", "ん", "ぽ"] }
    ],
    // Youon (平假名拗音 3 關)
    youon1: [
      { jp: "きょう", kanji: "今日", zh: "今天", chars: ["き", "ょ", "う"] },
      { jp: "きゃく", kanji: "客", zh: "客人", chars: ["き", "ゃ", "く"] },
      { jp: "しゃしん", kanji: "写真", zh: "照片", chars: ["し", "ゃ", "し", "ん"] },
      { jp: "しゅくだい", kanji: "宿題", zh: "作業", chars: ["し", "ゅ", "く", "だ", "い"] },
      { jp: "おちゃ", kanji: "お茶", zh: "茶", chars: ["お", "ち", "ゃ"] }
    ],
    youon2: [
      { jp: "ぎゅうにゅう", kanji: "牛乳", zh: "鮮奶", chars: ["ぎ", "ゅ", "う", "に", "ゅ", "う"] },
      { jp: "ひゃく", kanji: "百", zh: "一百", chars: ["ひ", "ゃ", "く"] },
      { jp: "みょうじ", kanji: "名字", zh: "姓氏", chars: ["み", "ょ", "う", "じ"] },
      { jp: "りょこう", kanji: "旅行", zh: "旅行", chars: ["り", "ょ", "こ", "う"] },
      { jp: "りょうり", kanji: "料理", zh: "料理／做菜", chars: ["り", "ょ", "う", "り"] }
    ],
    youon3: [
      { jp: "ぎゅうにく", kanji: "牛肉", zh: "牛肉", chars: ["ぎ", "ゅ", "う", "に", "く"] },
      { jp: "ぎょうざ", kanji: "餃子", zh: "煎餃／水餃", chars: ["ぎ", "ょ", "う", "ざ"] },
      { jp: "じゅうしょ", kanji: "住所", zh: "住址", chars: ["じ", "ゅ", "う", "し", "ょ"] },
      { jp: "びょういん", kanji: "病院", zh: "醫院", chars: ["び", "ょ", "う", "い", "ん"] },
      { jp: "はっぴょう", kanji: "発表", zh: "發表／報告", chars: ["は", "っ", "ぴ", "ょ", "う"] }
    ]
  };

  // Katakana Loanwords by Row (5 practical loanwords per row = 50 words, with origin & usage note)
  var KATA_ROW_WORDS = {
    a: [
      { jp: "アイス", origin: "ice", zh: "冰淇淋／冰飲", note: "咖啡廳點冰飲常說「アイス」", chars: ["ア", "イ", "ス"] },
      { jp: "イヤホン", origin: "earphone", zh: "耳機", note: "入耳式耳機，電器行常見", chars: ["イ", "ヤ", "ホ", "ン"] },
      { jp: "ウール", origin: "wool", zh: "羊毛", note: "逛街看衣服洗標必認材質", chars: ["ウ", "ー", "ル"] },
      { jp: "エアコン", origin: "air-con", zh: "冷氣機", note: "日本飯店遙控器必看", chars: ["エ", "ア", "コ", "ン"] },
      { jp: "オレンジ", origin: "orange", zh: "柳橙／橘色", note: "飲料菜單常見的柳橙汁口味", chars: ["オ", "レ", "ン", "ジ"] }
    ],
    ka: [
      { jp: "カメラ", origin: "camera", zh: "相機", note: "拍照、電器賣場高頻詞", chars: ["カ", "メ", "ラ"] },
      { jp: "キー", origin: "key", zh: "鑰匙／按鍵", note: "「ー」代表長音，念 kii", chars: ["キ", "ー"] },
      { jp: "クッキー", origin: "cookie", zh: "餅乾", note: "伴手禮店常見，含促音「ッ」", chars: ["ク", "ッ", "キ", "ー"] },
      { jp: "ケーキ", origin: "cake", zh: "蛋糕", note: "甜點店必備，念 keeki", chars: ["ケ", "ー", "キ"] },
      { jp: "コーヒー", origin: "coffee", zh: "咖啡", note: "兩處長音「ー」，念 koohii", chars: ["コ", "ー", "ヒ", "ー"] }
    ],
    sa: [
      { jp: "サイズ", origin: "size", zh: "尺寸", note: "買衣服、點飲料大小杯必用", chars: ["サ", "イ", "ズ"] },
      { jp: "シャツ", origin: "shirt", zh: "襯衫", note: "「シャ」是拗音，念 sha", chars: ["シ", "ャ", "ツ"] },
      { jp: "スープ", origin: "soup", zh: "湯品", note: "西式濃湯或拉麵湯頭", chars: ["ス", "ー", "プ"] },
      { jp: "セット", origin: "set", zh: "套餐／組合", note: "日本速食與餐廳點餐超高頻", chars: ["セ", "ッ", "ト"] },
      { jp: "ソース", origin: "sauce", zh: "醬汁", note: "豬排醬、大阪燒醬都叫ソース", chars: ["ソ", "ー", "ス"] }
    ],
    ta: [
      { jp: "タクシー", origin: "taxi", zh: "計程車", note: "車站前常見「タクシー乗り場」", chars: ["タ", "ク", "シ", "ー"] },
      { jp: "チーズ", origin: "cheese", zh: "起司", note: "念 chiizu，注意長音", chars: ["チ", "ー", "ズ"] },
      { jp: "ツアー", origin: "tour", zh: "旅行團／導覽", note: "報名一日遊行程常見", chars: ["ツ", "ア", "ー"] },
      { jp: "テスト", origin: "test", zh: "測驗／測試", note: "考試或機器測試都通用", chars: ["テ", "ス", "ト"] },
      { jp: "トマト", origin: "tomato", zh: "番茄", note: "超市與沙拉吧常見字", chars: ["ト", "マ", "ト"] }
    ],
    na: [
      { jp: "ナイフ", origin: "knife", zh: "餐刀／小刀", note: "西餐廳向店員要刀叉會用到", chars: ["ナ", "イ", "フ"] },
      { jp: "ニット", origin: "knit", zh: "針織衫", note: "秋冬服飾店高頻字", chars: ["ニ", "ッ", "ト"] },
      { jp: "ヌードル", origin: "noodle", zh: "麵條", note: "杯麵包裝常見「カップヌードル」", chars: ["ヌ", "ー", "ド", "ル"] },
      { jp: "ネクタイ", origin: "necktie", zh: "領帶", note: "上班族西裝配件", chars: ["ネ", "ク", "タ", "イ"] },
      { jp: "ノート", origin: "note", zh: "筆記本", note: "文具店必備，念 nooto", chars: ["ノ", "ー", "ト"] }
    ],
    ha: [
      { jp: "ハム", origin: "ham", zh: "火腿", note: "早餐三明治常見配料", chars: ["ハ", "ム"] },
      { jp: "ヒント", origin: "hint", zh: "提示", note: "解謎、測驗中的線索提示", chars: ["ヒ", "ン", "ト"] },
      { jp: "フルーツ", origin: "fruits", zh: "水果", note: "水果三明治、甜點菜單常見", chars: ["フ", "ル", "ー", "ツ"] },
      { jp: "ヘア", origin: "hair", zh: "頭髮／髮型", note: "藥妝店「ヘアケア」就是護髮", chars: ["ヘ", "ア"] },
      { jp: "ホテル", origin: "hotel", zh: "飯店", note: "旅遊住宿必認招牌字", chars: ["ホ", "テ", "ル"] }
    ],
    ma: [
      { jp: "マスク", origin: "mask", zh: "口罩", note: "日本藥妝店常買日用品", chars: ["マ", "ス", "ク"] },
      { jp: "ミルク", origin: "milk", zh: "牛奶", note: "奶茶叫「ミルクティー」", chars: ["ミ", "ル", "ク"] },
      { jp: "ムード", origin: "mood", zh: "氣氛／情調", note: "形容餐廳或約會氣氛", chars: ["ム", "ー", "ド"] },
      { jp: "メモ", origin: "memo", zh: "備忘錄／筆記", note: "隨手記一下叫「メモする」", chars: ["メ", "モ"] },
      { jp: "モーニング", origin: "morning", zh: "早餐套餐", note: "日本喫茶店特有的超值早餐", chars: ["モ", "ー", "ニ", "ン", "グ"] }
    ],
    ya: [
      { jp: "ヤクルト", origin: "Yakult", zh: "養樂多", note: "日本超商冰櫃必喝乳酸飲", chars: ["ヤ", "ク", "ル", "ト"] },
      { jp: "ユニフォーム", origin: "uniform", zh: "制服／球衣", note: "球隊球衣或公司制服", chars: ["ユ", "ニ", "フ", "ォ", "ー", "ム"] },
      { jp: "ユーロ", origin: "euro", zh: "歐元", note: "匯率看板常見貨幣名稱", chars: ["ユ", "ー", "ロ"] },
      { jp: "ヨガ", origin: "yoga", zh: "瑜珈", note: "運動教室、伸展課程常見", chars: ["ヨ", "ガ"] },
      { jp: "ヨーグルト", origin: "yogurt", zh: "優格", note: "日本超商早餐必買人氣品", chars: ["ヨ", "ー", "グ", "ル", "ト"] }
    ],
    ra: [
      { jp: "ラーメン", origin: "ramen", zh: "拉麵", note: "日本國民美食，街頭必見", chars: ["ラ", "ー", "メ", "ン"] },
      { jp: "リスト", origin: "list", zh: "清單", note: "購物清單、待辦清單", chars: ["リ", "ス", "ト"] },
      { jp: "ルール", origin: "rule", zh: "規則", note: "遊戲規則或公共禮儀規範", chars: ["ル", "ー", "ル"] },
      { jp: "レモン", origin: "lemon", zh: "檸檬", note: "檸檬沙瓦、檸檬茶常見", chars: ["レ", "モ", "ン"] },
      { jp: "ロボット", origin: "robot", zh: "機器人", note: "含促音「ッ」，念 robotto", chars: ["ロ", "ボ", "ッ", "ト"] }
    ],
    wa: [
      { jp: "ワイン", origin: "wine", zh: "葡萄酒", note: "紅酒「赤ワイン」、白酒「白ワイン」", chars: ["ワ", "イ", "ン"] },
      { jp: "ワックス", origin: "wax", zh: "髮蠟／蠟", note: "藥妝店美髮造型區常見", chars: ["ワ", "ッ", "ク", "ス"] },
      { jp: "パン", origin: "pão (葡)", zh: "麵包", note: "源自葡萄牙語，「ン」結尾經典字", chars: ["パ", "ン"] },
      { jp: "コンビニ", origin: "convenience store", zh: "便利商店", note: "日本旅遊最常去的縮寫外來語", chars: ["コ", "ン", "ビ", "ニ"] },
      { jp: "サロン", origin: "salon", zh: "沙龍／美髮院", note: "美容院、美甲店常用詞", chars: ["サ", "ロ", "ン"] }
    ],
    // Dakuon & Handakuon (片假名濁音・半濁音 5 行)
    ga: [
      { jp: "ガス", origin: "gas", zh: "瓦斯／氣體", note: "廚房瓦斯爐、氣泡水都看得到", chars: ["ガ", "ス"] },
      { jp: "ギター", origin: "guitar", zh: "吉他", note: "樂器外來語經典字", chars: ["ギ", "タ", "ー"] },
      { jp: "グラス", origin: "glass", zh: "玻璃杯", note: "餐廳點飲料常見「グラス」", chars: ["グ", "ラ", "ス"] },
      { jp: "ゲーム", origin: "game", zh: "遊戲", note: "電玩、桌遊都叫ゲーム", chars: ["ゲ", "ー", "ム"] },
      { jp: "ゴルフ", origin: "golf", zh: "高爾夫球", note: "日本熱門休閒運動", chars: ["ゴ", "ル", "フ"] }
    ],
    za: [
      { jp: "デザート", origin: "dessert", zh: "甜點", note: "餐廳菜單「デザート」區", chars: ["デ", "ザ", "ー", "ト"] },
      { jp: "ジーンズ", origin: "jeans", zh: "牛仔褲", note: "服飾店必認字，含長音「ー」", chars: ["ジ", "ー", "ン", "ズ"] },
      { jp: "ズボン", origin: "jupon (法)", zh: "長褲", note: "源自法語，日常超常用的褲子說法", chars: ["ズ", "ボ", "ン"] },
      { jp: "ゼロ", origin: "zero", zh: "零", note: "無糖飲料常標「カロリーゼロ」", chars: ["ゼ", "ロ"] },
      { jp: "リゾート", origin: "resort", zh: "度假村", note: "沖繩、輕井澤飯店常見詞", chars: ["リ", "ゾ", "ー", "ト"] }
    ],
    da: [
      { jp: "ダンス", origin: "dance", zh: "跳舞", note: "舞蹈、熱舞社常見詞", chars: ["ダ", "ン", "ス"] },
      { jp: "デパート", origin: "department store", zh: "百貨公司", note: "日本商店街與車站旁常見", chars: ["デ", "パ", "ー", "ト"] },
      { jp: "ドア", origin: "door", zh: "門", note: "電車廣播「ドアが閉まります」", chars: ["ド", "ア"] },
      { jp: "ドラマ", origin: "drama", zh: "日劇／連續劇", note: "看電視劇必備詞", chars: ["ド", "ラ", "マ"] },
      { jp: "デザイン", origin: "design", zh: "設計", note: "平面設計、商品設計都用這個字", chars: ["デ", "ザ", "イ", "ン"] }
    ],
    ba: [
      { jp: "バス", origin: "bus", zh: "公車／巴士", note: "旅遊搭車必認「バス停」", chars: ["バ", "ス"] },
      { jp: "ビール", origin: "bier (荷)", zh: "啤酒", note: "居酒屋第一杯常說「生ビール」", chars: ["ビ", "ー", "ル"] },
      { jp: "ブーツ", origin: "boots", zh: "靴子", note: "鞋店秋冬常見字", chars: ["ブ", "ー", "ツ"] },
      { jp: "ベッド", origin: "bed", zh: "床", note: "訂房「ツインベッド」雙床房", chars: ["ベ", "ッ", "ド"] },
      { jp: "ボタン", origin: "botão (葡)", zh: "按鈕／鈕扣", note: "電梯、販賣機按鈕都叫ボタン", chars: ["ボ", "タ", "ン"] }
    ],
    pa: [
      { jp: "パン", origin: "pão (葡)", zh: "麵包", note: "麵包店叫「パン屋」", chars: ["パ", "ン"] },
      { jp: "ピザ", origin: "pizza", zh: "披薩", note: "外送與義式餐廳常見", chars: ["ピ", "ザ"] },
      { jp: "プール", origin: "pool", zh: "游泳池", note: "飯店泳池設施標示", chars: ["プ", "ー", "ル"] },
      { jp: "ペン", origin: "pen", zh: "筆", note: "原子筆「ボールペン」", chars: ["ペ", "ン"] },
      { jp: "ポケット", origin: "pocket", zh: "口袋", note: "含促音「ッ」，念 poketto", chars: ["ポ", "ケ", "ッ", "ト"] }
    ],
    // Youon (片假名拗音 3 關)
    youon1: [
      { jp: "キャンプ", origin: "camp", zh: "露營", note: "日本超夯戶外活動，含「キャ」", chars: ["キ", "ャ", "ン", "プ"] },
      { jp: "シャツ", origin: "shirt", zh: "襯衫", note: "「シャ」合念 1 拍 sha", chars: ["シ", "ャ", "ツ"] },
      { jp: "ショップ", origin: "shop", zh: "商店", note: "咖啡店、伴手禮店常見", chars: ["シ", "ョ", "ッ", "プ"] },
      { jp: "チャンス", origin: "chance", zh: "機會", note: "運動轉播與日常激勵高頻詞", chars: ["チ", "ャ", "ン", "ス"] },
      { jp: "チョコ", origin: "chocolate", zh: "巧克力", note: "「チョコレート」的親切簡稱", chars: ["チ", "ョ", "コ"] }
    ],
    youon2: [
      { jp: "ニュース", origin: "news", zh: "新聞", note: "「ニュ」＋長音「ー」", chars: ["ニ", "ュ", "ー", "ス"] },
      { jp: "メニュー", origin: "menu", zh: "菜單", note: "餐廳點餐必認，「ニュ」在字尾", chars: ["メ", "ニ", "ュ", "ー"] },
      { jp: "ミュージック", origin: "music", zh: "音樂", note: "「ミュ」外來語代表詞", chars: ["ミ", "ュ", "ー", "ジ", "ッ", "ク"] },
      { jp: "リュック", origin: "Rucksack (德)", zh: "後背包", note: "「リュ」＋促音「ッ」", chars: ["リ", "ュ", "ッ", "ク"] },
      { jp: "ヒューズ", origin: "fuse", zh: "保險絲", note: "「ヒュ」外來語代表詞", chars: ["ヒ", "ュ", "ー", "ズ"] }
    ],
    youon3: [
      { jp: "ギャグ", origin: "gag", zh: "笑話／梗", note: "綜藝節目常見，「ギャ」開頭", chars: ["ギ", "ャ", "グ"] },
      { jp: "ジャム", origin: "jam", zh: "果醬", note: "草莓果醬「イチゴジャム」", chars: ["ジ", "ャ", "ム"] },
      { jp: "ジュース", origin: "juice", zh: "果汁", note: "飲料販賣機超高頻字", chars: ["ジ", "ュ", "ー", "ス"] },
      { jp: "デビュー", origin: "début (法)", zh: "出道／首次亮相", note: "「ビュ」＋長音「ー」", chars: ["デ", "ビ", "ュ", "ー"] },
      { jp: "コンピュータ", origin: "computer", zh: "電腦", note: "「ピュ」外來語代表詞", chars: ["コ", "ン", "ピ", "ュ", "ー", "タ"] }
    ]
  };

  // Word Tile Puzzle Bank (Hiragana + Katakana)
  var PUZZLE_WORDS = [
    { jp: "すし", kanji: "寿司", zh: "壽司", script: "hira", chars: ["す", "し"] },
    { jp: "ねこ", kanji: "猫", zh: "貓咪", script: "hira", chars: ["ね", "こ"] },
    { jp: "いぬ", kanji: "犬", zh: "狗狗", script: "hira", chars: ["い", "ぬ"] },
    { jp: "さくら", kanji: "桜", zh: "櫻花", script: "hira", chars: ["さ", "く", "ら"] },
    { jp: "やま", kanji: "山", zh: "高山", script: "hira", chars: ["や", "ま"] },
    { jp: "うみ", kanji: "海", zh: "大海", script: "hira", chars: ["う", "み"] },
    { jp: "そら", kanji: "空", zh: "天空", script: "hira", chars: ["そ", "ら"] },
    { jp: "あめ", kanji: "雨", zh: "下雨", script: "hira", chars: ["あ", "め"] },
    { jp: "ゆき", kanji: "雪", zh: "白雪", script: "hira", chars: ["ゆ", "き"] },
    { jp: "はな", kanji: "花", zh: "花朵", script: "hira", chars: ["は", "な"] },
    { jp: "ほし", kanji: "星", zh: "星星", script: "hira", chars: ["ほ", "し"] },
    { jp: "つき", kanji: "月", zh: "月亮", script: "hira", chars: ["つ", "き"] },
    { jp: "にほん", kanji: "日本", zh: "日本", script: "hira", chars: ["に", "ほ", "ん"] },
    { jp: "みかん", kanji: "蜜柑", zh: "橘子", script: "hira", chars: ["み", "か", "ん"] },
    { jp: "あした", kanji: "明日", zh: "明天", script: "hira", chars: ["あ", "し", "た"] },
    { jp: "とけい", kanji: "時計", zh: "手錶／時鐘", script: "hira", chars: ["と", "け", "い"] },
    { jp: "わたし", kanji: "私", zh: "我", script: "hira", chars: ["わ", "た", "し"] },
    { jp: "かわいい", kanji: "可愛い", zh: "可愛", script: "hira", chars: ["か", "わ", "い", "い"] },
    { jp: "カメラ", kanji: "", zh: "相機", script: "kata", chars: ["カ", "メ", "ラ"] },
    { jp: "トマト", kanji: "", zh: "番茄", script: "kata", chars: ["ト", "マ", "ト"] },
    { jp: "ホテル", kanji: "", zh: "飯店", script: "kata", chars: ["ホ", "テ", "ル"] },
    { jp: "メロン", kanji: "", zh: "哈密瓜", script: "kata", chars: ["メ", "ロ", "ン"] },
    { jp: "レモン", kanji: "", zh: "檸檬", script: "kata", chars: ["レ", "モ", "ン"] },
    { jp: "ミルク", kanji: "", zh: "牛奶", script: "kata", chars: ["ミ", "ル", "ク"] },
    { jp: "テスト", kanji: "", zh: "測驗", script: "kata", chars: ["テ", "ス", "ト"] },
    { jp: "クラス", kanji: "", zh: "班級", script: "kata", chars: ["ク", "ラ", "ス"] },
    { jp: "アイス", kanji: "", zh: "冰淇淋", script: "kata", chars: ["ア", "イ", "ス"] },
    { jp: "ナイフ", kanji: "", zh: "餐刀", script: "kata", chars: ["ナ", "イ", "フ"] }
  ];

  // Flatten Dakuon & Youon lists and build quick lookup map (all 104 kana)
  var DAKUON_FLAT = [];
  for (var di = 0; di < DAKUON.length; di++) {
    for (var dj = 0; dj < DAKUON[di].items.length; dj++) {
      DAKUON_FLAT.push(DAKUON[di].items[dj]);
    }
  }
  var YOUON_FLAT = [];
  for (var yi = 0; yi < YOUON.length; yi++) {
    for (var yj = 0; yj < YOUON[yi].items.length; yj++) {
      YOUON_FLAT.push(YOUON[yi].items[yj]);
    }
  }
  var ALL_KANA = SEION.concat(DAKUON_FLAT, YOUON_FLAT);
  var ALL_ROWS = ROWS.concat(EXTRA_ROWS);

  var BY_ID = {};
  for (var i = 0; i < ALL_KANA.length; i++) {
    BY_ID[ALL_KANA[i].id] = ALL_KANA[i];
  }

  function getRowItems(rowId) {
    return ALL_KANA.filter(function (item) {
      return item.row === rowId;
    });
  }

  global.KANA_DATA = {
    ROWS: ROWS,
    EXTRA_ROWS: EXTRA_ROWS,
    ALL_ROWS: ALL_ROWS,
    SEION: SEION,
    DAKUON: DAKUON,
    DAKUON_FLAT: DAKUON_FLAT,
    YOUON: YOUON,
    YOUON_FLAT: YOUON_FLAT,
    ALL_KANA: ALL_KANA,
    TWIN_GROUPS: TWIN_GROUPS,
    ROW_WORDS: ROW_WORDS,
    KATA_ROW_WORDS: KATA_ROW_WORDS,
    PUZZLE_WORDS: PUZZLE_WORDS,
    BY_ID: BY_ID,
    getRowItems: getRowItems
  };
})(window);
