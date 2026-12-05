<script lang="ts">
	import { onMount } from 'svelte';
	import { page } from '$app/state';
	import { resolve } from '$app/paths';
	import SiteHeader from '#lib/components/SiteHeader.svelte';
	import SiteFooter from '#lib/components/SiteFooter.svelte';
	import SlideViewer from '#lib/components/SlideViewer.svelte';
	import SocialLinks from '#lib/components/SocialLinks.svelte';
	import {
		decks,
		discord,
		contactEmail,
		cta,
		event,
		eventBadge,
		eventOrdinal,
		ideas,
		labSocialLinks,
		organizerHistory,
		pastEvents,
		relatedLinks,
		values
	} from '#lib/data/site.js';
	import { findEventLog, labLogs } from '#lib/content/lab-log.js';
	import { initReveal } from '#lib/reveal.js';
	import { socialIcons } from '#lib/data/social-icons.js';

	let deckId = $state(decks[0].id);
	const deck = $derived(decks.find((d) => d.id === deckId) ?? decks[0]);

	// OGP画像は絶対URLが必要なため、公開先のドメインから組み立てる
	const ogImage = $derived(new URL('/images/ogp.jpg', page.url.origin).href);

	onMount(() => initReveal());
</script>

<svelte:head>
	<title>あきたかたAI Lab | AIを、地域の誰もが使える力にする。</title>
	<meta
		name="description"
		content="安芸高田でAIを知る・触る・つくる。地域の人たちと一緒に試して育てる、個人主催の非営利コミュニティです。{event.status !==
		'planning'
			? `${eventOrdinal(event.number)}は${event.date}。`
			: event.schedule
				? `${eventOrdinal(event.number)}は${event.schedule.date}の予定です。`
				: `${eventOrdinal(event.number)}は準備中です。`}"
	/>
	<meta property="og:title" content="あきたかたAI Lab" />
	<meta
		property="og:description"
		content="AIを、地域の誰もが使える力にする。安芸高田で、みんなで試してみるコミュニティ。"
	/>
	<meta property="og:type" content="website" />
	<meta property="og:site_name" content="あきたかたAI Lab" />
	<meta property="og:locale" content="ja_JP" />
	<meta property="og:url" content={page.url.origin + page.url.pathname} />
	<meta property="og:image" content={ogImage} />
	<meta property="og:image:width" content="1200" />
	<meta property="og:image:height" content="630" />
	<meta
		property="og:image:alt"
		content="あきたかたAI Lab。AIを、地域の誰もが使える力にする。田園風景のスケッチに点と線のネットワーク"
	/>
	<meta name="twitter:card" content="summary_large_image" />
</svelte:head>

<SiteHeader />
<main id="main">
	<!-- Hero -->
	<section id="top" class="hero">
		<div class="container">
			<div class="hero-grid">
				<h1 class="hero-wordmark" data-reveal="80">
					<span class="wordmark-ja">あきたかた</span>
					<span class="wordmark-en"><em>AI</em> Lab</span>
				</h1>
				<div class="hero-copy">
					<p class="hero-statement" data-reveal="200">
						AIを、地域の<wbr />誰もが<wbr />使える力に<wbr />する。
					</p>
					<p class="hero-sub" data-reveal="280">
						地域でAIを「知る・触る・つくる」コミュニティ。<br class="pc-only" />
						詳しくなくても大丈夫。まずは小さく、一緒に試してみましょう。
					</p>
					<div class="hero-actions" data-reveal="360">
						<!-- 受付中は申込フォームへ。それ以外はDiscordへの入口が多くなりすぎないよう、次回の案内へ移動する -->
						{#if cta.isRegistration}
							<a
								class="button button-dark"
								href={cta.href}
								target="_blank"
								rel="external noopener noreferrer"
							>
								{cta.label} <span aria-hidden="true">↗</span>
							</a>
						{:else}
							<a class="button button-dark" href="#next-event">
								次のLabについて <span aria-hidden="true">↓</span>
							</a>
						{/if}
						<a class="line-link" href="#about">もっと詳しく <span aria-hidden="true">↓</span></a>
					</div>
				</div>
			</div>

			<figure class="hero-visual" data-reveal="120">
				<img
					src="/images/hero-sketch-2048.webp"
					srcset="/images/hero-sketch-1024.webp 1024w, /images/hero-sketch-2048.webp 2048w"
					sizes="(max-width: 1520px) 100vw, 1440px"
					width="2048"
					height="768"
					alt="水彩スケッチ：夏の青空と入道雲の下、山のふもとに瓦屋根の家並みと青々とした田んぼが広がる里山の風景"
					fetchpriority="high"
				/>
				<span class="visual-label" aria-hidden="true">EST. 2026</span>
				<a class="hero-badge" href="#next-event">
					<strong>{eventBadge.number}</strong>
					<span>{eventBadge.when}</span>
					<small>{eventBadge.status}</small>
				</a>
				<figcaption>安芸高田の山あいから、AIをみんなで試す。</figcaption>
			</figure>

			<div class="meta-row hero-foot">
				<span class="hero-steps"
					>知る<i aria-hidden="true"></i>触る<i aria-hidden="true"></i>つくる</span
				>
				<a href="#about" class="scroll-cue">Scroll <span aria-hidden="true">↓</span></a>
			</div>
		</div>
	</section>

	<!-- About -->
	<section id="about" class="section" aria-labelledby="about-title">
		<div class="container">
			<div class="sec-head" data-reveal>
				<p class="sec-label">ABOUT<span>Labについて</span></p>
			</div>
			<div class="split">
				<div>
					<h2 id="about-title" class="display" data-reveal>
						AIは、一部の<wbr />詳しい人だけの<wbr />ものでは<wbr /><span class="marker"
							>ありません。</span
						>
					</h2>
				</div>
				<div class="body-copy" data-reveal="120">
					<p class="lead">
						あきたかたAI
						Labは、AIに興味のある地域の人が集まり、実際に触りながら「こんなことできる？」「これを試してみたい！」を一緒にやってみる場です。
					</p>
					<p>
						完成した講座やスクールではありません。まずは10人くらいから始めて、参加する皆さんの「やってみたい」を聞きながら、一緒に育てていきます。うまくいったことも、つまずいたことも持ち寄りながら、このまちに合うAIの使い方を探します。
					</p>
					<dl class="stats">
						<div>
							<dt>はじまり</dt>
							<dd>2026<small>.11</small></dd>
						</div>
						<div>
							<dt>まずは</dt>
							<dd>10<small>人くらい</small></dd>
						</div>
						<div>
							<dt>参加条件</dt>
							<dd>不問<small>年齢・職業・AI経験</small></dd>
						</div>
					</dl>
					<p class="notice">
						<span aria-hidden="true">✳</span>
						<span
							><strong>個人主催・非営利の活動です。</strong
							>安芸高田市の公式事業・イベントではありません。</span
						>
					</p>
				</div>
			</div>
		</div>
	</section>

	<!-- Event -->
	<section id="next-event" class="section section-dark" aria-labelledby="event-title">
		<div class="container">
			<div class="sec-head" data-reveal>
				<p class="sec-label">
					NEXT LAB<span
						>{event.status === 'planning'
							? '次回のLab'
							: `${eventOrdinal(event.number)}のご案内`}</span
					>
				</p>
			</div>
			{#if event.status === 'planning'}
				<div class="event-grid">
					<div class="event-main">
						<p class="event-tag" data-reveal>
							<span>#{event.number}</span>{event.schedule ? '申込準備中' : '準備中'}
						</p>
						<h2 id="event-title" class="display" data-reveal="80">
							次のLabを、<wbr />準備しています。
						</h2>
						{#if event.schedule}
							<div class="event-date" data-reveal="120">
								<time datetime={event.schedule.isoDate}>
									<span class="date-year">{event.schedule.year}</span>
									<strong>{event.schedule.monthDay}</strong>
									<span class="date-week">{event.schedule.weekday}</span>
								</time>
								<p>{event.schedule.startTime}<span>—</span>{event.schedule.endTime}</p>
							</div>
						{/if}
						<p class="event-note" data-reveal="160">{event.note}</p>
						{#if event.themes.length > 0}
							<div class="event-program" data-reveal="220">
								<h3>次にやってみたいこと（第1回の振り返りから）</h3>
								<ul>
									{#each event.themes as item (item)}
										<li>{item}</li>
									{/each}
								</ul>
							</div>
						{/if}
						<!-- 申請制の説明があるDiscordの紹介へ移動してから申請してもらう -->
						<a class="line-link line-link-light event-cta" href="#community" data-reveal="260">
							開催のお知らせはDiscordで <span aria-hidden="true">↓</span>
						</a>
					</div>

					<div class="event-side" data-reveal="140">
						{#if event.schedule}
							<h3 class="event-side-title">{eventOrdinal(event.number)}の予定</h3>
							<dl class="event-details">
								<div>
									<dt>日時</dt>
									<dd>
										{event.schedule.date}
										<small>{event.schedule.startTime}–{event.schedule.endTime}</small>
									</dd>
								</div>
								<div>
									<dt>会場</dt>
									<dd>
										{event.schedule.venue}
										<small
											>{event.schedule.address}
											<a
												href={event.schedule.mapUrl}
												target="_blank"
												rel="external noopener noreferrer">地図 ↗</a
											></small
										>
									</dd>
								</div>
							</dl>
						{/if}
						<h3 class="event-side-title">これまでのLab</h3>
						<dl class="event-details">
							{#each pastEvents as past (past.number)}
								<div>
									<dt>#{past.number}</dt>
									<dd>
										{past.title}
										<small>{past.date} ／ {past.venue}</small>
										{#if past.hasDayPage}
											<small class="event-past-link"
												><a href={resolve('/day/[no]', { no: past.number })}
													>当日のタイムテーブル →</a
												></small
											>
										{/if}
										{#if findEventLog(past.number)}
											{@const log = findEventLog(past.number)!}
											<small class="event-past-link"
												><a href={resolve('/log/[slug]', { slug: log.slug })}>開催の記録 →</a
												></small
											>
										{/if}
									</dd>
								</div>
							{/each}
						</dl>
					</div>
				</div>
			{:else}
				<div class="event-grid">
					<div class="event-main">
						<p class="event-tag" data-reveal><span>#{event.number}</span>{event.format}</p>
						<h2 id="event-title" class="display" data-reveal="80">{event.title}</h2>
						<div class="event-date" data-reveal="160">
							<time datetime={event.isoDate}>
								<span class="date-year">{event.year}</span>
								<strong>{event.monthDay}</strong>
								<span class="date-week">{event.weekday}</span>
							</time>
							<p>{event.startTime}<span>—</span>{event.endTime}<small>{event.cleanup}</small></p>
						</div>
						<div class="event-program" data-reveal="220">
							<h3>今回の内容（予定）</h3>
							<ul>
								{#each event.program as item (item)}
									<li>{item}</li>
								{/each}
							</ul>
						</div>
						{#if event.hasDayPage}
							<a
								class="line-link line-link-light event-day-link"
								href={resolve('/day/[no]', { no: event.number })}
								data-reveal="260"
							>
								当日のタイムテーブルを見る <span aria-hidden="true">→</span>
							</a>
						{/if}
					</div>

					<div class="event-side" data-reveal="140">
						<dl class="event-details">
							<div>
								<dt>会場</dt>
								<dd>
									{event.venue}
									<small
										>{event.address}
										<a href={event.mapUrl} target="_blank" rel="external noopener noreferrer"
											>地図 ↗</a
										></small
									>
								</dd>
							</div>
							<div>
								<dt>参加費</dt>
								<dd>{event.fee}<small>{event.feeNote}</small></dd>
							</div>
							<div>
								<dt>定員</dt>
								<dd>{event.capacity}</dd>
							</div>
							<div>
								<dt>対象</dt>
								<dd>
									{event.audience}<small
										>どなたでも参加できます。<span class="underline-yellow"
											>見学だけでも大歓迎です。</span
										></small
									>
								</dd>
							</div>
							<div>
								<dt>持ち物</dt>
								<dd>{event.bring}<small>{event.bringNote}</small></dd>
							</div>
							<div>
								<dt>申込締切</dt>
								<dd>{event.deadline}</dd>
							</div>
						</dl>
						{#if event.status === 'open'}
							<a
								class="button button-yellow button-block"
								href={event.registrationUrl}
								target="_blank"
								rel="external noopener noreferrer"
							>
								参加を申し込む（Googleフォーム） <span aria-hidden="true">↗</span>
							</a>
							<p class="event-contact">
								ご不明な点は <a href="mailto:{contactEmail}">{contactEmail}</a> までお気軽にどうぞ。
							</p>
						{:else}
							<p class="event-closed">申込の受付は終了しました。</p>
						{/if}
					</div>
				</div>
			{/if}
		</div>
	</section>

	<!-- Ideas -->
	<section id="try-it" class="section" aria-labelledby="ideas-title">
		<div class="container">
			<div class="sec-head" data-reveal>
				<p class="sec-label">THINGS TO TRY<span>やってみたいこと</span></p>
			</div>
			<div class="split split-head">
				<h2 id="ideas-title" class="display" data-reveal>
					こんなことを、<wbr />一緒に<wbr />やってみませんか？
				</h2>
				<p class="sec-aside" data-reveal="100">
					ここにあるのはアイデアの一例です。1回のLabですべてを行うわけではありません。参加した人の「これやってみたい」から、次のLabのテーマが生まれます。
				</p>
			</div>
			<div class="ideas-grid">
				{#each ideas as idea, i (idea.number)}
					<article class="idea" data-reveal={(i % 3) * 90}>
						<img class="idea-icon" src={idea.illustration} alt="" loading="lazy" />
						<p class="idea-label"><span>{idea.number}</span>{idea.label}</p>
						<h3>{idea.title}</h3>
						<p class="idea-body">{idea.body}</p>
					</article>
				{/each}
			</div>
			<!-- その先の構想アイデア。ヘッダーのメニューは増やさず、ここと資料欄から特設ページへ案内する -->
			<a class="project-teaser" href={resolve('/memory')} data-reveal>
				<img
					src="/images/slides/memory-01-960.webp"
					width="960"
					height="536"
					alt=""
					loading="lazy"
				/>
				<span class="project-teaser-body">
					<span class="project-teaser-kicker">PROJECT IDEA<span>その先に考えていること</span></span>
					<strong>AIで残す、安芸高田の記憶</strong>
					<span class="project-teaser-text"
						>昔の話を聞く。AIで描く。みんなで未来に残す。地域の思い出話を、世代を越えてマンガや短い動画にする構想です。</span
					>
					<span class="project-teaser-link">特設ページを見る <span aria-hidden="true">→</span></span
					>
				</span>
			</a>
		</div>
	</section>

	<!-- Values -->
	<section id="values" class="section section-tint" aria-labelledby="values-title">
		<div class="container">
			<div class="sec-head" data-reveal>
				<p class="sec-label">OUR VALUES<span>大切にしたいこと</span></p>
			</div>
			<div class="split split-head">
				<h2 id="values-title" class="display" data-reveal>
					正解を教わる場所ではなく、<wbr />一緒に<wbr />発見していく場所。
				</h2>
				<p class="sec-aside" data-reveal="100">
					あきたかたAI
					Labで大切にしたい、5つの姿勢です。教える人・教わる人に分かれず、全員が試す側として参加します。
				</p>
			</div>
			<ol class="values-list">
				{#each values as value, i (value.number)}
					<li class={`value tone-${value.tone}`} data-reveal={i * 70}>
						<span class="value-num">{value.number}</span>
						<h3>{value.title}</h3>
						<p>{value.text}</p>
					</li>
				{/each}
			</ol>
		</div>
	</section>

	<!-- Organizer -->
	<section id="profile" class="section" aria-labelledby="profile-title">
		<div class="container">
			<div class="sec-head" data-reveal>
				<p class="sec-label">ORGANIZER<span>主催者について</span></p>
			</div>
			<div class="profile-grid">
				<figure class="profile-visual" data-reveal>
					<img
						src="/images/organizer.webp"
						width="357"
						height="357"
						alt="小林崇文。ノートパソコンを前に、頬に手を当てて笑顔で座っている"
						loading="lazy"
					/>
					<figcaption>
						AIを、地域でもっと身近に、<br />もっと面白く。<br /><span class="marker"
							>一緒にやってみましょう！</span
						>
					</figcaption>
				</figure>
				<div class="profile-copy" data-reveal="120">
					<h2 id="profile-title" class="profile-name">
						小林 崇文<small>こばやし たかふみ</small>
					</h2>
					<p class="profile-role">あきたかたAI Lab 主催</p>
					<SocialLinks class="profile-links" organizer />
					<div class="body-copy">
						<p>
							これまで民間企業でのIT・デジタル分野の仕事や、国の行政機関でのプロジェクト推進に携わってきました。個人でもNPOなどのIT活用支援を行ってきました。2026年3月から安芸高田市に単身赴任し、この町でのご縁をきっかけに、このLabを始めます。
						</p>
						<p>
							AIの先生として教えるというより、私自身も皆さんと一緒に試して、発見していきたいと思っています。
						</p>
					</div>
					<ul class="history">
						{#each organizerHistory as item (item)}
							<li>{item}</li>
						{/each}
					</ul>
					<p class="notice notice-quiet">
						<span aria-hidden="true">i</span>
						<span
							>あきたかたAI Labは個人活動であり、安芸高田市の公式事業・イベントではありません。</span
						>
					</p>
				</div>
			</div>
		</div>
	</section>

	<!-- Materials -->
	<section id="materials" class="section section-tint" aria-labelledby="materials-title">
		<div class="container">
			<div class="sec-head" data-reveal>
				<p class="sec-label">MATERIALS<span>資料</span></p>
			</div>
			<div class="split split-head">
				<h2 id="materials-title" class="display" data-reveal>
					Labの構想を、<wbr />スライドで<wbr />見てみる。
				</h2>
				<p class="sec-aside" data-reveal="100">
					あきたかたAI
					Labを始めるにあたってまとめた企画案、その先の活動として考えている構想アイデア「AIで残す、安芸高田の記憶」、第2回・第1回のチラシです。矢印キーやスワイプでめくれます。
				</p>
			</div>
			<div class="deck-tabs" role="tablist" aria-label="資料の切り替え" data-reveal>
				{#each decks as d (d.id)}
					<button
						type="button"
						role="tab"
						id={`deck-tab-${d.id}`}
						aria-selected={d.id === deckId}
						aria-controls="deck-panel"
						onclick={() => (deckId = d.id)}
					>
						{d.label}<span>{d.slides.length}</span>
					</button>
				{/each}
			</div>
			<div id="deck-panel" role="tabpanel" aria-labelledby={`deck-tab-${deck.id}`} data-reveal="80">
				{#key deck.id}
					<SlideViewer slides={deck.slides} ratio={deck.ratio} title={deck.title} />
				{/key}
			</div>
			{#if deck.id === 'memory'}
				<p class="deck-more">
					<a class="line-link" href={resolve('/memory')}
						>この構想を特設ページで読む <span aria-hidden="true">→</span></a
					>
				</p>
			{/if}
		</div>
	</section>

	<!-- Links -->
	<section id="links" class="section" aria-labelledby="links-title">
		<div class="container">
			<div class="sec-head" data-reveal>
				<p class="sec-label">LINKS<span>関連リンク</span></p>
			</div>
			<div class="split split-head">
				<h2 id="links-title" class="display" data-reveal>もっと知りたい人へ。</h2>
				<p class="sec-aside" data-reveal="100">
					AIやITの活用について、主催者が発信しているサイトです。Labで試すことのヒントにもなれば。
				</p>
			</div>
			<ul class="link-cards">
				{#each relatedLinks as link, i (link.url)}
					<li data-reveal={(i % 3) * 90}>
						<a href={link.url} target="_blank" rel="external noopener noreferrer">
							<div class="link-card-media">
								<img src={link.image} alt="" width="800" height="420" loading="lazy" />
							</div>
							<div class="link-card-body">
								<p class="link-card-label">{link.label}</p>
								<h3>{link.title}</h3>
								<p class="link-card-desc">{link.description}</p>
								<p class="link-card-url">
									{new URL(link.url).hostname}<span aria-hidden="true">↗</span>
								</p>
							</div>
						</a>
					</li>
				{/each}
			</ul>
		</div>
	</section>

	<!-- Community -->
	<section id="community" class="section section-tint" aria-labelledby="community-title">
		<div class="container">
			<div class="sec-head" data-reveal>
				<p class="sec-label">COMMUNITY<span>コミュニティ・SNS</span></p>
			</div>
			<div class="community-grid">
				<div class="community-main">
					<div class="community-icon" data-reveal aria-hidden="true">
						<svg viewBox={socialIcons.Discord.viewBox}>
							{#each socialIcons.Discord.paths as d (d)}
								<path {d} />
							{/each}
						</svg>
					</div>
					<h2 id="community-title" class="display" data-reveal="80">
						Labの日も、<wbr />そうでない日も。
					</h2>
					<p class="sec-aside" data-reveal="140">
						メンバーがふだんから気軽にやりとりできるよう、Discordのサーバーを用意しました。イベントのあいだの「やってみた」も、ここで共有しましょう。
					</p>
					<div class="community-actions" data-reveal="200">
						<a
							class="button button-discord"
							href={discord.url}
							target="_blank"
							rel="external noopener noreferrer"
						>
							Discordに参加を申請する <span aria-hidden="true">↗</span>
						</a>
						<p class="notice notice-quiet">
							<span aria-hidden="true">i</span>
							<span
								><strong>参加は申請制です。</strong
								>リンクから申請していただき、主催者が確認したうえで参加できるようになります。参加は希望者のみ・無料で、Discordのアカウントが必要です。</span
							>
						</p>
					</div>
				</div>
				<ol class="community-uses">
					{#each discord.uses as use, i (use.title)}
						<li data-reveal={i * 80}>
							<span class="community-num">{String(i + 1).padStart(2, '0')}</span>
							<div>
								<h3>{use.title}</h3>
								<p>{use.body}</p>
							</div>
						</li>
					{/each}
				</ol>
			</div>
			{#if labSocialLinks.length}
				<section class="follow" aria-labelledby="follow-title">
					<div class="follow-head" data-reveal>
						<p class="follow-kicker">FOLLOW US</p>
						<h3 id="follow-title">活動のようすは、SNSでも。</h3>
						<p>
							Discordに参加していなくても、InstagramとFacebookページで、Labのお知らせや当日のようすを見られます。フォローして、気軽にのぞいてみてください。
						</p>
					</div>
					<ul class="follow-cards">
						{#each labSocialLinks as link, i (link.label)}
							{@const icon = socialIcons[link.label]}
							<li data-reveal={80 + i * 80}>
								<a
									class="follow-card follow-card-{link.label.toLowerCase()}"
									href={link.url}
									target="_blank"
									rel="external noopener noreferrer"
								>
									<span class="follow-icon" aria-hidden="true">
										<svg viewBox={icon.viewBox}>
											{#each icon.paths as d (d)}
												<path {d} />
											{/each}
										</svg>
									</span>
									<span class="follow-text">
										<strong>{link.name}</strong>
										<span class="follow-handle">{link.handle}</span>
										<span class="follow-body">{link.body}</span>
									</span>
									<span class="follow-go">フォローする <span aria-hidden="true">↗</span></span>
								</a>
							</li>
						{/each}
					</ul>
				</section>
			{/if}
		</div>
	</section>

	<!-- Archive -->
	<section class="section section-compact" aria-label="活動の記録とナレッジ">
		<div class="container">
			<div class="archive-grid">
				<article id="lab-log" class="archive" data-reveal>
					<p class="sec-label">LAB LOG<span>活動の記録</span></p>
					<h2>試したことを、記録する。</h2>
					<p>
						やったこと、使ったAI、分かったこと、次に試したいこと。成功も失敗も、地域の実験ノートとして残していきます。
					</p>
					{#if labLogs.length > 0}
						<ul class="archive-list">
							{#each labLogs.slice(0, 3) as log (log.slug)}
								<li>
									<a href={resolve('/log/[slug]', { slug: log.slug })}>
										<time datetime={log.date}>{log.dateLabel}</time>
										<span>{log.title}</span>
									</a>
								</li>
							{/each}
						</ul>
					{:else}
						<span class="archive-status">第1回の開催後から公開します</span>
					{/if}
				</article>
				<article id="knowledge" class="archive" data-reveal="100">
					<p class="sec-label">KNOWLEDGE<span>ナレッジ</span></p>
					<h2>分かったことを、次の人へ。</h2>
					<p>
						AIの使い方やプロンプト、地域で気づいたことを、初めての人にも伝わる形で少しずつまとめます。
					</p>
					<span class="archive-status">記事は活動に合わせて追加します</span>
				</article>
			</div>
		</div>
	</section>

	<!-- Join -->
	<section id="join" class="join" aria-labelledby="join-title">
		<div class="join-inner container">
			<p class="sec-label" data-reveal>YOUR IDEA MAKES THE NEXT LAB</p>
			<h2 id="join-title" data-reveal="80">
				あなたなら、AIで<br /><span class="marker">何をやってみたい</span>ですか？
			</h2>
			<p class="join-lead" data-reveal="160">
				「ちょっと気になる」くらいからで大丈夫。見学だけでも大歓迎です。<br />{event.status ===
				'planning'
					? '次のLab'
					: `${eventOrdinal(event.number)}のLab`}で、一緒に話してみませんか。
			</p>
			<div class="join-actions" data-reveal="220">
				<a
					class="button button-dark button-large"
					href={cta.href}
					target="_blank"
					rel="external noopener noreferrer"
				>
					{cta.isRegistration ? `${eventOrdinal(event.number)}に参加する` : cta.label}
					<span aria-hidden="true">↗</span>
				</a>
				<p>
					{event.status !== 'planning'
						? `${event.date} ${event.startTime}–${event.endTime} ／ ${event.venue}`
						: event.schedule
							? `${event.schedule.date} ${event.schedule.startTime}–${event.schedule.endTime} ／ ${event.schedule.venue}`
							: event.note}
				</p>
			</div>
		</div>
		<img
			class="join-photo"
			src="/images/school-sketch-2048.webp"
			srcset="/images/school-sketch-1024.webp 1024w, /images/school-sketch-2048.webp 2048w"
			sizes="100vw"
			width="2048"
			height="768"
			alt="水彩スケッチ：緑の山々を背に、赤い屋根の木造校舎と広い校庭、手前にラベンダーが咲く風景"
			loading="lazy"
		/>
	</section>
</main>

<SiteFooter />
