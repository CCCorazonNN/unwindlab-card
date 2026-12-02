/* ==========================================================================
   UnwindLab — 3D Interactive Greeting Card
   Shared logic for index.html and create.html.
   100% original code written for this project.
   No external dependencies. No network calls.
   ========================================================================== */
'use strict';

/* ------------------------------------------------------------------ themes */
/* name: brand name (stays English everywhere). tag/title/sub: per language. */
const UL_THEMES = {
  snow: {
    name: 'Silent Snow & Gold',
    tag: {
      en: 'Christmas · deep pine & champagne foil',
      zh: '圣诞 · 深松绿与香槟金箔',
      ja: 'クリスマス · 深い松の緑とシャンパンゴールド',
      ko: '크리스마스 · 깊은 소나무 초록과 샴페인 골드',
      es: 'Navidad · pino profundo y lámina champán',
      fr: 'Noël · pin profond et dorure champagne',
    },
    title: {
      en: 'Merry Christmas', zh: '圣诞快乐', ja: 'メリークリスマス',
      ko: '메리 크리스마스', es: 'Feliz Navidad', fr: 'Joyeux Noël',
    },
    sub: {
      en: 'A quiet little miracle, wrapped in gold',
      zh: '一份安静的小奇迹，裹着金色',
      ja: '金色に包まれた、静かな小さな奇跡',
      ko: '금빛으로 감싼 고요한 작은 기적',
      es: 'Un pequeño milagro tranquilo, envuelto en oro',
      fr: 'Un petit miracle tranquille, enveloppé d\u2019or',
    },
    emblem: 'snowflake',
    particle: 'snow',
  },
  meadow: {
    name: 'Winter Meadow',
    tag: {
      en: 'New Year · misty blush & botanical gold',
      zh: '新年 · 雾粉与植物金线',
      ja: '新年 · 霧のようなブラッシュピンクと植物の金',
      ko: '새해 · 안개 낀 블러시 핑크와 식물 골드',
      es: 'Año Nuevo · rubor brumoso y oro botánico',
      fr: 'Nouvel An · rose brumeux et or botanique',
    },
    title: {
      en: 'Warmest Wishes', zh: '最暖的祝福', ja: '心からの願いを込めて',
      ko: '가장 따뜻한 마음을 담아', es: 'Mis mejores deseos', fr: 'Meilleurs vœux',
    },
    sub: {
      en: 'For the year ahead, and all its small joys',
      zh: '致新的一年，和它所有的小确幸',
      ja: 'これからの一年と、その小さな喜びに',
      ko: '다가올 한 해와 그 안의 작은 기쁨들을 위해',
      es: 'Para el año que viene y todas sus pequeñas alegrías',
      fr: 'Pour l\u2019année à venir et toutes ses petites joies',
    },
    emblem: 'sprig',
    particle: 'dust',
  },
  starlight: {
    name: 'Velvet Starlight',
    tag: {
      en: 'Valentine · velvet night & golden stars',
      zh: '情人节 · 丝绒夜与金色星光',
      ja: 'バレンタイン · ベルベットの夜と金色の星',
      ko: '발렌타인 · 벨벳 밤과 황금 별',
      es: 'San Valentín · noche de terciopelo y estrellas doradas',
      fr: 'Saint-Valentin · nuit de velours et étoiles dorées',
    },
    title: {
      en: 'Written in the Stars', zh: '写在星空里', ja: '星に書かれた想い',
      ko: '별에 새긴 마음', es: 'Escrito en las estrellas', fr: 'Écrit dans les étoiles',
    },
    sub: {
      en: 'Some feelings are too big for daylight',
      zh: '有些心意，大到白天装不下',
      ja: '昼間には大きすぎる気持ちもある',
      ko: '어떤 마음은 낮에는 너무 커서 담을 수 없어요',
      es: 'Algunos sentimientos son demasiado grandes para la luz del día',
      fr: 'Certains sentiments sont trop grands pour la lumière du jour',
    },
    emblem: 'star',
    particle: 'stars',
  },
};

/* Official UnwindLab demo card (shown when index.html has no #c= link).
   Kept as the English original; UL_DEMO_CARDS holds every language. */
const UL_DEFAULT_CARD = {
  t: 'snow',
  to: 'You',
  msg: 'May this season wrap you in quiet light —\nslow mornings, warm tea, small moments\nthat feel like magic. Merry Christmas,\nand thank you for being here.',
  secret: 'P.S. Look under the Christmas tree. ✨',
  from: 'UnwindLab',
  date: '2026-12-25',
  unlock: '',
  snow: true,
  music: true,
};

/* ------------------------------------------------------------------- i18n */
const UL_LANGS = ['en', 'zh', 'ja', 'ko', 'es', 'fr'];
const UL_LANG_LABELS = { en: 'EN', zh: '中文', ja: '日本語', ko: '한국어', es: 'ES', fr: 'FR' };
const UL_LANG_NAMES = {
  en: 'English', zh: '简体中文', ja: '日本語', ko: '한국어', es: 'Español', fr: 'Français',
};
const UL_LOCALES = {
  en: 'en-US', zh: 'zh-CN', ja: 'ja-JP', ko: 'ko-KR', es: 'es-ES', fr: 'fr-FR',
};

/* Demo card content, one natural version per language. */
const UL_DEMO_CARDS = {
  en: {
    t: 'snow', to: 'You',
    msg: 'May this season wrap you in quiet light —\nslow mornings, warm tea, small moments\nthat feel like magic. Merry Christmas,\nand thank you for being here.',
    secret: 'P.S. Look under the Christmas tree. ✨',
    from: 'UnwindLab', date: '2026-12-25', unlock: '', snow: true, music: true,
  },
  zh: {
    t: 'snow', to: '你',
    msg: '愿这个季节用安静的光拥抱你——\n慢悠悠的清晨、暖暖的茶，\n和那些像魔法一样的小瞬间。\n圣诞快乐，谢谢你来到这里。',
    secret: '悄悄话：去圣诞树下看看吧 ✨',
    from: 'UnwindLab', date: '2026-12-25', unlock: '', snow: true, music: true,
  },
  ja: {
    t: 'snow', to: 'あなたへ',
    msg: 'この季節が、静かな光であなたを包みますように——\nゆったりとした朝、あたたかいお茶、\n魔法のような小さな瞬間。\nメリークリスマス、ここにいてくれてありがとう。',
    secret: 'P.S. ツリーの下を見てみてね ✨',
    from: 'UnwindLab', date: '2026-12-25', unlock: '', snow: true, music: true,
  },
  ko: {
    t: 'snow', to: '당신에게',
    msg: '이 계절이 고요한 빛으로 당신을 감싸길 —\n느긋한 아침, 따뜻한 차,\n마법 같은 작은 순간들.\n메리 크리스마스, 함께해 줘서 고마워요.',
    secret: 'P.S. 트리 아래를 봐 보세요 ✨',
    from: 'UnwindLab', date: '2026-12-25', unlock: '', snow: true, music: true,
  },
  es: {
    t: 'snow', to: 'Para ti',
    msg: 'Que esta temporada te envuelva en una luz tranquila —\nmañanas lentas, té caliente, pequeños momentos\nque se sienten mágicos. Feliz Navidad,\ny gracias por estar aquí.',
    secret: 'P.D. Mira debajo del árbol de Navidad. ✨',
    from: 'UnwindLab', date: '2026-12-25', unlock: '', snow: true, music: true,
  },
  fr: {
    t: 'snow', to: 'Pour toi',
    msg: 'Que cette saison t\u2019enveloppe d\u2019une lumière douce —\nmatins tranquilles, thé chaud, petits instants\nqui ont un goût de magie. Joyeux Noël,\net merci d\u2019être là.',
    secret: 'P.S. Regarde sous le sapin de Noël. ✨',
    from: 'UnwindLab', date: '2026-12-25', unlock: '', snow: true, music: true,
  },
};

/* All UI copy, hand-written per language (no machine translation).
   Keys are shared by index.html and create.html. */
const UL_I18N = {
  en: {
    brandSub: 'slow living · quiet joy',
    pageTitleCard: 'A card for you · UnwindLab',
    pageTitleCreate: 'Create your card · UnwindLab',
    langMenuLabel: 'Language',
    previewBar: 'Preview mode — the countdown is skipped for you',
    envHintOpen: 'Tap the wax seal to open',
    envHintLocked: 'Sealed until the day arrives',
    skipCountdown: 'Preview — skip the countdown →',
    cardHintClosed: 'Tap the card to open it',
    cardHintOpen: 'Drag across the card to catch the light',
    cardHintSecret: ' · a secret waits below',
    flipOpen: 'Open the card',
    flipClose: 'Close the card',
    gyroBtn: 'Enable motion tilt',
    shopBtn: 'Create your own card ✨',
    muteLabel: 'Mute or unmute the music',
    toLabel: 'To',
    fromLabel: 'From',
    secretLabel: 'A little secret',
    tapToOpen: 'Tap to open',
    forName: 'For {name}',
    scratchText: '✦  SCRATCH TO REVEAL  ✦',
    createTitle: 'Create your card',
    createSub: 'A tiny wax-sealed miracle, made by you — no account, no app.',
    stepTheme: '1 · Pick a theme',
    stepThemeSub: 'Three finishes, one quiet mood each.',
    stepWrite: '2 · Write it',
    stepWriteSub: 'English, 中文, 日本語 — anything you like, it will render beautifully.',
    fTo: 'To',
    fFrom: 'From',
    fMsg: 'Message',
    fSecret: 'Hidden scratch note',
    fUnlock: 'Unlock date',
    optional: 'optional',
    phTo: 'Rosie',
    phFrom: 'Nora',
    phMsg: 'Merry Christmas! May your days be merry and bright, and your heart stay light all winter long.',
    phSecret: 'P.S. Look under the Christmas tree. ✨',
    secretHint: 'Hidden under a gold scratch coating on the inside page. Leave empty for no secret.',
    unlockHint: 'Pick a date (e.g. Dec 25) and the wax seal stays locked with a gentle countdown until then. Leave empty and the card opens right away.',
    presetsLabel: 'Need a little inspiration? Tap a preset:',
    swSnow: 'Snowfall & sparkles',
    swSnowDesc: 'Soft drifting particles behind the card.',
    swMusic: 'Music-box melody',
    swMusicDesc: 'A gentle music-box tune fades in as the seal breaks.',
    genBtn: 'Generate My Card Link ✨',
    genBusy: 'Making your link…',
    cardDateLine: 'Card date: {date} (today) · The link below is yours to send — no account needed to open it.',
    resultTitle: 'Your card is ready 💌',
    sumFor: 'for {to}',
    sumUnlock: 'unlocks {date}',
    sumOpenNow: 'opens right away',
    sumSecret: 'with a hidden scratch note',
    copyBtn: 'Copy Link',
    previewBtn: 'Preview Card ↗',
    shopLink: 'Visit the shop ↗',
    copiedOk: 'Copied ✓ — send it to someone you love.',
    copiedFail: 'Copy didn\u2019t work — long-press the link to copy it manually.',
    qrPre: 'Scan to open the card on your phone — or ',
    qrLink: 'download the QR code (.png)',
    qrPost: ' to print or share.',
    qrUnavailable: 'QR unavailable — copy the link instead.',
    previewNote: 'Live preview — tap the cover to peek inside',
    buyerNote: 'After your buyer pays on Gumroad, share this page\u2019s link with them — they make their own card and send it on. No code changes needed.',
    gateText: 'This card maker is for UnwindLab customers.<br>Enter the passcode from your order confirmation.',
    gateErr: 'That passcode doesn\u2019t match — please try again.',
    gateBtn: 'Unlock the maker',
  },
  zh: {
    brandSub: '慢生活 · 静谧的喜悦',
    pageTitleCard: '一张给你的卡片 · UnwindLab',
    pageTitleCreate: '制作你的卡片 · UnwindLab',
    langMenuLabel: '语言',
    previewBar: '预览模式——倒计时已为你跳过',
    envHintOpen: '轻点火漆印章，拆开信封',
    envHintLocked: '封存至那一天到来',
    skipCountdown: '预览——跳过倒计时 →',
    cardHintClosed: '轻点卡片，翻开它',
    cardHintOpen: '划过卡片，捕捉那一抹光',
    cardHintSecret: ' · 下面藏着一个小秘密',
    flipOpen: '翻开卡片',
    flipClose: '合上卡片',
    gyroBtn: '开启随动倾斜',
    shopBtn: '做一张属于你的卡片 ✨',
    muteLabel: '静音 / 取消静音',
    toLabel: '致',
    fromLabel: '来自',
    secretLabel: '一个小秘密',
    tapToOpen: '轻点翻开',
    forName: '给 {name}',
    scratchText: '✦  刮开有惊喜  ✦',
    createTitle: '制作你的卡片',
    createSub: '一封小小的火漆奇迹，由你亲手做成——不用注册，不用下载。',
    stepTheme: '1 · 选一个主题',
    stepThemeSub: '三种质感，各有一种安静的心情。',
    stepWrite: '2 · 写下祝福',
    stepWriteSub: '英文、中文、日文——写什么都行，都会美美地呈现。',
    fTo: '收件人',
    fFrom: '署名',
    fMsg: '祝福语',
    fSecret: '隐藏悄悄话',
    fUnlock: '解锁日期',
    optional: '可选',
    phTo: '小美',
    phFrom: '阿诺',
    phMsg: '圣诞快乐！愿你的日子欢欢喜喜，整个冬天心里都亮堂堂的。',
    phSecret: '悄悄话：去圣诞树下看看吧 ✨',
    secretHint: '藏在内页的金色刮刮涂层下。留空则没有隐藏悄悄话。',
    unlockHint: '选一个日期（比如 12 月 25 日），火漆会一直锁着并温柔倒计时，直到那天。留空则卡片随时可以打开。',
    presetsLabel: '没灵感？点一个精选模板：',
    swSnow: '飘雪与微光',
    swSnowDesc: '卡片背后轻轻飘落的粒子。',
    swMusic: '八音盒旋律',
    swMusicDesc: '火漆破开时，轻柔的八音盒旋律缓缓响起。',
    genBtn: '生成我的卡片链接 ✨',
    genBusy: '正在生成链接…',
    cardDateLine: '卡片日期：{date}（今天）· 下面的链接就是你的，收卡人打开不需要注册。',
    resultTitle: '你的卡片做好了 💌',
    sumFor: '给 {to}',
    sumUnlock: '{date} 解锁',
    sumOpenNow: '随时可打开',
    sumSecret: '含隐藏悄悄话',
    copyBtn: '复制链接',
    previewBtn: '预览卡片 ↗',
    shopLink: '去店铺看看 ↗',
    copiedOk: '已复制 ✓——发给你爱的人吧。',
    copiedFail: '复制失败——请长按链接手动复制。',
    qrPre: '扫码用手机打开卡片——或',
    qrLink: '下载二维码（.png）',
    qrPost: '打印或分享。',
    qrUnavailable: '二维码暂不可用——请直接复制链接。',
    previewNote: '实时预览——点封面可以偷看里面',
    buyerNote: '买家在 Gumroad 付款后，把这个页面的链接发给他们——他们自己做卡、自己送出。不用改任何代码。',
    gateText: '这个制卡工具仅供 UnwindLab 的顾客使用。<br>请输入订单确认信里的口令。',
    gateErr: '口令不对——请再试一次。',
    gateBtn: '解锁制卡工具',
  },
  ja: {
    brandSub: 'スローライフ · 静かな喜び',
    pageTitleCard: 'あなたへのカード · UnwindLab',
    pageTitleCreate: 'カードを作る · UnwindLab',
    langMenuLabel: '言語',
    previewBar: 'プレビューモード——カウントダウンはスキップされています',
    envHintOpen: '封蝋をタップして開封',
    envHintLocked: 'その日まで封印されています',
    skipCountdown: 'プレビュー——カウントダウンをスキップ →',
    cardHintClosed: 'カードをタップして開く',
    cardHintOpen: 'カードをなぞって光を集めて',
    cardHintSecret: ' · 下には秘密が隠れているよ',
    flipOpen: 'カードを開く',
    flipClose: 'カードを閉じる',
    gyroBtn: 'モーション傾斜をオンにする',
    shopBtn: '自分だけのカードを作る ✨',
    muteLabel: '音楽をミュート／ミュート解除',
    toLabel: 'To',
    fromLabel: 'From',
    secretLabel: 'ちょっとした秘密',
    tapToOpen: 'タップして開く',
    forName: '{name} へ',
    scratchText: '✦  こすってみて  ✦',
    createTitle: 'カードを作る',
    createSub: '封蝋の小さな奇跡を、あなた自身の手で——登録もアプリもいりません。',
    stepTheme: '1 · テーマを選ぶ',
    stepThemeSub: '3つの仕上がり、それぞれに静かな気分を。',
    stepWrite: '2 · メッセージを書く',
    stepWriteSub: '英語でも、中国語でも、日本語でも——何を書いても美しく表示されます。',
    fTo: '宛名',
    fFrom: '差出人',
    fMsg: 'メッセージ',
    fSecret: '隠れた一言',
    fUnlock: '開封日',
    optional: '任意',
    phTo: 'はな',
    phFrom: 'ゆき',
    phMsg: 'メリークリスマス！あなたの毎日が明るく輝き、冬の間ずっと心が温かくありますように。',
    phSecret: 'P.S. ツリーの下を見てみてね ✨',
    secretHint: '内ページの金色スクラッチの下に隠れます。空欄にすると秘密はありません。',
    unlockHint: '日付を選ぶと（例：12月25日）、その日まで封蝋はロックされ、優しいカウントダウンが表示されます。空欄ならすぐに開けます。',
    presetsLabel: '迷ったら、テンプレートをどうぞ：',
    swSnow: '雪と輝き',
    swSnowDesc: 'カードの後ろでそっと舞う粒子。',
    swMusic: 'オルゴールのメロディ',
    swMusicDesc: '封蝋が割れると、優しいオルゴールの音色がそっと流れます。',
    genBtn: 'カードリンクを生成 ✨',
    genBusy: 'リンクを作成中…',
    cardDateLine: 'カードの日付：{date}（今日）· 下のリンクはあなたのものです——開くのに登録はいりません。',
    resultTitle: 'カードができました 💌',
    sumFor: '{to} へ',
    sumUnlock: '{date}に開封',
    sumOpenNow: 'すぐに開けます',
    sumSecret: '隠れた一言付き',
    copyBtn: 'リンクをコピー',
    previewBtn: 'カードをプレビュー ↗',
    shopLink: 'ショップを見る ↗',
    copiedOk: 'コピーしました ✓——大切な人に送ってね。',
    copiedFail: 'コピーできませんでした——リンクを長押しして手動でコピーしてください。',
    qrPre: 'スマホでスキャンしてカードを開く——または',
    qrLink: 'QR コード（.png）をダウンロード',
    qrPost: 'して印刷・共有できます。',
    qrUnavailable: 'QR は利用できません——リンクをコピーしてください。',
    previewNote: 'ライブプレビュー——表紙をタップして中をのぞく',
    buyerNote: '購入者が Gumroad で支払ったら、このページのリンクを共有してください——自分でカードを作って送ります。コードの変更は不要です。',
    gateText: 'このカードメーカーは UnwindLab のお客様専用です。<br>注文確認メールに記載のパスコードを入力してください。',
    gateErr: 'パスコードが違います——もう一度お試しください。',
    gateBtn: 'メーカーを解除',
  },
  ko: {
    brandSub: '슬로우 라이프 · 고요한 기쁨',
    pageTitleCard: '당신을 위한 카드 · UnwindLab',
    pageTitleCreate: '내 카드 만들기 · UnwindLab',
    langMenuLabel: '언어',
    previewBar: '미리보기 모드 — 카운트다운이 건너뛰어졌어요',
    envHintOpen: '왁스 씰을 눌러 열어 보세요',
    envHintLocked: '그날이 올 때까지 봉인되어 있어요',
    skipCountdown: '미리보기 — 카운트다운 건너뛰기 →',
    cardHintClosed: '카드를 눌러 열어 보세요',
    cardHintOpen: '카드를 스쳐 빛을 모아 보세요',
    cardHintSecret: ' · 아래에 비밀이 숨어 있어요',
    flipOpen: '카드 열기',
    flipClose: '카드 닫기',
    gyroBtn: '모션 기울기 켜기',
    shopBtn: '나만의 카드 만들기 ✨',
    muteLabel: '음악 음소거 / 음소거 해제',
    toLabel: 'To',
    fromLabel: 'From',
    secretLabel: '작은 비밀',
    tapToOpen: '눌러서 열기',
    forName: '{name}에게',
    scratchText: '✦  긁어서 열어 보세요  ✦',
    createTitle: '내 카드 만들기',
    createSub: '왁스 씰이 찍힌 작은 기적, 직접 만들어 보세요 — 가입도, 앱도 필요 없어요.',
    stepTheme: '1 · 테마 고르기',
    stepThemeSub: '세 가지 분위기, 각각의 고요한 무드.',
    stepWrite: '2 · 메시지 쓰기',
    stepWriteSub: '영어, 중국어, 일본어 — 어떤 언어로 써도 아름답게 보여요.',
    fTo: '받는 사람',
    fFrom: '보내는 사람',
    fMsg: '메시지',
    fSecret: '숨겨진 쪽지',
    fUnlock: '열리는 날짜',
    optional: '선택',
    phTo: '지민',
    phFrom: '민준',
    phMsg: '메리 크리스마스! 당신의 하루하루가 밝고 빛나며, 올겨울 내내 마음이 따뜻하길 바라요.',
    phSecret: 'P.S. 트리 아래를 봐 보세요 ✨',
    secretHint: '안쪽 페이지의 금색 스크래치 코팅 아래에 숨겨져요. 비워 두면 비밀이 없어요.',
    unlockHint: '날짜를 고르면(예: 12월 25일) 그날까지 왁스 씰이 잠긴 채로 부드럽게 카운트다운돼요. 비워 두면 바로 열 수 있어요.',
    presetsLabel: '영감이 필요하세요? 템플릿을 눌러 보세요:',
    swSnow: '눈송이와 반짝임',
    swSnowDesc: '카드 뒤에서 부드럽게 흩날리는 입자.',
    swMusic: '오르골 멜로디',
    swMusicDesc: '씰이 열릴 때 부드러운 오르골 선율이 서서히 흘러나와요.',
    genBtn: '내 카드 링크 만들기 ✨',
    genBusy: '링크 만드는 중…',
    cardDateLine: '카드 날짜: {date}(오늘) · 아래 링크는 당신의 것이에요 — 여는 데 가입이 필요 없어요.',
    resultTitle: '카드가 준비됐어요 💌',
    sumFor: '{to}에게',
    sumUnlock: '{date}에 열려요',
    sumOpenNow: '바로 열 수 있어요',
    sumSecret: '숨겨진 쪽지 포함',
    copyBtn: '링크 복사',
    previewBtn: '카드 미리보기 ↗',
    shopLink: '상점 방문하기 ↗',
    copiedOk: '복사했어요 ✓ — 사랑하는 사람에게 보내세요.',
    copiedFail: '복사가 안 됐어요 — 링크를 길게 눌러 직접 복사해 주세요.',
    qrPre: '스캔해서 휴대폰으로 카드를 열어 보세요 — 또는 ',
    qrLink: 'QR 코드(.png) 다운로드',
    qrPost: '해 인쇄하거나 공유하세요.',
    qrUnavailable: 'QR을 사용할 수 없어요 — 링크를 복사해 주세요.',
    previewNote: '실시간 미리보기 — 표지를 눌러 안을 살짝 봐 보세요',
    buyerNote: '구매자가 Gumroad에서 결제한 뒤 이 페이지 링크를 공유해 주세요 — 구매자가 직접 카드를 만들어 보내요. 코드 변경은 필요 없어요.',
    gateText: '이 카드 메이커는 UnwindLab 고객 전용이에요.<br>주문 확인 메일에 있는 비밀번호를 입력해 주세요.',
    gateErr: '비밀번호가 맞지 않아요 — 다시 시도해 주세요.',
    gateBtn: '메이커 열기',
  },
  es: {
    brandSub: 'vida lenta · alegría serena',
    pageTitleCard: 'Una tarjeta para ti · UnwindLab',
    pageTitleCreate: 'Crea tu tarjeta · UnwindLab',
    langMenuLabel: 'Idioma',
    previewBar: 'Modo vista previa: la cuenta atrás está omitida para ti',
    envHintOpen: 'Toca el sello de cera para abrir',
    envHintLocked: 'Sellado hasta que llegue el día',
    skipCountdown: 'Vista previa: omitir la cuenta atrás →',
    cardHintClosed: 'Toca la tarjeta para abrirla',
    cardHintOpen: 'Desliza por la tarjeta para atrapar la luz',
    cardHintSecret: ' · hay un secreto esperándote abajo',
    flipOpen: 'Abrir la tarjeta',
    flipClose: 'Cerrar la tarjeta',
    gyroBtn: 'Activar la inclinación por movimiento',
    shopBtn: 'Crea tu propia tarjeta ✨',
    muteLabel: 'Silenciar o activar la música',
    toLabel: 'Para',
    fromLabel: 'De',
    secretLabel: 'Un pequeño secreto',
    tapToOpen: 'Toca para abrir',
    forName: 'Para {name}',
    scratchText: '✦  RASCA PARA REVELAR  ✦',
    createTitle: 'Crea tu tarjeta',
    createSub: 'Un pequeño milagro con sello de cera, hecho por ti: sin cuenta, sin app.',
    stepTheme: '1 · Elige un tema',
    stepThemeSub: 'Tres acabados, un ambiente tranquilo cada uno.',
    stepWrite: '2 · Escríbelo',
    stepWriteSub: 'Inglés, chino, japonés: lo que quieras, se verá precioso.',
    fTo: 'Para',
    fFrom: 'De',
    fMsg: 'Mensaje',
    fSecret: 'Nota secreta para rascar',
    fUnlock: 'Fecha de apertura',
    optional: 'opcional',
    phTo: 'Lucía',
    phFrom: 'Mateo',
    phMsg: '¡Feliz Navidad! Que tus días sean alegres y brillantes, y que tu corazón se mantenga ligero todo el invierno.',
    phSecret: 'P.D. Mira debajo del árbol de Navidad. ✨',
    secretHint: 'Se esconde bajo la capa dorada para rascar en la página interior. Déjalo vacío si no quieres secreto.',
    unlockHint: 'Elige una fecha (p. ej., 25 de dic.) y el sello de cera permanecerá bloqueado con una suave cuenta atrás hasta entonces. Déjalo vacío y la tarjeta se abrirá de inmediato.',
    presetsLabel: '¿Necesitas inspiración? Toca una plantilla:',
    swSnow: 'Nieve y destellos',
    swSnowDesc: 'Partículas suaves flotando detrás de la tarjeta.',
    swMusic: 'Melodía de caja de música',
    swMusicDesc: 'Una suave melodía de caja de música entra al romperse el sello.',
    genBtn: 'Generar el enlace de mi tarjeta ✨',
    genBusy: 'Creando tu enlace…',
    cardDateLine: 'Fecha de la tarjeta: {date} (hoy) · El enlace de abajo es tuyo: no hace falta cuenta para abrirlo.',
    resultTitle: 'Tu tarjeta está lista 💌',
    sumFor: 'para {to}',
    sumUnlock: 'se abre el {date}',
    sumOpenNow: 'se abre de inmediato',
    sumSecret: 'con una nota secreta para rascar',
    copyBtn: 'Copiar enlace',
    previewBtn: 'Vista previa ↗',
    shopLink: 'Visitar la tienda ↗',
    copiedOk: 'Copiado ✓: envíaselo a alguien que quieras.',
    copiedFail: 'No se pudo copiar: mantén pulsado el enlace para copiarlo manualmente.',
    qrPre: 'Escanea para abrir la tarjeta en tu teléfono, o ',
    qrLink: 'descarga el código QR (.png)',
    qrPost: ' para imprimirlo o compartirlo.',
    qrUnavailable: 'QR no disponible: copia el enlace.',
    previewNote: 'Vista previa en vivo: toca la portada para echar un vistazo dentro',
    buyerNote: 'Después de que tu comprador pague en Gumroad, comparte el enlace de esta página: creará su propia tarjeta y la enviará. Sin cambios de código.',
    gateText: 'Este creador de tarjetas es para clientes de UnwindLab.<br>Escribe la contraseña de tu confirmación de pedido.',
    gateErr: 'Esa contraseña no coincide; inténtalo de nuevo.',
    gateBtn: 'Desbloquear el creador',
  },
  fr: {
    brandSub: 'vivre lentement · joie tranquille',
    pageTitleCard: 'Une carte pour toi · UnwindLab',
    pageTitleCreate: 'Crée ta carte · UnwindLab',
    langMenuLabel: 'Langue',
    previewBar: 'Mode aperçu — le compte à rebours est ignoré pour toi',
    envHintOpen: 'Touche le sceau de cire pour ouvrir',
    envHintLocked: 'Scellé jusqu\u2019au jour J',
    skipCountdown: 'Aperçu — ignorer le compte à rebours →',
    cardHintClosed: 'Touche la carte pour l\u2019ouvrir',
    cardHintOpen: 'Glisse sur la carte pour attraper la lumière',
    cardHintSecret: ' · un secret t\u2019attend en dessous',
    flipOpen: 'Ouvrir la carte',
    flipClose: 'Fermer la carte',
    gyroBtn: 'Activer l\u2019inclinaison par mouvement',
    shopBtn: 'Crée ta propre carte ✨',
    muteLabel: 'Couper ou rétablir la musique',
    toLabel: 'Pour',
    fromLabel: 'De',
    secretLabel: 'Un petit secret',
    tapToOpen: 'Touche pour ouvrir',
    forName: 'Pour {name}',
    scratchText: '✦  GRATTE POUR RÉVÉLER  ✦',
    createTitle: 'Crée ta carte',
    createSub: 'Un petit miracle scellé à la cire, fait par toi — sans compte, sans application.',
    stepTheme: '1 · Choisis un thème',
    stepThemeSub: 'Trois finitions, une humeur tranquille chacune.',
    stepWrite: '2 · Écris ton message',
    stepWriteSub: 'Anglais, chinois, japonais — ce que tu veux, tout s\u2019affiche joliment.',
    fTo: 'Pour',
    fFrom: 'De',
    fMsg: 'Message',
    fSecret: 'Petit mot caché à gratter',
    fUnlock: 'Date d\u2019ouverture',
    optional: 'facultatif',
    phTo: 'Chloé',
    phFrom: 'Léo',
    phMsg: 'Joyeux Noël ! Que tes journées soient joyeuses et lumineuses, et ton cœur léger tout l\u2019hiver.',
    phSecret: 'P.S. Regarde sous le sapin de Noël. ✨',
    secretHint: 'Caché sous la couche dorée à gratter de la page intérieure. Laisse vide pour ne pas en mettre.',
    unlockHint: 'Choisis une date (p. ex. le 25 décembre) et le sceau restera verrouillé avec un doux compte à rebours jusqu\u2019à ce jour. Laisse vide et la carte s\u2019ouvrira tout de suite.',
    presetsLabel: 'Besoin d\u2019inspiration ? Touche un modèle :',
    swSnow: 'Neige et étincelles',
    swSnowDesc: 'De douces particules flottant derrière la carte.',
    swMusic: 'Mélodie de boîte à musique',
    swMusicDesc: 'Une douce mélodie de boîte à musique s\u2019élève quand le sceau se brise.',
    genBtn: 'Générer le lien de ma carte ✨',
    genBusy: 'Création de ton lien…',
    cardDateLine: 'Date de la carte : {date} (aujourd\u2019hui) · Le lien ci-dessous est à toi : aucun compte n\u2019est nécessaire pour l\u2019ouvrir.',
    resultTitle: 'Ta carte est prête 💌',
    sumFor: 'pour {to}',
    sumUnlock: 's\u2019ouvre le {date}',
    sumOpenNow: 's\u2019ouvre tout de suite',
    sumSecret: 'avec un petit mot caché à gratter',
    copyBtn: 'Copier le lien',
    previewBtn: 'Aperçu de la carte ↗',
    shopLink: 'Visiter la boutique ↗',
    copiedOk: 'Copié ✓ — envoie-le à quelqu\u2019un que tu aimes.',
    copiedFail: 'La copie a échoué — appuie longuement sur le lien pour le copier manuellement.',
    qrPre: 'Scanne pour ouvrir la carte sur ton téléphone — ou ',
    qrLink: 'télécharge le QR code (.png)',
    qrPost: ' pour l\u2019imprimer ou le partager.',
    qrUnavailable: 'QR indisponible — copie le lien.',
    previewNote: 'Aperçu en direct — touche la couverture pour jeter un œil à l\u2019intérieur',
    buyerNote: 'Une fois que l\u2019acheteur a payé sur Gumroad, partage le lien de cette page : il créera sa propre carte et l\u2019enverra. Aucune modification de code nécessaire.',
    gateText: 'Ce créateur de cartes est réservé aux clients d\u2019UnwindLab.<br>Entre le code de ta confirmation de commande.',
    gateErr: 'Ce code ne correspond pas — réessaie s\u2019il te plaît.',
    gateBtn: 'Débloquer le créateur',
  },
};

/* Quick presets: 5 occasions × 6 languages, hand-written. */
const UL_PRESET_NAMES = {
  christmas: { en: 'Christmas', zh: '圣诞节', ja: 'クリスマス', ko: '크리스마스', es: 'Navidad', fr: 'Noël' },
  newyear: { en: 'New Year', zh: '新年', ja: '新年', ko: '새해', es: 'Año Nuevo', fr: 'Nouvel An' },
  love: { en: 'For My Love', zh: '给我的爱人', ja: '大切な人へ', ko: '사랑하는 사람에게', es: 'Para mi amor', fr: 'Pour mon amour' },
  friend: { en: 'Best Friend', zh: '最好的朋友', ja: '親友へ', ko: '가장 친한 친구에게', es: 'Mejor amigo/a', fr: 'Meilleur(e) ami(e)' },
  birthday: { en: 'Birthday', zh: '生日', ja: '誕生日', ko: '생일', es: 'Cumpleaños', fr: 'Anniversaire' },
};
const UL_PRESETS = {
  christmas: {
    en: { msg: 'Merry Christmas! May your home be full of warm light, your days slow and sweet, and your heart quietly happy all season long.', secret: 'P.S. There\u2019s a little something waiting for you under the tree. ✨' },
    zh: { msg: '圣诞快乐！愿这个冬天有暖暖的灯光、慢慢的时光，和满满的喜欢。愿你每天都被温柔以待。', secret: '悄悄话：圣诞树下藏着一份小惊喜，去找找看吧 ✨' },
    ja: { msg: 'メリークリスマス！あたたかな光に包まれて、ゆったりとした時間が流れますように。この冬、あなたの心がそっと満たされますように。', secret: 'P.S. ツリーの下に小さなプレゼントを隠しておいたよ ✨' },
    ko: { msg: '메리 크리스마스! 따뜻한 빛이 가득한 집에서, 느긋하고 달콤한 하루하루가 이어지길. 올겨울, 마음이 조용히 행복하길 바라요.', secret: 'P.S. 트리 아래에 작은 선물이 숨어 있어요 ✨' },
    es: { msg: '¡Feliz Navidad! Que tu casa se llene de luz cálida, tus días sean lentos y dulces, y tu corazón esté tranquilo y feliz toda la temporada.', secret: 'P.D. Hay un pequeño regalo esperándote bajo el árbol. ✨' },
    fr: { msg: 'Joyeux Noël ! Que ta maison se remplisse de lumière douce, que tes journées soient lentes et suaves, et que ton cœur soit paisiblement heureux tout l\u2019hiver.', secret: 'P.S. Un petit cadeau t\u2019attend sous le sapin. ✨' },
  },
  newyear: {
    en: { msg: 'Happy New Year! Here\u2019s to slow mornings, brave little beginnings, and a year full of small moments that feel like magic.', secret: 'P.S. This year, let\u2019s keep choosing the quiet joys. ✨' },
    zh: { msg: '新年快乐！愿新的一年有慢悠悠的清晨、勇敢的小小开始，和数不清的、像魔法一样的小确幸。', secret: '悄悄话：新的一年，继续一起收藏那些安静的快乐吧 ✨' },
    ja: { msg: 'あけましておめでとう！ゆったりとした朝、小さな勇気ある一歩、そして魔法のような瞬間に満ちた一年になりますように。', secret: 'P.S. 今年も、静かな幸せを一緒に集めていこうね ✨' },
    ko: { msg: '새해 복 많이 받으세요! 느긋한 아침, 용기 있는 작은 시작, 그리고 마법 같은 순간들로 가득한 한 해가 되길 바라요.', secret: 'P.S. 올해도 조용한 행복들을 함께 모아 가요 ✨' },
    es: { msg: '¡Feliz Año Nuevo! Brindo por las mañanas tranquilas, los pequeños comienzos valientes y un año lleno de momentos que se sienten mágicos.', secret: 'P.D. Este año, sigamos eligiendo las alegrías tranquilas. ✨' },
    fr: { msg: 'Bonne année ! Aux matins tranquilles, aux petits commencements courageux, et à une année pleine de moments qui ont un goût de magie.', secret: 'P.S. Cette année, continuons à choisir les joies tranquilles. ✨' },
  },
  love: {
    en: { msg: 'For you — my favorite person, my calm in the noise, my home wherever we are. Thank you for making ordinary days feel like a gift.', secret: 'P.S. You are, quite simply, my favorite hello and my hardest goodbye. ♥' },
    zh: { msg: '给你——我最喜欢的人，喧闹里的安宁，无论身在何处都是我的归宿。谢谢你，让平凡的日子也像礼物一样珍贵。', secret: '悄悄话：你是我最喜欢的问候，也是最舍不得的告别 ♥' },
    ja: { msg: 'あなたへ——私の大好きな人、騒がしさの中の静けさ、どこにいても私の帰る場所。何気ない毎日を贈り物のようにしてくれて、ありがとう。', secret: 'P.S. あなたは、私の一番好きな「こんにちは」で、一番つらい「さようなら」 ♥' },
    ko: { msg: '당신에게 — 내가 가장 좋아하는 사람, 소란 속의 고요함, 어디에 있든 나의 집. 평범한 하루를 선물처럼 만들어 줘서 고마워요.', secret: 'P.S. 당신은 내가 가장 좋아하는 안녕이자, 가장 어려운 이별이에요 ♥' },
    es: { msg: 'Para ti, mi persona favorita, mi calma en medio del ruido, mi hogar estemos donde estemos. Gracias por hacer que los días ordinarios se sientan como un regalo.', secret: 'P.D. Eres, sencillamente, mi hola favorito y mi adiós más difícil. ♥' },
    fr: { msg: 'Pour toi — ma personne préférée, mon calme au milieu du bruit, mon chez-moi où que nous soyons. Merci de rendre les jours ordinaires précieux comme un cadeau.', secret: 'P.S. Tu es, tout simplement, mon plus beau bonjour et mon plus difficile au revoir. ♥' },
  },
  friend: {
    en: { msg: 'To my favorite human — thank you for the late-night talks, the ugly laughs, and for always getting it. Life is better with you in it.', secret: 'P.S. No matter where life takes us, you\u2019re stuck with me. Forever deal. ✨' },
    zh: { msg: '给我最喜欢的人——谢谢你陪我深夜长谈、笑到肚子疼，也谢谢你总是懂我。有你在，生活都变好了。', secret: '悄悄话：不管以后去哪儿，你都甩不掉我啦，一辈子的约定 ✨' },
    ja: { msg: '大好きなあなたへ——夜更けの長話も、お腹が痛くなるほどの笑いも、いつも分かってくれるあなたにありがとう。あなたがいるから、毎日がもっと素敵になるよ。', secret: 'P.S. どこへ行っても、あなたは私から逃げられないよ。ずっと一緒だね ✨' },
    ko: { msg: '내가 가장 좋아하는 사람에게 — 늦은 밤의 긴 대화도, 배 아프게 웃던 순간들도, 늘 날 이해해 줘서 고마워. 네가 있어 삶이 더 좋아졌어.', secret: 'P.S. 인생이 우리를 어디로 데려가든, 넌 나한테서 못 벗어나. 영원히 함께야 ✨' },
    es: { msg: 'Para mi persona favorita: gracias por las charlas hasta tarde, las risas que duelen y por entenderme siempre. La vida es mejor contigo.', secret: 'P.D. No importa a dónde nos lleve la vida, te quedas conmigo. Trato hecho, para siempre. ✨' },
    fr: { msg: 'À ma personne préférée — merci pour les discussions jusqu\u2019au bout de la nuit, les fous rires, et de toujours me comprendre. La vie est meilleure avec toi.', secret: 'P.S. Où que la vie nous mène, tu es coincé(e) avec moi. C\u2019est un pacte pour toujours. ✨' },
  },
  birthday: {
    en: { msg: 'Happy Birthday! May this year bring you slow mornings, warm light, brave adventures, and a hundred small reasons to smile.', secret: 'P.S. Make a wish — the quiet kind that comes true. 🎂' },
    zh: { msg: '生日快乐！愿新的一岁有慢悠悠的清晨、暖暖的光、勇敢的小冒险，和一百个让你微笑的理由。', secret: '悄悄话：许个愿吧——那种安安静静就会实现的愿望 🎂' },
    ja: { msg: 'お誕生日おめでとう！ゆったりとした朝、あたたかな光、勇気ある小さな冒険、そして微笑む理由が100個ある一年になりますように。', secret: 'P.S. 願いをかけてみて——そっと叶うような、静かな願いを 🎂' },
    ko: { msg: '생일 축하해! 올해는 느긋한 아침, 따뜻한 빛, 용기 있는 작은 모험, 그리고 미소 짓게 하는 백 가지 이유가 함께하길 바라요.', secret: 'P.S. 소원을 빌어 봐요 — 조용히 이루어지는 그런 소원 🎂' },
    es: { msg: '¡Feliz cumpleaños! Que este año te traiga mañanas tranquilas, luz cálida, pequeñas aventuras valientes y cien razones para sonreír.', secret: 'P.D. Pide un deseo, de esos silenciosos que se hacen realidad. 🎂' },
    fr: { msg: 'Joyeux anniversaire ! Que cette année t\u2019apporte des matins tranquilles, une lumière douce, de petites aventures courageuses et cent raisons de sourire.', secret: 'P.S. Fais un vœu — un de ces vœux tranquilles qui se réalisent. 🎂' },
  },
};

/* ------------------------------------------------------------- i18n helpers */
function ul_normLang(l) { return UL_LANGS.indexOf(l) >= 0 ? l : 'en'; }
function ul_t(key, lang) {
  const l = ul_normLang(lang);
  const d = UL_I18N[l] || UL_I18N.en;
  return d[key] != null ? d[key] : (UL_I18N.en[key] || '');
}
function ul_themeText(id, lang) {
  const t = UL_THEMES[id] || UL_THEMES.snow;
  const l = ul_normLang(lang);
  const pick = (o) => (o && o[l]) || (o && o.en) || '';
  return { name: t.name, tag: pick(t.tag), title: pick(t.title), sub: pick(t.sub), emblem: t.emblem, particle: t.particle };
}
function ul_demoCard(lang) {
  const d = UL_DEMO_CARDS[ul_normLang(lang)] || UL_DEMO_CARDS.en;
  return Object.assign({}, d);
}
function ul_presetName(id, lang) {
  const p = UL_PRESET_NAMES[id];
  return (p && (p[ul_normLang(lang)] || p.en)) || id;
}
function ul_presetText(id, lang) {
  const p = UL_PRESETS[id];
  const l = ul_normLang(lang);
  return (p && (p[l] || p.en)) || { msg: '', secret: '' };
}
/* Apply every [data-i18n] / [data-i18n-ph] / [data-i18n-html] / [data-i18n-aria]
   in the document for `lang`. Dynamic strings stay in page code. */
function ul_applyI18n(lang) {
  const l = ul_normLang(lang);
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    el.textContent = ul_t(el.getAttribute('data-i18n'), l);
  });
  document.querySelectorAll('[data-i18n-ph]').forEach((el) => {
    el.setAttribute('placeholder', ul_t(el.getAttribute('data-i18n-ph'), l));
  });
  document.querySelectorAll('[data-i18n-html]').forEach((el) => {
    el.innerHTML = ul_t(el.getAttribute('data-i18n-html'), l);
  });
  document.querySelectorAll('[data-i18n-aria]').forEach((el) => {
    el.setAttribute('aria-label', ul_t(el.getAttribute('data-i18n-aria'), l));
  });
}
/* Build + wire the language switcher (pill + dropdown). Pages pass their own
   get/set so the switcher stays dumb about page state. */
function ul_initLangSwitch(pill, label, menu, getCurrent, onSelect) {
  UL_LANGS.forEach((code) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.setAttribute('role', 'menuitemradio');
    b.setAttribute('data-lang', code);
    const name = document.createElement('span');
    name.textContent = UL_LANG_NAMES[code];
    const tick = document.createElement('span');
    tick.className = 'tick';
    tick.textContent = '✓';
    b.appendChild(name);
    b.appendChild(tick);
    b.addEventListener('click', () => {
      menu.hidden = true;
      pill.setAttribute('aria-expanded', 'false');
      onSelect(code);
    });
    menu.appendChild(b);
  });
  const sync = () => {
    const cur = ul_normLang(getCurrent());
    label.textContent = UL_LANG_LABELS[cur];
    pill.setAttribute('aria-label', ul_t('langMenuLabel', cur));
    menu.querySelectorAll('button').forEach((b) => {
      b.setAttribute('aria-checked', b.getAttribute('data-lang') === cur ? 'true' : 'false');
    });
  };
  pill.addEventListener('click', (e) => {
    e.stopPropagation();
    const open = menu.hidden;
    menu.hidden = !open;
    pill.setAttribute('aria-expanded', open ? 'true' : 'false');
    if (open) sync();
  });
  document.addEventListener('click', (e) => {
    if (!menu.hidden && !menu.contains(e.target)) {
      menu.hidden = true;
      pill.setAttribute('aria-expanded', 'false');
    }
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !menu.hidden) {
      menu.hidden = true;
      pill.setAttribute('aria-expanded', 'false');
    }
  });
  return { sync };
}

/* Emblem line-art (stroke SVGs, drawn once, reused everywhere). */
const UL_EMBLEMS = {
  snowflake:
    '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round">' +
    '<path d="M24 4v40M4 24h40M10 10l28 28M38 10L10 38"/>' +
    '<path d="M24 4l-4 5M24 4l4 5M24 44l-4-5M24 44l4-5M4 24l5-4M4 24l5 4M44 24l-5-4M44 24l-5 4"/>' +
    '<circle cx="24" cy="24" r="5"/></svg>',
  sprig:
    '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round">' +
    '<path d="M24 44V14"/><path d="M24 30C18 28 13 23 12 16c7 1 12 6 12 14z"/>' +
    '<path d="M24 30c6-2 11-7 12-14-7 1-12 6-12 14z"/>' +
    '<path d="M24 18C19 16 15 12 14 6c6 1 10 5 10 12z"/>' +
    '<path d="M24 18c5-2 9-6 10-12-6 1-10 5-10 12z"/>' +
    '<circle cx="24" cy="8" r="2.4"/></svg>',
  star:
    '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">' +
    '<path d="M24 6l4.6 12.4L42 20l-9.5 8.6L35.5 42 24 34.6 12.5 42l3-13.4L6 20l13.4-1.6z"/>' +
    '<path d="M40 6l.9 2.6L43.5 9.5l-2.6.9L40 13l-.9-2.6-2.6-.9 2.6-.9z"/>' +
    '<circle cx="8" cy="10" r="1.6" fill="currentColor" stroke="none"/></svg>',
  lock:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round">' +
    '<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V7a4 4 0 018 0v4"/></svg>',
};

/* Cover background motifs (faint line art, per theme). */
const UL_MOTIFS = {
  snowflake:
    '<svg class="cover-motif" viewBox="0 0 300 400" fill="none" stroke="currentColor" stroke-width="0.7" opacity="0.35">' +
    '<g color="#e8cf8f"><path d="M40 60l14 14M54 60l-14 14"/><circle cx="47" cy="67" r="16"/>' +
    '<path d="M250 320l12 12M262 320l-12 12"/><circle cx="256" cy="326" r="13"/>' +
    '<path d="M262 70l8 8M270 70l-8 8"/><circle cx="266" cy="74" r="9"/></g></svg>',
  sprig:
    '<svg class="cover-motif" viewBox="0 0 300 400" fill="none" stroke="currentColor" stroke-width="0.8" opacity="0.4">' +
    '<g color="#e3c184"><path d="M30 380C30 300 50 250 40 190"/><path d="M40 300c-16-4-26-16-28-32 14 2 24 12 28 32z"/>' +
    '<path d="M40 250c14-4 24-14 26-30-14 2-24 12-26 30z"/>' +
    '<path d="M270 380C270 310 250 260 260 200"/><path d="M260 300c16-4 26-16 28-32-14 2-24 12-28 32z"/></g></svg>',
  star:
    '<svg class="cover-motif" viewBox="0 0 300 400" fill="none" stroke="currentColor" stroke-width="0.8" opacity="0.45">' +
    '<g color="#f0d492"><path d="M60 60l2.2 6 6 2.2-6 2.2-2.2 6-2.2-6-6-2.2 6-2.2z"/>' +
    '<path d="M240 90l1.8 5 5 1.8-5 1.8-1.8 5-1.8-5-5-1.8 5-1.8z"/>' +
    '<path d="M250 300l2.4 6.6 6.6 2.4-6.6 2.4-2.4 6.6-2.4-6.6-6.6-2.4 6.6-2.4z"/>' +
    '<circle cx="52" cy="330" r="1.6" fill="currentColor" stroke="none"/>' +
    '<circle cx="150" cy="44" r="1.4" fill="currentColor" stroke="none"/>' +
    '<circle cx="200" cy="360" r="1.5" fill="currentColor" stroke="none"/></g></svg>',
};

/* ------------------------------------------------------------- encode/decode */
/* URL hash payload: 'z' + base64url(deflate-raw(utf8(json))) when
   CompressionStream exists, else 'b' + base64url(utf8(json)). */
function ul_b64urlEncode(bytes) {
  let bin = '';
  const CHUNK = 8192;
  for (let i = 0; i < bytes.length; i += CHUNK) {
    bin += String.fromCharCode.apply(null, bytes.subarray(i, i + CHUNK));
  }
  return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}
function ul_b64urlDecode(str) {
  const b64 = str.replace(/-/g, '+').replace(/_/g, '/');
  const bin = atob(b64);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return bytes;
}
async function ul_encodeCard(obj) {
  const json = JSON.stringify(obj);
  const data = new TextEncoder().encode(json);
  if (typeof CompressionStream !== 'undefined') {
    try {
      const stream = new Blob([data]).stream().pipeThrough(new CompressionStream('deflate-raw'));
      const buf = await new Response(stream).arrayBuffer();
      return 'z' + ul_b64urlEncode(new Uint8Array(buf));
    } catch (e) { /* fall through to plain base64 */ }
  }
  return 'b' + ul_b64urlEncode(data);
}
async function ul_decodeCard(payload) {
  if (!payload) return null;
  try {
    let bytes;
    if (payload[0] === 'z' && typeof DecompressionStream !== 'undefined') {
      const raw = ul_b64urlDecode(payload.slice(1));
      const stream = new Blob([raw]).stream().pipeThrough(new DecompressionStream('deflate-raw'));
      bytes = new Uint8Array(await new Response(stream).arrayBuffer());
    } else if (payload[0] === 'b') {
      bytes = ul_b64urlDecode(payload.slice(1));
    } else {
      bytes = ul_b64urlDecode(payload); // legacy: bare base64url
    }
    const obj = JSON.parse(new TextDecoder().decode(bytes));
    if (!obj || typeof obj !== 'object') return null;
    return ul_sanitizeCard(obj);
  } catch (e) {
    return null;
  }
}
/* Keep only known fields, with safe defaults. Old links without `lang`
   decode fine and default to English. */
function ul_sanitizeCard(o) {
  const t = UL_THEMES[o.t] ? o.t : 'snow';
  const str = (v, max) => (typeof v === 'string' ? v.slice(0, max) : '');
  const iso = (v) => (typeof v === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(v) ? v : '');
  return {
    t,
    lang: ul_normLang(o.lang),
    to: str(o.to, 40) || 'You',
    msg: str(o.msg, 800) || 'Merry Christmas!',
    secret: str(o.secret, 120),
    from: str(o.from, 40) || 'UnwindLab',
    date: iso(o.date) || new Date().toISOString().slice(0, 10),
    unlock: iso(o.unlock),
    snow: o.snow !== false,
    music: o.music !== false,
  };
}

/* ------------------------------------------------------------------- dates */
function ul_fmtDate(iso, lang) {
  if (!iso) return '';
  const m = iso.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!m) return iso;
  const d = new Date(+m[1], +m[2] - 1, +m[3]);
  return d.toLocaleDateString(UL_LOCALES[ul_normLang(lang)] || 'en-US', { month: 'long', day: 'numeric', year: 'numeric' });
}
/* Returns null when the unlock moment has passed, else a countdown string
   in the recipient's language. */
function ul_unlockText(unlockISO, now, lang) {
  if (!unlockISO) return null;
  const m = unlockISO.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!m) return null;
  const target = new Date(+m[1], +m[2] - 1, +m[3], 0, 0, 0).getTime();
  const diff = target - (now || Date.now());
  if (diff <= 0) return null;
  const days = Math.floor(diff / 86400000);
  const hours = Math.floor((diff % 86400000) / 3600000);
  const mins = Math.floor((diff % 3600000) / 60000);
  const l = ul_normLang(lang);
  if (l === 'zh') {
    if (days > 0) return days + ' 天 ' + hours + ' 小时后解锁';
    if (hours > 0) return hours + ' 小时后解锁';
    return Math.max(mins, 1) + ' 分钟后解锁';
  }
  if (l === 'ja') {
    if (days > 0) return 'あと ' + days + ' 日 ' + hours + ' 時間で開封';
    if (hours > 0) return 'あと ' + hours + ' 時間で開封';
    return 'あと ' + Math.max(mins, 1) + ' 分で開封';
  }
  if (l === 'ko') {
    if (days > 0) return days + '일 ' + hours + '시간 후에 열려요';
    if (hours > 0) return hours + '시간 후에 열려요';
    return Math.max(mins, 1) + '분 후에 열려요';
  }
  if (l === 'es') {
    const u = (n, one, many) => n + ' ' + (n === 1 ? one : many);
    if (days > 0) return 'Se abre en ' + u(days, 'día', 'días') + ' y ' + u(hours, 'hora', 'horas');
    if (hours > 0) return 'Se abre en ' + u(hours, 'hora', 'horas');
    return 'Se abre en ' + u(Math.max(mins, 1), 'minuto', 'minutos');
  }
  if (l === 'fr') {
    const u = (n, one, many) => n + ' ' + (n === 1 ? one : many);
    if (days > 0) return 'S\u2019ouvre dans ' + u(days, 'jour', 'jours') + ' et ' + u(hours, 'heure', 'heures');
    if (hours > 0) return 'S\u2019ouvre dans ' + u(hours, 'heure', 'heures');
    return 'S\u2019ouvre dans ' + u(Math.max(mins, 1), 'minute', 'minutes');
  }
  if (days > 0) return 'Unlocks in ' + days + (days === 1 ? ' day, ' : ' days, ') + hours + (hours === 1 ? ' hour' : ' hours');
  if (hours > 0) return 'Unlocks in ' + hours + (hours === 1 ? ' hour' : ' hours');
  return 'Unlocks in ' + Math.max(mins, 1) + (mins === 1 ? ' minute' : ' minutes');
}

/* ------------------------------------------------------------------- theme */
function ul_applyTheme(root, themeId) {
  const t = UL_THEMES[themeId] ? themeId : 'snow';
  root.setAttribute('data-theme', t);
  return t;
}

/* ------------------------------------------------------------- music box */
/* "Silent Night" (public domain) as [midi, beats]. Beat = 0.52s. */
const UL_MELODY = [
  [76, 1], [79, 1.5], [76, 0.5], [72, 3],
  [76, 1], [79, 1.5], [76, 0.5], [72, 3],
  [74, 2], [74, 1], [71, 3],
  [72, 2], [72, 1], [67, 3],
  [69, 1.5], [69, 0.5], [72, 1], [71, 1.5], [69, 0.5], [67, 1], [67, 1.5], [64, 0.5], [64, 3],
  [69, 1.5], [69, 0.5], [72, 1], [71, 1.5], [69, 0.5], [67, 1], [67, 1.5], [64, 0.5], [64, 3],
  [74, 2], [74, 1], [77, 1.5], [74, 0.5], [71, 3],
  [72, 2], [72, 1], [76, 1.5], [72, 0.5], [67, 3],
  [72, 2], [72, 1], [76, 1.5], [79, 0.5], [77, 1], [74, 1.5], [72, 0.5], [72, 3],
  [79, 1.5], [79, 0.5], [77, 1], [74, 1.5], [71, 0.5], [71, 3],
  [76, 1.5], [76, 0.5], [79, 1], [77, 1.5], [76, 0.5], [74, 3],
  [72, 2.5], [72, 0.5], [72, 3],
];
const UL_BEAT = 0.52;

function ul_midiFreq(m) { return 440 * Math.pow(2, (m - 69) / 12); }

class UL_MusicBox {
  constructor() {
    this.ctx = null; this.master = null; this.timer = null;
    this.nextTime = 0; this.noteIdx = 0; this.playing = false; this.muted = false;
  }
  ensure() {
    if (this.ctx) return true;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return false;
    this.ctx = new AC();
    this.master = this.ctx.createGain();
    this.master.gain.value = 0;
    /* gentle echo for a music-box shimmer */
    const delay = this.ctx.createDelay(1);
    delay.delayTime.value = 0.27;
    const fb = this.ctx.createGain(); fb.gain.value = 0.28;
    const wet = this.ctx.createGain(); wet.gain.value = 0.16;
    this.master.connect(this.ctx.destination);
    this.master.connect(delay);
    delay.connect(fb); fb.connect(delay);
    delay.connect(wet); wet.connect(this.ctx.destination);
    return true;
  }
  note(midi, when, dur) {
    const f = ul_midiFreq(midi);
    const g = this.ctx.createGain();
    const o1 = this.ctx.createOscillator(); o1.type = 'sine'; o1.frequency.value = f;
    const o2 = this.ctx.createOscillator(); o2.type = 'sine'; o2.frequency.value = f * 3.98;
    const g2 = this.ctx.createGain(); g2.gain.value = 0.12;
    g.gain.setValueAtTime(0.0001, when);
    g.gain.exponentialRampToValueAtTime(0.5, when + 0.008);
    g.gain.exponentialRampToValueAtTime(0.0001, when + Math.max(dur, 2.2));
    g2.gain.setValueAtTime(0.12, when);
    g2.gain.exponentialRampToValueAtTime(0.0001, when + 0.4);
    o1.connect(g); o2.connect(g2); g2.connect(g); g.connect(this.master);
    o1.start(when); o2.start(when);
    o1.stop(when + 2.6); o2.stop(when + 2.6);
  }
  schedule() {
    if (!this.ctx) return;
    while (this.nextTime < this.ctx.currentTime + 0.7) {
      const [midi, beats] = UL_MELODY[this.noteIdx % UL_MELODY.length];
      this.note(midi, this.nextTime, beats * UL_BEAT);
      this.nextTime += beats * UL_BEAT;
      this.noteIdx++;
    }
  }
  start() {
    if (this.playing) return true;
    if (!this.ensure()) return false;
    if (this.ctx.state === 'suspended') this.ctx.resume();
    this.playing = true;
    this.nextTime = this.ctx.currentTime + 0.08;
    this.noteIdx = 0;
    if (!this.muted) this.master.gain.linearRampToValueAtTime(0.5, this.ctx.currentTime + 2.5);
    this.timer = setInterval(() => this.schedule(), 200);
    this.schedule();
    return true;
  }
  setMuted(m) {
    this.muted = m;
    if (this.ctx && this.master) {
      this.master.gain.cancelScheduledValues(this.ctx.currentTime);
      this.master.gain.linearRampToValueAtTime(m ? 0 : 0.5, this.ctx.currentTime + 0.4);
    }
  }
}

/* --------------------------------------------------------------- particles */
class UL_Particles {
  constructor(canvas, kind) {
    this.cv = canvas; this.kind = kind || 'snow';
    this.ctx = canvas.getContext('2d');
    this.items = []; this.raf = 0; this.running = false;
    this.reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    this.resize = this.resize.bind(this);
    window.addEventListener('resize', this.resize);
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) this.stop(); else if (this.want) this.start();
    });
  }
  resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.w = window.innerWidth; this.h = window.innerHeight;
    this.cv.width = this.w * dpr; this.cv.height = this.h * dpr;
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    this.seed();
  }
  seed() {
    const n = this.w < 500 ? 42 : 70;
    this.items = [];
    for (let i = 0; i < n; i++) {
      this.items.push({
        x: Math.random() * this.w, y: Math.random() * this.h,
        r: this.kind === 'dust' ? 0.8 + Math.random() * 1.8 : 1 + Math.random() * 2.6,
        s: 0.25 + Math.random() * 0.7, ph: Math.random() * Math.PI * 2,
        a: 0.25 + Math.random() * 0.6, tw: 0.4 + Math.random() * 1.4,
      });
    }
  }
  start() {
    this.want = true;
    this.resize();
    if (this.reduced) { this.draw(0); return; } /* one static frame */
    if (this.running) return;
    this.running = true;
    const loop = (t) => {
      if (!this.running) return;
      this.draw(t / 1000);
      this.raf = requestAnimationFrame(loop);
    };
    this.raf = requestAnimationFrame(loop);
  }
  stop() { this.running = false; cancelAnimationFrame(this.raf); }
  draw(t) {
    const c = this.ctx;
    c.clearRect(0, 0, this.w, this.h);
    const rgb = getComputedStyle(this.cv).getPropertyValue('--particle').trim() || '255,255,255';
    for (const p of this.items) {
      let y = p.y, x = p.x, alpha = p.a;
      if (this.kind === 'snow') {
        y = (p.y + t * 14 * p.s) % (this.h + 8);
        x = p.x + Math.sin(t * 0.7 * p.s + p.ph) * 14;
      } else if (this.kind === 'dust') {
        y = (p.y - t * 7 * p.s + this.h) % (this.h + 8);
        x = p.x + Math.sin(t * 0.4 + p.ph) * 10;
        alpha = p.a * (0.6 + 0.4 * Math.sin(t * p.tw + p.ph));
      } else { /* stars */
        alpha = p.a * (0.35 + 0.65 * Math.abs(Math.sin(t * p.tw + p.ph)));
      }
      c.beginPath();
      c.arc(x, y, p.r, 0, Math.PI * 2);
      c.fillStyle = 'rgba(' + rgb + ',' + Math.max(alpha, 0.03).toFixed(3) + ')';
      c.fill();
      if (this.kind === 'stars' && p.r > 2.1 && alpha > 0.55) {
        c.strokeStyle = 'rgba(' + rgb + ',' + (alpha * 0.7).toFixed(3) + ')';
        c.lineWidth = 0.7;
        c.beginPath();
        c.moveTo(x - p.r * 2.4, y); c.lineTo(x + p.r * 2.4, y);
        c.moveTo(x, y - p.r * 2.4); c.lineTo(x, y + p.r * 2.4);
        c.stroke();
      }
    }
  }
}

/* --------------------------------------------------------- foil + 3D tilt */
function ul_attachTilt(el) {
  if (!el) return { enableGyro() {}, setPaused() {} };
  let paused = false;
  const set = (mx, my) => {
    mx = Math.max(0, Math.min(1, mx)); my = Math.max(0, Math.min(1, my));
    el.style.setProperty('--mx', mx.toFixed(3));
    el.style.setProperty('--my', my.toFixed(3));
    el.style.setProperty('--rx', ((my - 0.5) * -7).toFixed(2) + 'deg');
    el.style.setProperty('--ry', ((mx - 0.5) * 9).toFixed(2) + 'deg');
  };
  el.addEventListener('pointermove', (e) => {
    if (paused) return;
    const r = el.getBoundingClientRect();
    set((e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height);
  });
  el.addEventListener('pointerleave', () => { if (!paused) set(0.5, 0.5); });
  const api = {
    enableGyro() {
      const onMove = (e) => {
        if (paused) return;
        if (e.gamma == null || e.beta == null) return;
        set(0.5 + Math.max(-1, Math.min(1, e.gamma / 35)) * 0.5,
            0.5 + Math.max(-1, Math.min(1, (e.beta - 45) / 35)) * 0.5);
      };
      if (typeof DeviceOrientationEvent !== 'undefined' &&
          typeof DeviceOrientationEvent.requestPermission === 'function') {
        DeviceOrientationEvent.requestPermission()
          .then((s) => { if (s === 'granted') window.addEventListener('deviceorientation', onMove); })
          .catch(() => {});
      } else {
        window.addEventListener('deviceorientation', onMove);
      }
    },
    /* Click-fix round 2: freeze the tilt while the leaf is mid-flip so
       the spread can't jitter; the book snaps flat while paused. */
    setPaused(p) {
      paused = !!p;
      if (paused) set(0.5, 0.5);
    },
  };
  el.__ulTilt = api; /* ul_setBookOpen pauses the tilt during a flip */
  return api;
}

/* Click-fix round 2 — one tap always flips. The old cover `click` died
   when the tilt rotated the leaf out from under the pointer between
   press and release (a click needs the same target for both). Judge the
   tap on the press itself, on the OUTER container (book or host), never
   on a leaf child: press outside the scratch area, release within 12px
   and 400ms of the press. Long drags (shimmer / scratch) never flip. */
function ul_pointInScratch(container, x, y) {
  /* Coordinate backstop for the target check below: under preserve-3d
     + perspective, Chrome's hit-test can return the HOST for a press
     on the scratch area when the book carries a tilt (the drags that
     reveal the secret tilt it), so `closest('.scratch')` misses and
     the book would flip. The press coordinates never lie — if the
     press lands inside a scratch box's live rect, it is a scratch
     press. Only when the book is open: closed, the scratch box sits
     hidden under the cover and must not swallow cover taps. */
  const book = container.querySelector('.book, .mini-book');
  if (!book || !book.classList.contains('open')) return false;
  const boxes = container.querySelectorAll('.scratch-box');
  for (const b of boxes) {
    const r = b.getBoundingClientRect();
    if (x >= r.left && x <= r.right && y >= r.top && y <= r.bottom) return true;
  }
  return false;
}
function ul_attachBookTap(el, onTap) {
  if (!el || typeof onTap !== 'function') return;
  let press = null;
  el.addEventListener('pointerdown', (e) => {
    if (e.button !== undefined && e.button !== 0) { press = null; return; }
    if (e.target && e.target.closest && e.target.closest('.scratch')) { press = null; return; }
    if (ul_pointInScratch(el, e.clientX, e.clientY)) { press = null; return; }
    press = { x: e.clientX, y: e.clientY, t: Date.now() };
  });
  el.addEventListener('pointerup', (e) => {
    if (!press) return;
    const dx = e.clientX - press.x, dy = e.clientY - press.y;
    const dt = Date.now() - press.t;
    press = null;
    if (Math.hypot(dx, dy) < 12 && dt < 400) onTap();
  });
  el.addEventListener('pointercancel', () => { press = null; });
}

/* ------------------------------------------------------------ scratch card */
function ul_initScratch(box, onDone, lang) {
  const canvas = box.querySelector('canvas');
  const secret = box.querySelector('.scratch-secret');
  if (!canvas || !secret) return;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const paint = () => {
    const w = box.clientWidth, h = box.clientHeight;
    canvas.width = w * dpr; canvas.height = h * dpr;
    const c = canvas.getContext('2d');
    c.scale(dpr, dpr);
    /* v3 — brushed champagne-gold foil: narrow metallic bands, fine
       horizontal brush lines, seeded gold-dust sparkle, pressed edge. */
    const g = c.createLinearGradient(0, 0, w, h);
    const stops = [
      [0, '#8a6d2f'], [0.12, '#c9a25e'], [0.22, '#f0d9a0'], [0.32, '#d9bc72'],
      [0.45, '#f6e7b0'], [0.55, '#c9a25e'], [0.68, '#e8cf8f'], [0.8, '#b08a4e'],
      [0.9, '#d9bc72'], [1, '#8a6d2f'],
    ];
    stops.forEach(([o, col]) => g.addColorStop(o, col));
    c.fillStyle = g; c.fillRect(0, 0, w, h);
    for (let y = 0; y < h; y += 2) {
      c.fillStyle = ((y / 2) | 0) % 2 === 0 ? 'rgba(255,255,255,.05)' : 'rgba(60,40,8,.045)';
      c.fillRect(0, y, w, 1);
    }
    let seed = 20261201; /* fixed seed: repaints stay identical */
    const rnd = () => (seed = (seed * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff;
    for (let i = 0; i < 46; i++) {
      const x = rnd() * w, y = rnd() * h, r = 0.5 + rnd() * 0.9;
      c.fillStyle = 'rgba(255,250,225,' + (0.25 + rnd() * 0.45).toFixed(2) + ')';
      c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fill();
    }
    c.strokeStyle = 'rgba(255,255,255,.4)'; c.lineWidth = 1;
    c.beginPath(); c.moveTo(0.5, h - 0.5); c.lineTo(0.5, 0.5); c.lineTo(w - 0.5, 0.5); c.stroke();
    c.strokeStyle = 'rgba(60,40,8,.35)';
    c.beginPath(); c.moveTo(w - 0.5, 0.5); c.lineTo(w - 0.5, h - 0.5); c.lineTo(0.5, h - 0.5); c.stroke();
    c.fillStyle = 'rgba(60,40,8,.72)';
    c.font = '600 12px -apple-system, "Segoe UI", "PingFang SC", "Hiragino Sans", "Microsoft YaHei", sans-serif';
    c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillText(ul_t('scratchText', lang), w / 2, h / 2);
  };
  paint();
  window.addEventListener('resize', paint);
  let scratching = false, moves = 0, done = false;
  const erase = (e) => {
    const r = canvas.getBoundingClientRect();
    /* CSS px: the context is already dpr-scaled by paint(), so device-px
       math here would overshoot by dpr on retina phones (v3 fix). */
    const x = e.clientX - r.left, y = e.clientY - r.top;
    const c = canvas.getContext('2d');
    const R = 22;
    const grad = c.createRadialGradient(x, y, 0, x, y, R);
    grad.addColorStop(0, 'rgba(0,0,0,1)');
    grad.addColorStop(0.65, 'rgba(0,0,0,0.85)');
    grad.addColorStop(1, 'rgba(0,0,0,0)');
    c.globalCompositeOperation = 'destination-out';
    c.fillStyle = grad;
    c.beginPath(); c.arc(x, y, R, 0, Math.PI * 2); c.fill();
    c.globalCompositeOperation = 'source-over';
  };
  const coverage = () => {
    const c = canvas.getContext('2d');
    const step = 12, cols = Math.floor(canvas.width / step), rows = Math.floor(canvas.height / step);
    const img = c.getImageData(0, 0, canvas.width, canvas.height).data;
    let clear = 0, total = 0;
    for (let gy = 0; gy < rows; gy++) {
      for (let gx = 0; gx < cols; gx++) {
        const a = img[((gy * step) * canvas.width + gx * step) * 4 + 3];
        total++;
        if (a < 100) clear++;
      }
    }
    return total ? clear / total : 0;
  };
  /* v3 fix: preventDefault on press kills the browser's native text
     selection before it can start (desktop drag-select turned the whole
     card blue). Pointer capture still routes the stroke to the canvas. */
  canvas.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    scratching = true; canvas.setPointerCapture(e.pointerId); erase(e);
  });
  /* Belt and braces for browsers that fire compat mouse/touch events
     without a preceding pointerdown: never let a press on the coating
     begin a selection. touchstart must be non-passive to preventDefault. */
  canvas.addEventListener('mousedown', (e) => e.preventDefault());
  canvas.addEventListener('touchstart', (e) => e.preventDefault(), { passive: false });
  canvas.addEventListener('pointermove', (e) => {
    if (!scratching || done) return;
    /* A scratch stroke must not tilt the book: the stroke's pointermove
       bubbles to the book's tilt listener, and a tilted book can make
       a later tap on the scratch area hit-test to the host instead of
       the scratch box (Chrome 3D hit-testing under preserve-3d). */
    e.stopPropagation();
    erase(e);
    if (++moves % 10 === 0 && coverage() > 0.42) {
      done = true;
      box.classList.add('revealed');
      if (onDone) onDone();
    }
  });
  const end = () => { scratching = false; };
  canvas.addEventListener('pointerup', end);
  canvas.addEventListener('pointercancel', end);
}

/* Shrink the inside message until it fits its own box (long user
   messages). The message is a scrollable flex item, so its overflow
   never reaches the page — measure the message itself, not the page.
   Never below 14px; if it still overflows, the message scrolls. */
function ul_fitInside(inside) {
  if (!inside) return;
  const msg = inside.querySelector('.inside-msg');
  if (!msg) return;
  let size = parseFloat(getComputedStyle(msg).fontSize) || 18.5;
  msg.style.fontSize = size + 'px';
  let guard = 0;
  while (msg.scrollHeight > msg.clientHeight + 1 && size > 14 && guard++ < 12) {
    size -= 1;
    msg.style.fontSize = size + 'px';
  }
}
/* Builds the book (cover + inside page) into `host` from card data.
   Chrome copy (To/From labels, cover title, scratch prompt) follows
   opts.lang; the card's own To/Message/From/Secret stay as the buyer
   wrote them. */
function ul_renderBook(host, data, opts) {
  const o = opts || {};
  const lang = ul_normLang(o.lang || data.lang || 'en');
  const theme = ul_themeText(data.t, lang);
  host.innerHTML = '';
  const book = document.createElement('div');
  book.className = o.mini ? 'mini-book' : 'book';

  /* v3 — the book is two pages wide (card.css). First child: the
     paper-block edge that reads as the book's thickness when closed. */
  const block = document.createElement('div');
  block.className = 'page-block'; block.setAttribute('aria-hidden', 'true');

  const inside = document.createElement('div');
  inside.className = 'page page-inside';
  const frame = document.createElement('div');
  frame.className = 'inside-frame'; frame.setAttribute('aria-hidden', 'true');
  inside.appendChild(frame);
  const to = document.createElement('div');
  to.className = 'inside-to';
  const toSmall = document.createElement('small'); toSmall.textContent = ul_t('toLabel', lang);
  to.appendChild(toSmall);
  to.appendChild(document.createTextNode(data.to));
  const msg = document.createElement('div');
  msg.className = 'inside-msg'; msg.textContent = data.msg;
  const from = document.createElement('div');
  from.className = 'inside-from';
  const fromSmall = document.createElement('small'); fromSmall.textContent = ul_t('fromLabel', lang);
  from.appendChild(fromSmall);
  from.appendChild(document.createTextNode(data.from));
  const date = document.createElement('div');
  date.className = 'inside-date'; date.textContent = ul_fmtDate(data.date, lang);
  inside.appendChild(to); inside.appendChild(msg); inside.appendChild(from); inside.appendChild(date);
  if (data.secret) {
    const hr = document.createElement('hr'); hr.className = 'inside-rule';
    const sc = document.createElement('div'); sc.className = 'scratch';
    const lab = document.createElement('p'); lab.className = 'scratch-label';
    lab.textContent = ul_t('secretLabel', lang);
    const box = document.createElement('div'); box.className = 'scratch-box';
    const sec = document.createElement('div'); sec.className = 'scratch-secret';
    sec.textContent = data.secret;
    const cv = document.createElement('canvas');
    box.appendChild(sec); box.appendChild(cv);
    sc.appendChild(lab); sc.appendChild(box);
    inside.appendChild(hr); inside.appendChild(sc);
    requestAnimationFrame(() => ul_initScratch(box, o.onScratchDone, lang));
  }

  /* v3 — the cover is a flipping leaf with two faces. The front is the
     old cover; the back is the left inside page (same ivory cotton
     paper, gold line-art emblem, double gold frame, debossed mark) so
     the flip opens into a real double-page spread instead of a void. */
  const cover = document.createElement('div');
  cover.className = 'page page-cover';
  const front = document.createElement('div');
  front.className = 'cover-face cover-front foil-sheen';
  front.innerHTML =
    '<div class="cover-frame"></div>' +
    (UL_MOTIFS[theme.emblem] || '') +
    '<div class="cover-emblem">' + UL_EMBLEMS[theme.emblem] + '</div>' +
    '<h2 class="cover-title foil-text"></h2>' +
    '<p class="cover-sub"></p>' +
    '<div class="cover-to"></div>' +
    '<div class="cover-tap">Tap to open</div>' +
    '<div class="cover-sheen" aria-hidden="true"></div>';
  front.querySelector('.cover-title').textContent = theme.title;
  front.querySelector('.cover-sub').textContent = theme.sub;
  front.querySelector('.cover-to').textContent = ul_t('forName', lang).replace('{name}', data.to);
  front.querySelector('.cover-tap').textContent = ul_t('tapToOpen', lang);
  const back = document.createElement('div');
  back.className = 'cover-face cover-back page-cover-back';
  back.innerHTML =
    '<div class="back-frame"></div>' +
    '<span class="back-star s1" aria-hidden="true">✦</span>' +
    '<span class="back-star s2" aria-hidden="true">✦</span>' +
    '<span class="back-star s3" aria-hidden="true">✦</span>' +
    '<span class="back-star s4" aria-hidden="true">✦</span>' +
    '<div class="back-art foil-sheen">' + UL_EMBLEMS[theme.emblem] + '</div>' +
    '<div class="back-word">UnwindLab</div>';
  cover.appendChild(front);
  cover.appendChild(back);
  /* Click-fix round 2: the tap detector lives on the HOST (the outer
     container), not on the book. When the tilt rotates the leaf, the
     point under the pointer can land on the host instead of the leaf —
     and a press on the host never reaches a listener on the book
     (events bubble up, never down), so taps were silently lost. The
     host is never rebuilt, so attach once (guard against the
     re-renders on language switch). */
  if (o.onCoverClick && !host.__ulTapAttached) {
    host.__ulTapAttached = true;
    ul_attachBookTap(host, o.onCoverClick);
  }

  book.appendChild(block);
  book.appendChild(inside);
  book.appendChild(cover);
  host.appendChild(book);
  requestAnimationFrame(() => ul_fitInside(inside));
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => ul_fitInside(inside));
  }
  return { book, cover, inside };
}

/* ------------------------------------------------------- spread geometry */
/* v3: the book is two pages wide (card.css). The host carries --pw (one
   page width) and shifts the book so the closed card sits centred and
   the open spread lands centred. Keep the numbers in sync with the
   --pw defaults on #bookHost / #previewHost in card.css. */
function ul_pwClosed(book) {
  if (!book) return 340;
  if (book.classList.contains('mini-book')) return 250;
  return Math.min(window.innerWidth * 0.84, 340, (window.innerHeight - 260) * 0.7143);
}
function ul_fitSpread(host, book, open) {
  if (!host || !book) return;
  if (!open) { host.style.removeProperty('--pw'); host.classList.remove('spread-clipped'); return; }
  const inStage = !!host.closest('.stage');
  const wide = inStage && window.innerWidth >= 700;
  const container = host.closest('.stage') || host.closest('.preview-stage') || host.parentElement;
  const targetW = wide ? Math.min(780, window.innerWidth - 32) : container.clientWidth;
  const availW = Math.max(200, targetW - 24);
  const availH = Math.max(180, (window.innerHeight - 320) / 1.4);
  /* Floor: below ~245px a page is too short for its own content — the
     message flexes to zero height (seen at 390px: msg clientHeight 0).
     On narrow screens the spread then overflows the stage a little
     instead of shrinking further; the spine/fold stays centred and
     clear, which is the allowed narrow-screen trade-off. */
  const floor = book.classList.contains('mini-book') ? 220 : 245;
  const pw = Math.max(120, Math.min(ul_pwClosed(book), availH, Math.max(floor, availW / 2)));
  host.style.setProperty('--pw', pw.toFixed(1) + 'px');
  /* Floor active = spread wider than the stage, so the right-aligned
     signature/date would be clipped off-screen — centre them while
     clipped. Desktop (no clipping) keeps the classic right-aligned
     letter signature. */
  host.classList.toggle('spread-clipped', availW / 2 < floor);
}
/* One call for every open/close/rebuild/resize: toggles the leaf, the
   host shift, the wide-stage class, and the fitted page width. */
function ul_setBookOpen(host, book, open) {
  if (!host || !book) return;
  const changed = book.classList.contains('open') !== !!open;
  book.classList.toggle('open', open);
  host.classList.toggle('spread-open', open);
  const stage = host.closest('.stage');
  if (stage) stage.classList.toggle('spread-wide', open && window.innerWidth >= 700);
  ul_fitSpread(host, book, open);
  /* Click-fix round 2: freeze the pointer tilt while the leaf is
     mid-flip so the spread can't jitter; resume when the leaf settles
     (transitionend) or after a 1.1s fallback if no transition runs. */
  if (changed) {
    const tilt = book.__ulTilt;
    if (tilt && tilt.setPaused) {
      tilt.setPaused(true);
      let done = false;
      const resume = () => { if (done) return; done = true; tilt.setPaused(false); };
      const leaf = book.querySelector('.page-cover');
      if (leaf) leaf.addEventListener('transitionend', resume, { once: true });
      setTimeout(resume, 1100);
    }
  }
}

/* Debug/testing handle (harmless in production). */
window.__UL = window.__UL || {};
