import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getEntrySlug, getLocalizedPath, getUI } from '../../i18n/utils';
import { getBlogPosts } from '../../lib/content';

export async function GET(context: APIContext) {
  const t = getUI('en');
  const posts = await getBlogPosts('en');

  return rss({
    title: `${t.site.title} — ${t.blog.title}`,
    description: t.blog.subtitle,
    site: context.site ?? new URL('https://diego-contreras-jimenez.github.io'),
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.pubDate,
      link: getLocalizedPath('en', 'blog', getEntrySlug(post.id)),
    })),
    customData: '<language>en-us</language>',
  });
}
