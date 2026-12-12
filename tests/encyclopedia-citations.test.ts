import { expect, it } from 'vitest';
import { readdirSync, readFileSync } from 'node:fs';
import matter from 'gray-matter';
import { citations } from '../src/utils/encyclopedia-citations';

const dir = 'src/content/encyclopedia';
const entries = readdirSync(dir).filter(file => file.endsWith('.md')).map(file => ({
  id: file.slice(0, -3),
  ...matter(readFileSync(`${dir}/${file}`, 'utf8')),
}));

it('keeps editorial dates, source anchors and reference exports consistent', () => {
  for (const { id, data, content } of entries) {
    const published = new Date(data.datePublished);
    const reviewed = new Date(data.lastReviewed);
    expect(+published, id).toBeLessThanOrEqual(+reviewed);
    for (const correction of data.corrections ?? []) {
      expect(+new Date(correction.date), id).toBeGreaterThanOrEqual(+published);
      expect(+new Date(correction.date), id).toBeLessThanOrEqual(+reviewed);
    }
    for (const [, n] of content.matchAll(/\(#source-(\d+)\)/g)) {
      expect(data.sources[Number(n) - 1]?.url, id).toBeTruthy();
    }
    const url = `https://services.dzaleka.com/encyclopedia/${id}`;
    const { ris, bibtex, apa, mla } = citations(id, data.title, url, published);
    for (const format of [apa, mla, ris, bibtex]) {
      expect(format).toContain(url);
      expect(format).toContain(String(published.getUTCFullYear()));
    }
    expect(ris).toContain(`TI  - ${data.title}\r\n`);
    expect(bibtex).toMatch(/\n}$/);
  }
});

it('escapes special characters in BibTeX titles', () => {
  expect(citations('test', 'A & B 50%', 'https://example.org', new Date()).bibtex)
    .toContain('A \\& B 50\\%');
});

it('uses unique Wikidata records and keeps organisation links off personal identities', () => {
  const records = new Set<string>();
  for (const { data, id } of entries) {
    for (const url of data.sameAs ?? []) {
      if (data.entryType === 'person') {
        expect(url, id).not.toMatch(/rexplore\.ai|dzalekaartproject\.com|portfolio\/adai-circle/);
      }
      if (!url.includes('wikidata.org')) continue;
      expect(url).toMatch(/^https:\/\/www\.wikidata\.org\/wiki\/Q[1-9]\d*$/);
      expect(records.has(url), id).toBe(false);
      records.add(url);
    }
  }
});
