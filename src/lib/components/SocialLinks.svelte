<script lang="ts">
	import { contactEmail, discord, labSocialLinks, organizerLinks } from '#lib/data/site.js';
	import { socialIcons } from '#lib/data/social-icons.js';

	// organizer: 主催者個人のSNS（X・LinkedIn・GitHub）だけを並べる。本人のアカウントなので rel="me" を付ける。
	//   LabのInstagram・Facebookはプロフィールのすぐ下のSNSカードで目立たせているので、ここでは出さない
	// community: Labの Discord（申請制）と、お問い合わせのメールも並べる
	let {
		class: className = '',
		organizer = false,
		community = false
	}: { class?: string; organizer?: boolean; community?: boolean } = $props();

	const links = $derived([
		...(organizer
			? organizerLinks.map((link) => ({ ...link, name: `小林崇文の${link.label}`, rel: 'me' }))
			: labSocialLinks.map((link) => ({
					...link,
					name: `あきたかたAI Labの${link.name}`,
					rel: ''
				}))),
		...(community
			? [
					{ label: 'Discord', name: 'Discordコミュニティ（申請制）', url: discord.url, rel: '' },
					{
						label: 'Mail',
						name: `メールでお問い合わせ（${contactEmail}）`,
						url: `mailto:${contactEmail}`,
						rel: ''
					}
				]
			: [])
	]);
</script>

{#if links.length}
	<ul
		class={['social-links', className]}
		aria-label={organizer
			? '小林崇文のSNS'
			: community
				? 'あきたかたAI LabのSNSとお問い合わせ'
				: 'あきたかたAI LabのSNS'}
	>
		{#each links as link (link.label)}
			{@const icon = socialIcons[link.label]}
			<!-- メールはメールソフトを開くだけなので、新しいタブにはしない -->
			{@const isMail = link.url.startsWith('mailto:')}
			<li>
				<!-- 外部サイトと mailto だけなので resolve() は不要 -->
				<!-- eslint-disable svelte/no-navigation-without-resolve -->
				<a
					href={link.url}
					target={isMail ? undefined : '_blank'}
					rel={isMail ? undefined : `external noopener noreferrer ${link.rel}`.trim()}
					aria-label={isMail ? link.name : `${link.name}（新しいタブで開きます）`}
					title={link.name}
				>
					<svg
						viewBox={icon.viewBox}
						style:--icon-size={icon.size ? `${icon.size}px` : undefined}
						aria-hidden="true"
					>
						{#each icon.paths as d (d)}
							<path {d} />
						{/each}
					</svg>
				</a>
				<!-- eslint-enable svelte/no-navigation-without-resolve -->
			</li>
		{/each}
	</ul>
{/if}
