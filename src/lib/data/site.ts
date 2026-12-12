// 公開サイトのオリジン。当日ページのQRコードでUTMを付けるかどうかの判定と、プリレンダー時の page.url.origin（vite.config.ts）に使う
export const siteOrigin = 'https://ailab.akitaka-note.jp';

// お問い合わせ先のメールアドレス。フッターのアイコンと次回の案内に出す
export const contactEmail = 'ailab.akitaka.note@gmail.com';

// Google Analytics 4 の測定ID（例: 'G-XXXXXXXXXX'）。空欄の間は読み込まない
export const gaMeasurementId = 'G-JGJQ2QH7JC';

// 日程・会場・申込方法まで決まった回の情報
export type EventDetails = {
	number: string;
	format: string;
	title: string;
	date: string;
	isoDate: string;
	year: string;
	monthDay: string;
	weekday: string;
	startTime: string;
	endTime: string;
	cleanup: string;
	venue: string;
	address: string;
	mapUrl: string;
	capacity: string;
	fee: string;
	feeNote: string;
	audience: string;
	bring: string;
	bringNote: string;
	deadline: string;
	program: string[];
	registrationUrl: string;
	// src/content/day/<number>.md の当日ページがあるとき true
	hasDayPage?: boolean;
};

// 会場（回をまたいで使い回す）
const venues = {
	bunkaCenter402: {
		venue: '安芸高田市民文化センター 研修室402',
		address: '広島県安芸高田市吉田町吉田761番地',
		mapUrl:
			'https://www.google.com/maps/search/?api=1&query=%E5%AE%89%E8%8A%B8%E9%AB%98%E7%94%B0%E5%B8%82%E6%B0%91%E6%96%87%E5%8C%96%E3%82%BB%E3%83%B3%E3%82%BF%E3%83%BC'
	}
};

// 準備中の回で、日程と会場が先に決まったときの情報
export type EventSchedule = Pick<
	EventDetails,
	| 'date'
	| 'isoDate'
	| 'year'
	| 'monthDay'
	| 'weekday'
	| 'startTime'
	| 'endTime'
	| 'venue'
	| 'address'
	| 'mapUrl'
>;

// 次回の状態。
// planning: 内容・申込方法が未定（Discordでのお知らせへ誘導）。schedule があれば日程と会場も出す
// open:     申込受付中（申込フォームへ誘導）
// closed:   申込締切後〜開催まで（Discordへ誘導し、日程だけ表示）
// 開催が終わったら pastEvents の先頭に移し、event を次の回の planning にする
export type LabEvent =
	| {
			status: 'planning';
			number: string;
			note: string;
			themes: string[];
			schedule?: EventSchedule;
	  }
	| ({ status: 'open' | 'closed' } & EventDetails);

// 宣言時の値で型が絞り込まれないよう、関数を通して LabEvent 型のまま扱う
const defineEvent = (e: LabEvent): LabEvent => e;

export const event = defineEvent({
	status: 'open',
	number: '02',
	format: '体験ワークショップ',
	title: 'AIって、どんなことができるの？',
	date: '2026年12月20日（日）',
	isoDate: '2026-12-20',
	year: '2026',
	monthDay: '12.20',
	weekday: 'SUN',
	startTime: '14:00',
	endTime: '17:00',
	cleanup: '17:00完全撤収予定',
	...venues.bunkaCenter402,
	capacity: '10名程度（先着順）',
	fee: '一般 1,000円まで ／ 学生 無料〜500円まで',
	feeNote: '会場代・備品・飲み物代等の実費精算となります。',
	audience: '年齢・職業・AI経験 不問',
	bring: 'ノートパソコン（推奨）',
	bringNote:
		'スマートフォンでも参加できますが、パソコンがあるとより楽しめます。会場ではWi-Fiを用意しています。',
	deadline: '2026年12月19日（土）',
	// 第1回の振り返りで出た「次にやってみたいこと」から
	program: [
		'地域イベントの広報を、紙とWebの両方で',
		'ファッション以外のジャンルのデザイン',
		'組み合わせて良いものを作るコツの共有',
		'「AIでこんなこともできる」のアイデア集め'
	],
	registrationUrl: 'https://forms.gle/N3mpv5fi39ty3J6o8',
	hasDayPage: true
});

// これまでに開催した回（新しい順）
export const pastEvents: EventDetails[] = [
	{
		number: '01',
		format: '体験ワークショップ',
		title: 'AIって、どんなことができるの？',
		date: '2026年11月8日（日）',
		isoDate: '2026-11-08',
		year: '2026',
		monthDay: '11.08',
		weekday: 'SUN',
		startTime: '14:00',
		endTime: '16:30',
		cleanup: '17:00完全撤収予定',
		...venues.bunkaCenter402,
		capacity: '10名程度（先着順）',
		fee: '一般 1,000円程度 ／ 学生 無料〜500円程度',
		feeNote: '会場費・備品・飲み物等の実費相当です。',
		audience: '年齢・職業・AI経験 不問',
		bring: 'ノートパソコン（推奨）',
		bringNote: 'スマートフォンでも参加できますが、パソコンがあるとより楽しめます。',
		deadline: '2026年11月7日（土）',
		program: [
			'ChatGPTなどの生成AIを実際に使ってみる',
			'文章づくり・画像づくりなど、身近な例を体験',
			'仕事・地域活動・暮らしでの使い方を考えてみる',
			'参加者同士でのアイデア共有・交流'
		],
		registrationUrl:
			'https://docs.google.com/forms/d/e/1FAIpQLSfka7pzpEoN9E6muGtRFjmdB6xK48uEpczj6hvJoLDozqRH4A/viewform',
		hasDayPage: true
	}
];

// 「第2回」のような回の呼び方
export const eventOrdinal = (number: string) => `第${Number(number)}回`;

export const ideas = [
	{
		number: '01',
		label: '地域のこと',
		title: 'まちのお知らせを、わかりやすく。',
		body: 'チラシや回覧板、SNS投稿など、地域の情報をAIと一緒に伝わる形にしてみる。',
		illustration: '/images/idea-notice.svg'
	},
	{
		number: '02',
		label: '写真・画像',
		title: '写真や画像で、表現してみる。',
		body: '身近な風景やアイデアから、画像づくりの可能性を試してみる。',
		illustration: '/images/idea-photo.svg'
	},
	{
		number: '03',
		label: '安芸高田を発信',
		title: '神楽や地域の魅力を、外へ。',
		body: '神楽・観光・地域の魅力を、AIと一緒に紹介する方法を考える。',
		illustration: '/images/idea-kagura.svg'
	},
	{
		number: '04',
		label: '仕事・暮らし',
		title: 'いつもの作業を、少し楽に。',
		body: '文書・資料・Excelなど、身近な仕事でAIを使う方法を試してみる。',
		illustration: '/images/idea-work.svg'
	},
	{
		number: '05',
		label: 'つくる',
		title: 'Webやアプリを形にする。',
		body: '「こんなのがあったらいいな」を、小さな仕組みや道具にしてみる。',
		illustration: '/images/idea-build.svg'
	},
	{
		number: '06',
		label: 'AIを知る',
		title: '最新のAIに、まず触れてみる。',
		body: '新しく登場したAIや技術を、みんなで実験してみる。',
		illustration: '/images/idea-ai.svg'
	}
];

export const values = [
	{
		number: '01',
		title: 'まず、触ってみる',
		text: '詳しくなくても大丈夫。話を聞くだけで終わらず、まず自分の手でAIを使ってみる。',
		tone: 'coral'
	},
	{
		number: '02',
		title: '一緒に、作ってみる',
		text: '先生と生徒ではなく、知っている人も初めての人も一緒に手を動かす。',
		tone: 'green'
	},
	{
		number: '03',
		title: '新しいものを、面白がる',
		text: '「これ何に使えるだろう？」から実験を始める。',
		tone: 'blue'
	},
	{
		number: '04',
		title: '地域で、活かしてみる',
		text: '仕事・商売・教育・地域活動・暮らしにつなげてみる。',
		tone: 'orange'
	},
	{
		number: '05',
		title: '外へ、発信する',
		text: '安芸高田での実験や成果を共有し、地域の外ともつながる。',
		tone: 'violet'
	}
];

// 主催者のSNS。url が空のものはページに表示しない
// コミュニティのDiscordサーバー（申請制）
export const discord = {
	url: 'https://discord.gg/Ep2z8kcucX',
	uses: [
		{
			title: '情報交換',
			body: '気になったAIのツールやニュース、使い方のコツを気軽に共有します。'
		},
		{
			title: '「やってみた」の共有',
			body: '試したこと、できたもの、うまくいかなかったことも、見せ合える場所です。'
		},
		{
			title: '質問・相談',
			body: '「これってAIでできる？」「ここで詰まった」を、みんなで考えます。'
		},
		{
			title: '次のLabのお知らせ',
			body: '開催のご案内や、次にやってみたいテーマの相談をします。'
		}
	]
};

// ヘッダー・ヒーロー・ページ末尾などの主ボタン。
// 受付中は申込フォーム、それ以外は次回のお知らせを受け取れるDiscordへ
export const cta =
	event.status === 'open'
		? {
				href: event.registrationUrl,
				label: `${eventOrdinal(event.number)}に申し込む`,
				shortPrefix: `${event.isoDate.slice(5).split('-').map(Number).join('/')}に`,
				short: '参加する',
				isRegistration: true
			}
		: {
				href: discord.url,
				label: 'Discordで次回のお知らせを受け取る',
				shortPrefix: 'Discordで',
				short: 'お知らせを受け取る',
				isRegistration: false
			};

// ヒーローのバッジやナビに出す、次回の状態の短い表示
const badgeDate = event.status === 'planning' ? event.schedule : event;
export const eventBadge = {
	number: `#${event.number}`,
	when: badgeDate ? `${badgeDate.monthDay} ${badgeDate.weekday}` : '準備中',
	status:
		event.status === 'planning'
			? event.schedule
				? '申込準備中'
				: '日程調整中'
			: { open: '参加受付中', closed: '受付終了' }[event.status]
};

// LabのSNS（Instagram・Facebookページ）。主催者プロフィール・コミュニティ欄・フッターに出す。
// url が空のものはページに表示しない
export const labSocialLinks = [
	{
		label: 'Instagram',
		name: 'Instagram',
		handle: '@ailab.akitaka.note',
		url: 'https://www.instagram.com/ailab.akitaka.note/',
		body: '当日のようすや、AIでつくってみたものを写真で。'
	},
	{
		label: 'Facebook',
		name: 'Facebookページ',
		handle: '@ailab.akitaka.note',
		url: 'https://www.facebook.com/ailab.akitaka.note/',
		body: '開催のお知らせや、活動の記録をお届けします。'
	}
].filter((link) => link.url);

// 主催者個人のSNS。プロフィール欄にだけ、LabのSNSの後ろに並べる
export const organizerLinks = [
	{ label: 'X', url: 'https://x.com/kobatch_tk' },
	{ label: 'LinkedIn', url: 'https://www.linkedin.com/in/tariki-code/' },
	{ label: 'GitHub', url: 'https://github.com/takafumikobayashi' }
].filter((link) => link.url);

// 関連リンク集。image は各サイトのOGP画像を static/images/links/ に保存したもの
export const relatedLinks = [
	{
		label: '主催者のサイト',
		title: '他力code(tariki-code)',
		description: '一緒に創る、明日のためのcode。',
		url: 'https://tariki-code.tokyo/',
		image: '/images/links/tariki-code.webp'
	},
	{
		label: '主催者のプロジェクト',
		title: 'AI業務レシピ β',
		description:
			'AIに詳しくなくても、プロンプトをコピーして資料を貼るだけ。普段の仕事を短時間で終わらせるための手順集。',
		url: 'https://ai-work-recipes.tariki-code.tokyo/',
		image: '/images/links/ai-work-recipes.webp'
	},
	{
		label: '主催者のプロジェクト',
		title: 'Signals Japan Insight',
		description:
			'OpenAI Signals の公開データをもとに、日本の ChatGPT の仕事利用を読み解く非公式ダッシュボード。',
		url: 'https://signals.tariki-code.tokyo/',
		image: '/images/links/signals-japan-insight.webp'
	},
	{
		label: '主催者のプロジェクト',
		title: 'CHAIN BREAKER',
		description:
			'ひとつのバウンドが、千の連鎖に。ブロックが自動で崩れていく様子を眺めるシミュレーション。',
		url: 'https://chain-breaker.tariki-code.tokyo/',
		image: '/images/links/chain-breaker.webp'
	},
	{
		label: '主催者のプロジェクト',
		title: 'AI Atlas',
		description:
			'世界の対話型AIサービスを、できることや利用条件から探せる図鑑。機能・提供地域・料金を、公式情報の根拠付きで整理。',
		url: 'https://ai-atlas.tariki-code.tokyo/',
		image: '/images/links/ai-atlas.webp'
	}
];

export const organizerHistory = [
	'民間企業でのIT・デジタル事業（金融・通信・ITサービスなど）',
	'国の行政機関でのプロジェクト推進',
	'NPO・地域のIT伴走支援（補助金事業におけるAIアプリ開発受託）',
	'安芸高田市に単身赴任（2026年3月〜）'
];

export type Slide = { src: string; srcSmall?: string; thumb: string; alt: string };

const conceptAlts = [
	'表紙：（仮称）あきたかたAI Lab 企画案。地域でAIを「知る・触る・つくる」コミュニティの設立。完成した事業計画ではなく、地域の皆さんの助言をもとに小さく試すための企画案であることを付箋で説明',
	'背景・問題意識：地域社会のニーズ（人口減少の中でのデジタル・AI活用、実際に触って試す場の必要性）と個人的な想いが重なり、「新しい技術を気軽に試すことのできる場所」をつくりたい',
	'そこで考えていること：講師が一方的に教える講座ではなく、AIに興味のある地域の人が世代や所属を越えて集まり、知る・触る・つくる・活かすを一緒に試す場所',
	'Mission / Vision / Values：Mission「AIを、地域の誰もが使える力にする。」Vision「安芸高田を、AIを試す・作る・活かすが日常にあるまちへ。」と5つのValues',
	'どんなことをするのか：身近なことからAIを使ってみる、AIでものづくり・改善をしてみる、新しい技術の可能性を探る、の3つの柱と具体例',
	'誰でも参加できる場所に：中高生からシニアまで年齢・職業不問。初心者歓迎、PC持参推奨など、初心者と経験者が同じテーマをそれぞれのレベルで楽しむ',
	'まずは小さく始める＆お金の考え方：場所、開催頻度（土日中心・月1〜2回）、規模（1回10名程度）、非営利・実費負担の運営方針、参加費の目安、持続性',
	'まずは「0期」として：最初の3回を参加者と一緒にAI Labそのものを試す期間とし、ニーズ調査と実証実験と位置づける',
	'続けることで起きたら面白いこと：10人が集まり、使える人が増え、誰かが次の先生になり、地域で新しい活動が生まれ、「安芸高田って、AIで面白いことをやっているよね」と言われる状態へ',
	'最初のゴール：「10人くらい集まって、休日にみんなでAIを触ってみたら、思った以上に面白かった」という声。まずは小さく、一緒に始めてみませんか'
];

const memoryAlts = [
	'表紙：AIで残す、安芸高田の記憶。昔の話を聞く。AIで描く。みんなで未来に残す。おばあさんと男の子がタブレットを囲んで笑っている。付箋に「これは現在企画中の構想アイデアです。一緒に形にしませんか？」',
	'その何気ない思い出話、誰かに伝わっていますか？本や市誌には載っていない一人ひとりの日常の記憶や暮らしの知恵は、地域を知る人が少なくなる中、このままでは誰にも伝わらずに消えてしまう',
	'「残す」だけでなく、「みんなで楽しむ」形へ。読まれにくい郷土史の本や記録を、AIの力でマンガや動画など、子どもも大人もワクワクする作品に変える',
	'作品を残す。それ以上に「つながり」が生まれる。一緒に作品をつくる過程（世代を越えた交流・相互理解・AI体験）と、できた作品（記憶の継承・地域への愛着・次世代の発信）が循環し、普段交わらない世代間に新しいつながりが生まれる',
	'AIを知らなくても、誰もが主役になれる。昔話をする「地域の記憶の先生」と、話を聞いて形にする「デジタル・AIの先生」をパズルに見立て、写真を探す人、セリフを考える人、見るだけの人も含めてみんなで完成させる',
	'「安芸高田むかし話」をつくってみませんか？学校まで歩いた道、昔のお祭り、昔ここにあったお店など、身近な日常の思い出をマンガや1分動画にして、気軽に楽しめる作品に変えていく',
	'小さく始める、5つの歩み。STEP1 お茶を飲みながら思い出話を聞く、STEP2 AIで文章を整理、STEP3 AIでマンガや絵にする、STEP4 記憶と違わないか一緒に確認、STEP5 みんなで作品を見て楽しむ。AIの創作と事実を分けるため、ご本人との確認を何より大切にする',
	'一つの作品から、波紋のように広がる未来。一つの小さなマンガから「その場所、私も知ってる！」「うちにも古い写真があるよ」と会話や記憶が集まり、Webギャラリーでの公開や地域イベントでの上映会へと育っていく',
	'私たちと一緒に、実験を始めませんか？「昔の面白い話、知ってるよ！」「子どもと一緒に参加したい」「AI、ちょっと使ってみたいかも」「話をしてくれそうな人を紹介できるよ」「見るだけで参加！」などの付箋。まだ決まった計画のない構想案で、安芸高田市の公式事業ではないことの注記',
	'残したいのは、昔の記憶だけではありません。記憶をきっかけに生まれる、新しい「地域のつながり」です。あきたかたAI Labでお待ちしています。URL: https://ailab.akitaka-note.jp/'
];

export const decks: { id: string; label: string; title: string; ratio: string; slides: Slide[] }[] =
	[
		{
			id: 'concept',
			label: 'コンセプトスライド',
			title: 'あきたかたAI Lab 企画案（概要スライド）',
			ratio: '1920 / 1072',
			slides: conceptAlts.map((alt, i) => {
				const n = String(i + 1).padStart(2, '0');
				return {
					src: `/images/slides/concept-${n}.webp`,
					srcSmall: `/images/slides/concept-${n}-960.webp`,
					thumb: `/images/slides/concept-${n}-thumb.webp`,
					alt
				};
			})
		},
		{
			id: 'memory',
			label: '構想：AIで残す記憶',
			title: 'AIで残す、安芸高田の記憶（構想アイデア）',
			ratio: '1920 / 1072',
			slides: memoryAlts.map((alt, i) => {
				const n = String(i + 1).padStart(2, '0');
				return {
					src: `/images/slides/memory-${n}.webp`,
					srcSmall: `/images/slides/memory-${n}-960.webp`,
					thumb: `/images/slides/memory-${n}-thumb.webp`,
					alt
				};
			})
		},
		{
			id: 'flyer',
			label: 'チラシ',
			title: 'あきたかたAI Labのチラシ（第2回・第1回）',
			ratio: '1054 / 1492',
			slides: [
				{
					src: '/images/flyer/flyer-02.webp',
					thumb: '/images/flyer/flyer-02-thumb.webp',
					alt: '第2回のチラシ：「これ、AIでできる？」をみんなで試してみる日。12月20日（日）14:00〜17:00（開場13:45）、安芸高田市民文化センター 研修室402。定員10名程度（先着順）、参加費は実費精算、持ち物はノートパソコン（推奨・スマートフォンでも参加可）。申込と公式サイトのQRコード付き'
				},
				{
					src: '/images/flyer/flyer-back.webp',
					thumb: '/images/flyer/flyer-back-thumb.webp',
					alt: '第1回のチラシ（裏面）：はじめまして。あきたかたAI Labを始めます。主催者紹介、なぜあきたかたでAI Labか、大切にしたいこと、一緒にやってみたいことの例、こんな人におすすめ'
				}
			]
		}
	];
