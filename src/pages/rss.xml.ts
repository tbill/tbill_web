import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getPosts } from '../data/posts';
import { profile } from '../data/profile';

export async function GET(context: APIContext) {
  const posts = await getPosts();
  return rss({
    title: `${profile.name}: network engineering notes`,
    description: profile.intro,
    site: context.site!,
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.pubDate,
      categories: post.data.tags,
      link: `/blog/${post.id}/`,
    })),
  });
}
