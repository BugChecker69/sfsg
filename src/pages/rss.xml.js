import { getCollection } from 'astro:content';
import rss from '@astrojs/rss';
import { SITE_DESCRIPTION, SITE_TITLE } from '../consts';

export async function GET(context) {
	const posts = (await getCollection('blog')).sort(
		(a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf()
	);
	// GitHub Pages では /sfsg/ の下で公開されるため、リンクにも含める
	const base = new URL(import.meta.env.BASE_URL, context.site);
	return rss({
		title: SITE_TITLE,
		description: SITE_DESCRIPTION,
		site: base.href,
		items: posts.map((post) => ({
			...post.data,
			link: new URL(`blog/${post.id}/`, base).href,
		})),
	});
}
