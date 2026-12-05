<script lang="ts">
	import { onMount } from 'svelte';
	import { page } from '$app/state';
	import { resolve } from '$app/paths';
	import SiteHeader from '#lib/components/SiteHeader.svelte';
	import SiteFooter from '#lib/components/SiteFooter.svelte';
	import { contactEmail, discord, labSocialLinks } from '#lib/data/site.js';
	import {
		memoryChapters,
		memoryComparison,
		memoryCycle,
		memoryEntries,
		memoryFutures,
		memoryPillars,
		memoryRoles,
		memorySteps,
		memoryThemes,
		memoryValues,
		memoryWorks
	} from '#lib/data/memory.js';
	import { initReveal } from '#lib/reveal.js';

	const title = 'AIで残す、安芸高田の記憶';
	const description =
		'昔の話を聞く。AIで描く。みんなで未来に残す。地域の思い出話を、世代を越えてマンガや短い動画にする、あきたかたAI Labの構想アイデアです。';
	const ogImage = $derived(new URL('/images/memory/ogp.jpg', page.url.origin).href);
	const instagram = labSocialLinks.find((link) => link.label === 'Instagram');

	// 構想スライドの挿絵（資料欄と同じ画像）
	const slide = (n: string) => ({
		src: `/images/slides/memory-${n}.webp`,
		srcset: `/images/slides/memory-${n}-960.webp 960w, /images/slides/memory-${n}.webp 1920w`
	});

	onMount(() => initReveal());
</script>

<svelte:head>
	<title>{title} | あきたかたAI Lab</title>
	<meta name="description" content={description} />
	<meta property="og:title" content="{title} | あきたかたAI Lab" />
	<meta property="og:description" content={description} />
	<meta property="og:type" content="article" />
	<meta property="og:site_name" content="あきたかたAI Lab" />
	<meta property="og:locale" content="ja_JP" />
	<meta property="og:url" content={page.url.origin + page.url.pathname} />
	<meta property="og:image" content={ogImage} />
	<meta property="og:image:width" content="1200" />
	<meta property="og:image:height" content="670" />
	<meta name="twitter:card" content="summary_large_image" />
	<link
		rel="stylesheet"
		href="https://fonts.googleapis.com/css2?family=Shippori+Mincho:wght@500;600;700&display=swap"
	/>
</svelte:head>

<SiteHeader />
<main id="main" class="mem">
	<!-- Hero -->
	<header class="mem-hero">
		<div class="mem-hero-grid container">
			<div class="mem-hero-copy">
				<p class="mem-kicker" data-reveal>
					<span class="mem-mono">PROJECT IDEA</span><span>あきたかたAI Labの構想アイデア</span>
				</p>
				<h1 class="mem-title" data-reveal="80">
					AIで残す、<br />安芸高田の記憶
				</h1>
				<p class="mem-tagline" data-reveal="140">
					昔の話を聞く。<wbr />AIで描く。<wbr />みんなで未来に残す。
				</p>
				<p class="mem-lede" data-reveal="200">
					本や市誌には載らない、一人ひとりの暮らしの記憶。地域の思い出話を、世代を越えて一緒に聞き、AIを使ってマンガや短い動画にする。記録のためだけではなく、人と人が出会い直すための活動を考えています。
				</p>
			</div>
			<figure class="mem-hero-visual" data-reveal="120">
				<img
					{...slide('01')}
					sizes="(max-width: 900px) 100vw, 640px"
					width="1920"
					height="1072"
					alt="おばあさんと男の子がタブレットを囲んで笑い合っている水彩風のイラスト"
				/>
				<span class="mem-seal" aria-hidden="true">構想中</span>
			</figure>
		</div>
		<div class="container">
			<p class="mem-status" data-reveal="240">
				<span class="mem-mono">NOTE</span>
				まだ具体的な活動を始めていない構想段階です。決まった計画はなく、地域の皆さんと一緒に形にしていきたいと考えています。
			</p>
		</div>
	</header>

	<!-- Pillars + index -->
	<section class="mem-intro" aria-label="構想の3つの柱と目次">
		<div class="container">
			<ol class="mem-pillars">
				{#each memoryPillars as pillar, i (pillar.no)}
					<li data-reveal={i * 80}>
						<span class="mem-mono">{pillar.no}</span>
						<h2>{pillar.title}</h2>
						<p>{pillar.body}</p>
					</li>
				{/each}
			</ol>
			<nav class="mem-index" aria-label="このページの目次" data-reveal>
				<p class="mem-mono">CONTENTS</p>
				<ol>
					{#each memoryChapters as chapter (chapter.id)}
						<li>
							<a href="#{chapter.id}"><span>{chapter.no}</span>{chapter.label}</a>
						</li>
					{/each}
				</ol>
			</nav>
		</div>
	</section>

	<!-- 01 Background -->
	<section id="background" class="mem-section" aria-labelledby="background-title">
		<div class="mem-split container">
			<div class="mem-head" data-reveal>
				<p class="mem-chapter"><span>01</span>背景</p>
				<h2 id="background-title">このままでは、誰にも伝わらず消えてしまう記憶がある。</h2>
			</div>
			<div class="mem-prose" data-reveal="100">
				<p>
					安芸高田には、長く地域で暮らしてきた人だからこそ知っている、たくさんの記憶があります。こうした一人ひとりの体験や言い伝えは、必ずしも書籍や市誌などの公的な記録に残されているわけではありません。
				</p>
				<ul class="mem-themes" aria-label="たとえば、こんな記憶">
					{#each memoryThemes as theme (theme)}
						<li>{theme}</li>
					{/each}
				</ul>
				<p>
					一方、安芸高田では高齢化が進み、地域の昔の姿を知る人たちも年々少なくなっていきます。何気ない会話の中にある地域の歴史や知恵が、誰にも伝えられないまま失われていくかもしれません。
				</p>
				<blockquote class="mem-quote">「あの頃は、こうだったんよ」</blockquote>
				<p class="mem-strong">
					今、地域の人たちの中にある記憶を、次の世代へつなぐことはできないだろうか。それが、この構想の出発点です。
				</p>
			</div>
		</div>
	</section>

	<!-- 02 Concept -->
	<section id="concept" class="mem-section mem-tint" aria-labelledby="concept-title">
		<div class="mem-split container">
			<div class="mem-head" data-reveal>
				<p class="mem-chapter"><span>02</span>構想</p>
				<h2 id="concept-title">地域の記憶を、AIを使って「楽しく伝わる作品」に変える。</h2>
			</div>
			<div class="mem-prose" data-reveal="100">
				<p>
					地域の歴史を残すというと、市誌や郷土史、資料集、デジタルアーカイブなどを想像するかもしれません。もちろん、そうした記録には大切な役割があります。この活動では、少し違うアプローチを試してみたいと考えています。
				</p>
				<p class="mem-lines">
					<span>地域のお年寄りが、昔の話をする。</span>
					<span>若い世代が、その話を聞く。</span>
					<span>みんなでAIを使って、マンガや動画にする。</span>
				</p>
				<p>
					長い文章を読まなくても楽しめる。子どもたちが見て面白いと思える。家族や友人に見せたくなる。目指すのは、単に情報を蓄積することではなく、<strong
						>地域の記憶をきっかけに人が集まり、一緒に作品をつくり、その作品が次の世代へと伝わっていく活動</strong
					>です。
				</p>
			</div>
		</div>
		<div class="container" data-reveal="120">
			<div class="mem-table-wrap">
				<table class="mem-table">
					<caption>これまでの記録と、この構想の違い</caption>
					<thead>
						<tr>
							<th scope="col"><span class="sr-only">観点</span></th>
							<th scope="col">これまでの記録・アーカイブ</th>
							<th scope="col">この構想</th>
						</tr>
					</thead>
					<tbody>
						{#each memoryComparison as row (row.aspect)}
							<tr>
								<th scope="row">{row.aspect}</th>
								<td>{row.archive}</td>
								<td>{row.ours}</td>
							</tr>
						{/each}
					</tbody>
				</table>
			</div>
		</div>
	</section>

	<!-- 03 Value -->
	<section id="value" class="mem-section" aria-labelledby="value-title">
		<div class="container">
			<div class="mem-head mem-head-wide" data-reveal>
				<p class="mem-chapter"><span>03</span>核心</p>
				<h2 id="value-title">この企画の価値は、完成した作品だけにあるのではない。</h2>
			</div>
			<div class="mem-values">
				{#each memoryValues as value, i (value.no)}
					<article class="mem-value" data-reveal={i * 100}>
						<p class="mem-mono">VALUE {value.no}</p>
						<h3>{value.label}</h3>
						<p class="mem-value-tags">{value.title}</p>
						<p>{value.body}</p>
						<p class="mem-value-point">{value.point}</p>
					</article>
				{/each}
			</div>
			<div class="mem-cycle" data-reveal="120">
				<div class="mem-cycle-copy">
					<p class="mem-mono">AND IT CYCLES</p>
					<h3>そして、2つの価値は循環していく。</h3>
					<p>
						地域の記憶を残すことが目的であると同時に、残す過程そのものが地域の新しいつながりを生み出す。単なるデジタルアーカイブではなく、人と人がつながり続ける活動を目指します。
					</p>
				</div>
				<ol class="mem-cycle-steps">
					{#each memoryCycle as step, i (step)}
						<li><span class="mem-mono">{String(i + 1).padStart(2, '0')}</span>{step}</li>
					{/each}
				</ol>
			</div>
		</div>
	</section>

	<!-- 04 Roles -->
	<section id="roles" class="mem-section mem-tint" aria-labelledby="roles-title">
		<div class="container">
			<div class="mem-split mem-split-top">
				<div class="mem-head" data-reveal>
					<p class="mem-chapter"><span>04</span>参加</p>
					<h2 id="roles-title">AIを知らなくても、誰もが主役になれる。</h2>
				</div>
				<div class="mem-prose" data-reveal="100">
					<p>
						この活動で主役になるのは、AIではありません。主役は、地域の人たちと、その人たちが持っている記憶です。
					</p>
					<p class="mem-lines">
						<span>地域の記憶については、お年寄りが先生。</span>
						<span>AIやデジタルについては、若い世代が先生。</span>
					</p>
					<p>
						もちろん、年齢で役割を固定する必要はありません。AIに詳しい必要も、地域の歴史に詳しい必要もありません。それぞれが知っていること、得意なこと、興味のあることを持ち寄る場をつくりたいと考えています。
					</p>
				</div>
			</div>
			<ul class="mem-roles">
				{#each memoryRoles as role, i (role.title)}
					<li data-reveal={(i % 3) * 80}>
						<h3>{role.title}</h3>
						<p class="mem-role-need">{role.need}</p>
						<p>{role.body}</p>
					</li>
				{/each}
			</ul>
		</div>
	</section>

	<!-- 05 Works -->
	<section id="works" class="mem-section" aria-labelledby="works-title">
		<div class="container">
			<div class="mem-split mem-split-top">
				<div class="mem-head" data-reveal>
					<p class="mem-chapter"><span>05</span>表現</p>
					<h2 id="works-title">残すだけではなく、見たくなる・伝えたくなるものを。</h2>
				</div>
				<div class="mem-prose" data-reveal="100">
					<p>
						地域の記憶は、堅い文章や資料にする必要はありません。大きな歴史的出来事よりも、誰かの日常の思い出の方が、身近で面白いかもしれません。まずは4コママンガや1〜3分程度の短い動画など、つくる人にも見る人にも負担の少ない形から試してみます。
					</p>
				</div>
			</div>
			<figure class="mem-figure" data-reveal="80">
				<img
					{...slide('06')}
					sizes="(max-width: 1000px) 100vw, 1100px"
					width="1920"
					height="1072"
					loading="lazy"
					alt="「安芸高田むかし話」の作品イメージ。通学路の4コママンガ、昔のお祭りの動画、昔のお店の写真とイラストの比較"
				/>
				<figcaption>作品のイメージ（構想スライドより）</figcaption>
			</figure>
			<p class="mem-series-title" data-reveal>
				<span class="mem-mono">SERIES</span>「安芸高田むかし話」シリーズの例
			</p>
			<ol class="mem-works">
				{#each memoryWorks as work, i (work.title)}
					<li data-reveal={(i % 5) * 60}>
						<span class="mem-work-format">{work.format}</span>
						<h3>「{work.title}」</h3>
						<p>{work.body}</p>
					</li>
				{/each}
			</ol>
			<p class="mem-note-line" data-reveal>
				作品を見た人が、「そういえば、こんな話もあるよ」と語り始める。そんな広がりも期待しています。
			</p>
		</div>
	</section>

	<!-- 06 Steps -->
	<section id="steps" class="mem-section mem-tint" aria-labelledby="steps-title">
		<div class="mem-split container">
			<div class="mem-head mem-sticky" data-reveal>
				<p class="mem-chapter"><span>06</span>実践</p>
				<h2 id="steps-title">最初から大きなことをしない。まず、一つつくってみる。</h2>
				<p class="mem-head-sub">
					大規模なデジタルアーカイブや、地域全体を対象にした事業は考えていません。一人の思い出を聞いて、一つの作品にしてみる。そこから始めます。
				</p>
			</div>
			<div data-reveal="100">
				<ol class="mem-steps">
					{#each memorySteps as step (step.no)}
						<li class:is-important={step.important}>
							<span class="mem-step-no"><span class="mem-mono">STEP</span>{step.no}</span>
							<div>
								<h3>
									{step.title}{#if step.important}<span class="mem-step-flag">いちばん大切</span
										>{/if}
								</h3>
								<p>{step.body}</p>
							</div>
						</li>
					{/each}
				</ol>
				<aside class="mem-care" aria-label="大切にすること">
					<h3>AIの創作と、本人の記憶を分けて扱います</h3>
					<p>
						AIの生成内容が、実際の歴史や記憶を正しく再現しているとは限りません。そのため本人の確認を大切にし、記憶に基づく事実とAIによる創作・演出を区別します。録音・写真の使用や作品の公開についても、本人の意思を尊重します。そうしたことも含めて、AIの可能性と限界を体験しながら学んでいきます。
					</p>
				</aside>
			</div>
		</div>
	</section>

	<!-- 07 Future -->
	<section id="future" class="mem-section" aria-labelledby="future-title">
		<div class="container">
			<div class="mem-split mem-split-top">
				<div class="mem-head" data-reveal>
					<p class="mem-chapter"><span>07</span>発展</p>
					<h2 id="future-title">一つの作品が、次の誰かの「語りたい」を引き出す。</h2>
				</div>
				<div class="mem-prose" data-reveal="100">
					<p>
						「その場所なら、私も知っている」「昔はもっと違う風景だった」「うちにも古い写真がある」。作品を見た人の反応から、新たな記憶や参加者が集まっていくかもしれません。作品が増えていけば、将来はこんな展開も考えられます。
					</p>
				</div>
			</div>
			<ul class="mem-futures">
				{#each memoryFutures as future, i (future.title)}
					<li data-reveal={(i % 3) * 80}>
						<h3>{future.title}</h3>
						<p>{future.body}</p>
					</li>
				{/each}
			</ul>
			<p class="mem-note-line" data-reveal>
				ただし、最初からこうした仕組みの完成を目指すわけではありません。小さな作品が増え、小さな交流が増え、やがて地域の記憶が少しずつ積み重なっていく。そんな育ち方ができればと考えています。
			</p>
		</div>
	</section>

	<!-- 08 Together -->
	<section id="together" class="mem-section mem-together" aria-labelledby="together-title">
		<div class="mem-split container">
			<div class="mem-head" data-reveal>
				<p class="mem-chapter"><span>08</span>共創</p>
				<h2 id="together-title">この構想も、まだ実験中です。</h2>
				<p class="mem-head-sub">
					決まったやり方も、完成した計画もありません。だからこそ、地域の皆さんと一緒に考えていきたいと思っています。
				</p>
			</div>
			<div data-reveal="100">
				<p class="mem-entries-lead">こんな方と、できることから少しずつ。</p>
				<ul class="mem-entries">
					{#each memoryEntries as entry (entry)}
						<li>「{entry}」</li>
					{/each}
				</ul>
				<div class="mem-contact">
					<p>
						ひとつでも当てはまったら、気軽に声をかけてください。Labの会場で話しかけてもらうのも大歓迎です。
					</p>
					<div class="mem-contact-actions">
						<a class="button button-dark" href="mailto:{contactEmail}">
							メールで話してみる <span aria-hidden="true">→</span>
						</a>
						<a
							class="button mem-button-line"
							href={discord.url}
							target="_blank"
							rel="external noopener noreferrer"
						>
							Discordで話してみる <span aria-hidden="true">↗</span>
						</a>
						{#if instagram}
							<a
								class="button mem-button-line"
								href={instagram.url}
								target="_blank"
								rel="external noopener noreferrer"
							>
								Instagramで続報を見る <span aria-hidden="true">↗</span>
							</a>
						{/if}
					</div>
					<p class="mem-contact-mail">{contactEmail}</p>
				</div>
			</div>
		</div>
	</section>

	<!-- Epilogue -->
	<section class="mem-epilogue" aria-labelledby="epilogue-title">
		<div class="container">
			<p class="mem-mono" data-reveal>EPILOGUE</p>
			<h2 id="epilogue-title" class="mem-closing" data-reveal="80">
				残したいのは、<wbr />昔の記憶だけではありません。<br />記憶をきっかけに生まれる、<wbr
				/>新しい地域のつながりも<wbr />残していきたい。
			</h2>
			<div class="mem-mission" data-reveal="140">
				<p>
					あきたかたAI LabのMissionは、<strong>「AIを、地域の誰もが使える力にする。」</strong
					>地域の記憶を残すこと、地域の人たちをつなぐこと、AIの新しい可能性を一緒に見つけること。この3つを、一つの活動の中で実現できるかもしれません。
				</p>
			</div>
			<div class="mem-epilogue-links" data-reveal="180">
				<a class="line-link" href="{resolve('/')}#materials"
					>構想スライド（10枚）で見る <span aria-hidden="true">→</span></a
				>
				<a class="line-link" href={resolve('/')}
					>あきたかたAI Labのトップへ <span aria-hidden="true">→</span></a
				>
			</div>
			<p class="mem-disclaimer" data-reveal="200">
				※本構想は個人主催・非営利の地域コミュニティによる活動アイデアであり、安芸高田市の公式事業ではありません。
			</p>
		</div>
	</section>
</main>
<SiteFooter />

<style>
	/* 特設ページだけの配色：生成りの紙、墨、苔、朱 */
	.mem {
		--mem-paper: #f5f1e8;
		--mem-paper-2: #ece6d8;
		--mem-card: #fbf9f4;
		--mem-ink: #221f1a;
		--mem-ink-2: #4b463d;
		--mem-muted: #6f6a5f;
		--mem-line: #d8d0bf;
		--mem-moss: #4a5d46;
		--mem-cinnabar: #a43f2c;
		--mem-serif: 'Shippori Mincho', 'Hiragino Mincho ProN', 'Yu Mincho', serif;
		--mem-mono: var(--font-display);
		background: var(--mem-paper);
		color: var(--mem-ink);
	}
	.mem :global(.container) {
		max-width: 1180px;
	}
	/* 見出しを文節の途中で折り返さない（対応ブラウザのみ） */
	.mem-title,
	.mem-tagline,
	.mem-head h2,
	.mem-closing,
	.mem-cycle h3 {
		word-break: auto-phrase;
	}
	.mem-mono {
		color: var(--mem-moss);
		font-family: var(--mem-mono);
		font-size: 0.78rem;
		font-weight: 700;
		letter-spacing: 0.16em;
	}

	/* ---------- Hero ---------- */
	.mem-hero {
		padding-block: clamp(7rem, 12vw, 9.5rem) clamp(2.5rem, 5vw, 3.5rem);
		background:
			radial-gradient(ellipse at 85% 10%, rgba(214, 160, 120, 0.18), transparent 55%),
			radial-gradient(ellipse at 0% 100%, rgba(74, 93, 70, 0.1), transparent 50%), var(--mem-paper);
	}
	.mem-hero-grid {
		display: grid;
		grid-template-columns: minmax(0, 1fr) minmax(0, 1.05fr);
		gap: clamp(2rem, 5vw, 4.5rem);
		align-items: center;
	}
	.mem-kicker {
		display: flex;
		flex-wrap: wrap;
		gap: 0.4rem 0.9rem;
		align-items: baseline;
		margin: 0 0 1.5rem;
		color: var(--mem-ink-2);
		font-size: 0.85rem;
	}
	.mem-kicker .mem-mono {
		color: var(--mem-cinnabar);
	}
	.mem-title {
		margin: 0;
		font-family: var(--mem-serif);
		font-size: clamp(2.4rem, 5.6vw, 4.4rem);
		font-weight: 700;
		letter-spacing: 0.02em;
		line-height: 1.22;
	}
	.mem-tagline {
		margin: 1.4rem 0 0;
		color: var(--mem-moss);
		font-family: var(--mem-serif);
		font-size: clamp(1.1rem, 1.8vw, 1.35rem);
		font-weight: 600;
		letter-spacing: 0.06em;
	}
	.mem-lede {
		max-width: 34rem;
		margin: 1.75rem 0 0;
		color: var(--mem-ink-2);
		line-height: 2;
	}
	.mem-hero-visual {
		position: relative;
		margin: 0;
	}
	.mem-hero-visual img {
		display: block;
		width: 100%;
		height: auto;
		border-radius: 4px;
		box-shadow:
			0 1px 0 var(--mem-line),
			0 30px 60px -36px rgba(60, 40, 20, 0.45);
		transform: rotate(0.6deg);
	}
	.mem-seal {
		position: absolute;
		bottom: -1.1rem;
		left: -1.1rem;
		display: grid;
		width: 4.6rem;
		height: 4.6rem;
		place-items: center;
		border: 2px solid var(--mem-cinnabar);
		border-radius: 6px;
		background: rgba(251, 249, 244, 0.92);
		color: var(--mem-cinnabar);
		font-family: var(--mem-serif);
		font-size: 1.05rem;
		font-weight: 700;
		letter-spacing: 0.1em;
		writing-mode: vertical-rl;
		transform: rotate(-6deg);
	}
	.mem-status {
		display: flex;
		gap: 0.9rem;
		align-items: baseline;
		max-width: 52rem;
		margin: clamp(2.75rem, 5vw, 3.5rem) 0 0;
		padding: 0.95rem 1.2rem;
		border-left: 2px solid var(--mem-cinnabar);
		background: var(--mem-card);
		color: var(--mem-ink-2);
		font-size: 0.93rem;
		line-height: 1.8;
	}
	.mem-status .mem-mono {
		flex-shrink: 0;
		color: var(--mem-cinnabar);
	}

	/* ---------- Pillars & index ---------- */
	.mem-intro {
		padding-block: clamp(2.5rem, 5vw, 4rem);
		border-top: 1px solid var(--mem-line);
	}
	.mem-pillars {
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: 0;
		margin: 0;
		padding: 0;
		list-style: none;
	}
	.mem-pillars li {
		padding: 0.25rem clamp(1rem, 2.5vw, 2rem);
		border-left: 1px solid var(--mem-line);
	}
	.mem-pillars li:first-child {
		padding-left: 0;
		border-left: 0;
	}
	.mem-pillars h2 {
		margin: 0.5rem 0 0.6rem;
		font-family: var(--mem-serif);
		font-size: clamp(1.35rem, 2.2vw, 1.65rem);
		font-weight: 700;
	}
	.mem-pillars p {
		margin: 0;
		color: var(--mem-ink-2);
		font-size: 0.95rem;
		line-height: 1.85;
	}
	.mem-index {
		margin-top: clamp(2.5rem, 5vw, 3.5rem);
		padding-top: 1.5rem;
		border-top: 1px solid var(--mem-line);
	}
	.mem-index > p {
		margin: 0 0 0.9rem;
	}
	.mem-index ol {
		display: grid;
		grid-template-columns: repeat(4, minmax(0, 1fr));
		gap: 0.25rem 1.5rem;
		margin: 0;
		padding: 0;
		list-style: none;
	}
	.mem-index a {
		display: flex;
		gap: 0.7rem;
		align-items: baseline;
		padding: 0.55rem 0;
		border-bottom: 1px solid transparent;
		color: var(--mem-ink);
		font-size: 0.92rem;
		text-decoration: none;
		transition:
			border-color 0.2s ease,
			color 0.2s ease;
	}
	.mem-index a span {
		color: var(--mem-moss);
		font-family: var(--mem-mono);
		font-size: 0.8rem;
		font-weight: 700;
	}
	.mem-index a:hover {
		border-color: var(--mem-ink);
	}

	/* ---------- Sections ---------- */
	.mem-section {
		padding-block: clamp(4.5rem, 9vw, 7.5rem);
		border-top: 1px solid var(--mem-line);
		scroll-margin-top: 4rem;
	}
	.mem-tint {
		background: var(--mem-paper-2);
	}
	.mem-split {
		display: grid;
		grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.1fr);
		gap: clamp(2rem, 6vw, 6rem);
		align-items: start;
	}
	.mem-split-top {
		margin-bottom: clamp(2.5rem, 5vw, 3.5rem);
	}
	.mem-chapter {
		display: flex;
		gap: 0.8rem;
		align-items: baseline;
		margin: 0 0 1.1rem;
		color: var(--mem-ink-2);
		font-size: 0.85rem;
		font-weight: 700;
		letter-spacing: 0.08em;
	}
	.mem-chapter span {
		color: var(--mem-cinnabar);
		font-family: var(--mem-serif);
		font-size: 1.6rem;
		line-height: 1;
	}
	.mem-head h2 {
		margin: 0;
		font-family: var(--mem-serif);
		font-size: clamp(1.65rem, 3vw, 2.35rem);
		font-weight: 700;
		letter-spacing: 0.01em;
		line-height: 1.5;
	}
	.mem-head-wide {
		max-width: 46rem;
		margin-bottom: clamp(2.5rem, 5vw, 3.5rem);
	}
	.mem-head-sub {
		margin: 1.25rem 0 0;
		color: var(--mem-ink-2);
		line-height: 1.95;
	}
	.mem-sticky {
		position: sticky;
		top: 6rem;
	}
	.mem-prose {
		display: grid;
		gap: 1.25rem;
		color: var(--mem-ink-2);
		line-height: 2;
	}
	.mem-prose p {
		margin: 0;
	}
	.mem-prose strong,
	.mem-strong {
		color: var(--mem-ink);
		font-weight: 700;
	}
	.mem-lines {
		display: grid;
		gap: 0.2rem;
		padding-left: 1.2rem;
		border-left: 2px solid var(--mem-moss);
		color: var(--mem-ink);
		font-family: var(--mem-serif);
		font-size: clamp(1.05rem, 1.6vw, 1.2rem);
		font-weight: 600;
		line-height: 1.9;
	}
	.mem-quote {
		margin: 0.5rem 0;
		color: var(--mem-ink);
		font-family: var(--mem-serif);
		font-size: clamp(1.4rem, 2.6vw, 1.9rem);
		font-weight: 600;
		letter-spacing: 0.04em;
	}
	.mem-themes {
		display: flex;
		flex-wrap: wrap;
		gap: 0.5rem;
		margin: 0;
		padding: 0;
		list-style: none;
	}
	.mem-themes li {
		padding: 0.35rem 0.85rem;
		border: 1px solid var(--mem-line);
		border-radius: 999px;
		background: var(--mem-card);
		color: var(--mem-ink);
		font-size: 0.88rem;
		line-height: 1.6;
	}

	/* ---------- Comparison table ---------- */
	.mem-table-wrap {
		margin-top: clamp(2.5rem, 5vw, 3.5rem);
		overflow-x: auto;
	}
	.mem-table {
		width: 100%;
		min-width: 34rem;
		border-collapse: collapse;
		background: var(--mem-card);
		font-size: 0.95rem;
	}
	.mem-table caption {
		padding-bottom: 0.9rem;
		color: var(--mem-ink-2);
		font-size: 0.85rem;
		font-weight: 700;
		letter-spacing: 0.06em;
		text-align: left;
	}
	.mem-table th,
	.mem-table td {
		padding: 1rem 1.25rem;
		border-bottom: 1px solid var(--mem-line);
		line-height: 1.7;
		text-align: left;
		vertical-align: top;
	}
	.mem-table thead th {
		border-bottom: 1px solid var(--mem-ink);
		color: var(--mem-muted);
		font-size: 0.82rem;
		font-weight: 700;
	}
	.mem-table thead th:last-child {
		color: var(--mem-moss);
	}
	.mem-table tbody th {
		width: 6.5rem;
		color: var(--mem-ink);
		font-weight: 700;
	}
	.mem-table td {
		color: var(--mem-muted);
	}
	.mem-table td:last-child {
		color: var(--mem-ink);
		font-weight: 600;
	}

	/* ---------- Values & cycle ---------- */
	.mem-values {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: clamp(1rem, 2.5vw, 1.75rem);
	}
	.mem-value {
		padding: clamp(1.5rem, 3vw, 2.25rem);
		border-top: 3px solid var(--mem-moss);
		background: var(--mem-card);
	}
	.mem-value:nth-child(2) {
		border-top-color: var(--mem-cinnabar);
	}
	.mem-value:nth-child(2) .mem-mono {
		color: var(--mem-cinnabar);
	}
	.mem-value h3 {
		margin: 0.6rem 0 0.4rem;
		font-family: var(--mem-serif);
		font-size: clamp(1.3rem, 2.2vw, 1.6rem);
		font-weight: 700;
	}
	.mem-value-tags {
		margin: 0 0 1rem;
		color: var(--mem-moss);
		font-size: 0.9rem;
		font-weight: 700;
		line-height: 1.7;
	}
	.mem-value p {
		color: var(--mem-ink-2);
		line-height: 1.95;
	}
	.mem-value .mem-value-point {
		margin: 1.1rem 0 0;
		padding-top: 1rem;
		border-top: 1px dashed var(--mem-line);
		color: var(--mem-ink);
		font-weight: 700;
	}
	.mem-cycle {
		display: grid;
		grid-template-columns: minmax(0, 0.85fr) minmax(0, 1.15fr);
		gap: clamp(1.5rem, 5vw, 4rem);
		align-items: center;
		margin-top: clamp(1rem, 2.5vw, 1.75rem);
		padding: clamp(1.5rem, 3.5vw, 2.75rem);
		border-radius: 4px;
		background: var(--mem-ink);
		color: #f3eee3;
	}
	.mem-cycle .mem-mono {
		color: #c9b98f;
	}
	.mem-cycle h3 {
		margin: 0.6rem 0 0.9rem;
		font-family: var(--mem-serif);
		font-size: clamp(1.35rem, 2.4vw, 1.75rem);
		font-weight: 700;
		line-height: 1.5;
	}
	.mem-cycle-copy p:last-child {
		margin: 0;
		color: #d7d0c2;
		line-height: 1.95;
	}
	.mem-cycle-steps {
		position: relative;
		display: grid;
		gap: 0.55rem;
		margin: 0;
		padding: 0;
		list-style: none;
		counter-reset: none;
	}
	.mem-cycle-steps li {
		display: flex;
		gap: 1rem;
		align-items: center;
		padding: 0.85rem 1.1rem;
		border: 1px solid rgba(243, 238, 227, 0.16);
		border-radius: 4px;
		font-weight: 600;
	}
	.mem-cycle-steps li .mem-mono {
		color: #c9b98f;
	}
	.mem-cycle-steps li:last-child::after {
		margin-left: auto;
		color: #c9b98f;
		font-size: 0.82rem;
		font-weight: 500;
		content: '↺ 01へ';
	}

	/* ---------- Roles ---------- */
	.mem-roles {
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: 1px;
		margin: 0;
		padding: 0;
		border: 1px solid var(--mem-line);
		background: var(--mem-line);
		list-style: none;
	}
	.mem-roles li {
		padding: clamp(1.25rem, 2.5vw, 1.75rem);
		background: var(--mem-card);
	}
	.mem-roles h3 {
		margin: 0;
		font-family: var(--mem-serif);
		font-size: 1.2rem;
		font-weight: 700;
	}
	.mem-role-need {
		display: inline-block;
		margin: 0.6rem 0 0.8rem;
		padding: 0.15rem 0.6rem;
		border: 1px solid var(--mem-moss);
		border-radius: 999px;
		color: var(--mem-moss);
		font-size: 0.78rem;
		font-weight: 700;
	}
	.mem-roles li > p:last-child {
		margin: 0;
		color: var(--mem-ink-2);
		font-size: 0.93rem;
		line-height: 1.85;
	}

	/* ---------- Works ---------- */
	.mem-figure {
		margin: 0;
	}
	.mem-figure img {
		display: block;
		width: 100%;
		height: auto;
		border-radius: 4px;
		box-shadow: 0 24px 50px -34px rgba(60, 40, 20, 0.45);
	}
	.mem-figure figcaption {
		margin-top: 0.75rem;
		color: var(--mem-muted);
		font-size: 0.82rem;
	}
	.mem-series-title {
		display: flex;
		gap: 0.9rem;
		align-items: baseline;
		margin: clamp(2.5rem, 5vw, 3.5rem) 0 1.1rem;
		font-family: var(--mem-serif);
		font-size: 1.2rem;
		font-weight: 700;
	}
	.mem-works {
		display: grid;
		grid-template-columns: repeat(5, minmax(0, 1fr));
		gap: 0.75rem;
		margin: 0;
		padding: 0;
		list-style: none;
	}
	.mem-works li {
		padding: 1.2rem 1.1rem 1.3rem;
		border-top: 2px solid var(--mem-ink);
		background: var(--mem-card);
	}
	.mem-work-format {
		color: var(--mem-cinnabar);
		font-size: 0.78rem;
		font-weight: 700;
		letter-spacing: 0.06em;
	}
	.mem-works h3 {
		margin: 0.5rem 0 0.5rem;
		font-family: var(--mem-serif);
		font-size: 1.05rem;
		font-weight: 700;
		line-height: 1.55;
	}
	.mem-works p {
		margin: 0;
		color: var(--mem-ink-2);
		font-size: 0.88rem;
		line-height: 1.75;
	}
	.mem-note-line {
		max-width: 46rem;
		margin: clamp(2rem, 4vw, 2.75rem) 0 0;
		color: var(--mem-ink-2);
		font-family: var(--mem-serif);
		font-size: 1.08rem;
		font-weight: 600;
		line-height: 1.95;
	}

	/* ---------- Steps ---------- */
	.mem-steps {
		margin: 0;
		padding: 0;
		list-style: none;
	}
	.mem-steps li {
		position: relative;
		display: grid;
		grid-template-columns: 4.5rem minmax(0, 1fr);
		gap: 1.25rem;
		padding: 1.4rem 0;
		border-bottom: 1px solid var(--mem-line);
	}
	.mem-steps li:first-child {
		border-top: 1px solid var(--mem-ink);
	}
	.mem-step-no {
		display: grid;
		align-content: start;
		color: var(--mem-ink);
		font-family: var(--mem-serif);
		font-size: 2.2rem;
		font-weight: 700;
		line-height: 1;
	}
	.mem-step-no .mem-mono {
		margin-bottom: 0.35rem;
		font-size: 0.68rem;
	}
	.mem-steps h3 {
		display: flex;
		flex-wrap: wrap;
		gap: 0.4rem 0.8rem;
		align-items: center;
		margin: 0.15rem 0 0.4rem;
		font-family: var(--mem-serif);
		font-size: 1.25rem;
		font-weight: 700;
	}
	.mem-steps p {
		margin: 0;
		color: var(--mem-ink-2);
		line-height: 1.9;
	}
	.mem-steps li.is-important {
		margin-inline: -1.25rem;
		padding-inline: 1.25rem;
		border-bottom-color: transparent;
		background: var(--mem-card);
		box-shadow: inset 3px 0 0 var(--mem-cinnabar);
	}
	.mem-steps li.is-important .mem-step-no,
	.mem-steps li.is-important .mem-step-no .mem-mono {
		color: var(--mem-cinnabar);
	}
	.mem-step-flag {
		padding: 0.1rem 0.55rem;
		border-radius: 3px;
		background: var(--mem-cinnabar);
		color: #fff;
		font-family: var(--font-sans);
		font-size: 0.72rem;
		font-weight: 700;
		letter-spacing: 0.06em;
	}
	.mem-care {
		margin-top: 1.75rem;
		padding: 1.4rem 1.5rem;
		border: 1px solid var(--mem-line);
		border-left: 3px solid var(--mem-cinnabar);
		background: var(--mem-paper);
	}
	.mem-care h3 {
		margin: 0 0 0.6rem;
		font-size: 1rem;
		font-weight: 700;
	}
	.mem-care p {
		margin: 0;
		color: var(--mem-ink-2);
		font-size: 0.93rem;
		line-height: 1.9;
	}

	/* ---------- Futures ---------- */
	.mem-futures {
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: 0 clamp(1.5rem, 3vw, 2.5rem);
		margin: 0;
		padding: 0;
		list-style: none;
		counter-reset: future;
	}
	.mem-futures li {
		padding: 1.3rem 0;
		border-top: 1px solid var(--mem-line);
		counter-increment: future;
	}
	.mem-futures h3 {
		display: flex;
		gap: 0.7rem;
		margin: 0 0 0.4rem;
		font-size: 1.02rem;
		font-weight: 700;
		line-height: 1.6;
	}
	.mem-futures h3::before {
		color: var(--mem-moss);
		font-family: var(--mem-mono);
		font-size: 0.8rem;
		line-height: 2;
		content: counter(future, decimal-leading-zero);
	}
	.mem-futures p {
		margin: 0;
		padding-left: 1.6rem;
		color: var(--mem-ink-2);
		font-size: 0.92rem;
		line-height: 1.8;
	}

	/* ---------- Together ---------- */
	.mem-together {
		background: var(--mem-paper-2);
	}
	.mem-entries-lead {
		margin: 0 0 1rem;
		font-family: var(--mem-serif);
		font-size: 1.15rem;
		font-weight: 700;
	}
	.mem-entries {
		display: flex;
		flex-wrap: wrap;
		gap: 0.6rem;
		margin: 0;
		padding: 0;
		list-style: none;
	}
	.mem-entries li {
		padding: 0.55rem 0.95rem;
		border-radius: 3px;
		background: var(--mem-card);
		box-shadow: 0 1px 0 var(--mem-line);
		font-size: 0.93rem;
		font-weight: 600;
	}
	.mem-entries li:nth-child(3n + 1) {
		transform: rotate(-0.8deg);
	}
	.mem-entries li:nth-child(3n + 2) {
		transform: rotate(0.6deg);
	}
	.mem-contact {
		margin-top: 2rem;
		padding-top: 1.75rem;
		border-top: 1px solid var(--mem-line);
	}
	.mem-contact > p:first-child {
		margin: 0 0 1.25rem;
		color: var(--mem-ink-2);
		line-height: 1.9;
	}
	.mem-contact-actions {
		display: flex;
		flex-wrap: wrap;
		gap: 0.75rem;
	}
	.mem-button-line {
		border: 1px solid var(--mem-ink);
		color: var(--mem-ink);
	}
	.mem-button-line:hover {
		background: var(--mem-ink);
		color: #fff;
	}
	.mem-contact-mail {
		margin: 1rem 0 0;
		color: var(--mem-muted);
		font-size: 0.85rem;
		overflow-wrap: anywhere;
	}

	/* ---------- Epilogue ---------- */
	.mem-epilogue {
		padding-block: clamp(5rem, 10vw, 8rem);
		border-top: 1px solid var(--mem-line);
	}
	.mem-closing {
		max-width: 58rem;
		margin: 1rem 0 0;
		font-family: var(--mem-serif);
		font-size: clamp(1.6rem, 3.4vw, 2.6rem);
		font-weight: 700;
		line-height: 1.65;
	}
	.mem-mission {
		max-width: 46rem;
		margin-top: 2rem;
		color: var(--mem-ink-2);
		line-height: 2;
	}
	.mem-mission p {
		margin: 0;
	}
	.mem-mission strong {
		color: var(--mem-ink);
	}
	.mem-epilogue-links {
		display: flex;
		flex-wrap: wrap;
		gap: 1rem 2.5rem;
		margin-top: 2.5rem;
	}
	.mem-disclaimer {
		margin: 3rem 0 0;
		color: var(--mem-muted);
		font-size: 0.82rem;
		line-height: 1.8;
	}

	/* ---------- Responsive ---------- */
	@media (max-width: 1000px) {
		.mem-works {
			grid-template-columns: repeat(3, minmax(0, 1fr));
		}
		.mem-index ol {
			grid-template-columns: repeat(2, minmax(0, 1fr));
		}
	}
	@media (max-width: 900px) {
		.mem-hero-grid,
		.mem-split,
		.mem-cycle {
			grid-template-columns: minmax(0, 1fr);
		}
		.mem-sticky {
			position: static;
		}
		.mem-roles,
		.mem-futures {
			grid-template-columns: repeat(2, minmax(0, 1fr));
		}
		.mem-values {
			grid-template-columns: minmax(0, 1fr);
		}
	}
	@media (max-width: 640px) {
		.mem-pillars {
			grid-template-columns: minmax(0, 1fr);
			gap: 1.5rem;
		}
		.mem-pillars li {
			padding: 0 0 0 1rem;
			border-left: 2px solid var(--mem-line);
		}
		.mem-pillars li:first-child {
			padding-left: 1rem;
			border-left: 2px solid var(--mem-line);
		}
		.mem-index ol,
		.mem-roles,
		.mem-futures,
		.mem-works {
			grid-template-columns: minmax(0, 1fr);
		}
		.mem-status {
			flex-direction: column;
			gap: 0.3rem;
		}
		.mem-seal {
			left: auto;
			right: 0.75rem;
			width: 3.8rem;
			height: 3.8rem;
			font-size: 0.9rem;
		}
		.mem-steps li {
			grid-template-columns: 3.25rem minmax(0, 1fr);
			gap: 0.9rem;
		}
		.mem-steps li.is-important {
			margin-inline: -1rem;
			padding-inline: 1rem;
		}
		.mem-contact-actions .button {
			width: 100%;
		}
	}
</style>
