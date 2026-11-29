<script lang="ts">
	import { discord, labSocialLinks, organizerLinks } from '#lib/data/site.js';
	import { socialIcons } from '#lib/data/social-icons.js';

	// organizer: 主催者個人のSNS（X・LinkedIn・GitHub）も並べる。本人のアカウントなので rel="me" を付ける
	// community: Labの Discord（申請制）も並べる
	let {
		class: className = '',
		organizer = false,
		community = false
	}: { class?: string; organizer?: boolean; community?: boolean } = $props();

	const links = $derived([
		...labSocialLinks.map((link) => ({ ...link, name: `あきたかたAI Labの${link.name}`, rel: '' })),
		...(organizer
			? organizerLinks.map((link) => ({ ...link, name: `小林崇文の${link.label}`, rel: 'me' }))
			: []),
		...(community
			? [{ label: 'Discord', name: 'Discordコミュニティ（申請制）', url: discord.url, rel: '' }]
			: [])
	]);
</script>

{#if links.length}
	<ul
		class={['social-links', className]}
		aria-label={organizer ? 'あきたかたAI Labと小林崇文のSNS' : 'あきたかたAI LabのSNS'}
	>
		{#each links as link (link.label)}
			{@const icon = socialIcons[link.label]}
			<li>
				<a
					href={link.url}
					target="_blank"
					rel="external noopener noreferrer {link.rel}"
					aria-label={`${link.name}（新しいタブで開きます）`}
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
			</li>
		{/each}
	</ul>
{/if}
