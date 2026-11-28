import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import { site } from '../lib/site';

export async function GET(context) {
  const artikel = (await getCollection('articles', ({ data }) => !data.draf)).sort(
    (a, b) => b.data.date.valueOf() - a.data.date.valueOf()
  );
  return rss({
    title: `${site.nama} — ${site.tagline}`,
    description: site.deskripsi,
    site: context.site,
    items: artikel.map((e) => ({
      title: e.data.title,
      description: e.data.dek,
      pubDate: e.data.date,
      link: `/${e.id}/`,
      categories: [e.data.kategori],
    })),
    customData: '<language>id</language>',
  });
}
