import { expect, it, vi } from 'vitest';
import { GET } from '../src/pages/sitemap.xml.js';

vi.mock('../src/lib/content', () => ({
  getContent: async (name: string) => name === 'encyclopedia' ? [
    { id: 'dzaleka-refugee-camp', data: { lastReviewed: new Date('2026-07-13') } },
    { id: 'history-of-dzaleka', data: { lastReviewed: new Date('2026-08-01') } },
    { id: 'hidden-entry', data: {}, seo: { noIndex: true } },
  ] : [],
}));

it('lists each indexable encyclopedia article once with its own review date', async () => {
  const xml = await (await GET()).text();
  const urls = xml.split('<url>').slice(1).map(block => block.split('</url>')[0]);
  for (const [slug, date] of [['dzaleka-refugee-camp', '2026-07-13'], ['history-of-dzaleka', '2026-08-01']]) {
    const entries = urls.filter(url => url.includes(`<loc>https://services.dzaleka.com/encyclopedia/${slug}</loc>`));
    expect(entries).toHaveLength(1);
    expect(entries[0]).toContain(`<lastmod>${date}</lastmod>`);
  }
  expect(xml).not.toContain('/encyclopedia/hidden-entry');
});
