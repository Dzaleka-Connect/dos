import { getCollection, getEntry as getFileEntry } from 'astro:content';
import { getEntries, getEntry as getLiveEntry } from '@dos/news';
import { isLive } from './news/live-collections.mjs';

// The imported 2024 listing contradicts itself about clinic hours. Retire this
// exception once the publisher corrects that record. Never replace a preview,
// a dated confirmation, an inactive listing or a newer CMS revision.
async function publishedEntry(name: string, entry: any) {
  if (name !== 'services' || entry?.id !== 'dzaleka-health-centre'
    || entry.data.lastUpdated?.toISOString().slice(0, 10) !== '2024-02-09'
    || entry.data.providerConfirmation || entry.data.status === 'inactive'
    || !entry.data.description?.includes('24/7')) return entry;

  const correction = await getFileEntry('services', 'dzaleka-health-centre');
  if (!correction) throw new Error('Missing Dzaleka Health Centre correction');
  return { ...correction, seo: { noIndex: entry.seo?.noIndex } };
}

export async function getContent(name: string): Promise<any[]> {
  if (!isLive(name)) return getCollection(name as any);
  const entries = await getEntries(name);
  return name === 'services' ? Promise.all(entries.map(entry => publishedEntry(name, entry))) : entries;
}

export async function getServicePage(slug: string) {
  const result = await getLiveEntry('services', slug);
  if (!result || result.isPreview) return result;
  return { ...result, entry: await publishedEntry('services', result.entry) };
}

export async function getContentEntry(name: string, slug: string): Promise<any> {
  if (!isLive(name)) return getFileEntry(name as any, slug);
  if (name === 'services') return (await getServicePage(slug))?.entry;
  return (await getLiveEntry(name, slug)).entry;
}
