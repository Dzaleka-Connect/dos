import { expect, it, vi } from 'vitest';
import { getContent, getServicePage } from '../src/lib/content';

const cms = vi.hoisted(() => ({
  getEntries: vi.fn(),
  getEntry: vi.fn(),
}));
vi.mock('@dos/news', () => cms);
vi.mock('astro:content', () => ({
  getEntry: async () => ({ id: 'dzaleka-health-centre', data: { description: 'Corrected' } }),
}));

const stale = {
  id: 'dzaleka-health-centre',
  data: { description: 'A 24/7 primary healthcare facility', lastUpdated: new Date('2024-02-09') },
  seo: { noIndex: true },
};
it('applies the same health centre correction to lists and detail without exposing hidden pages', async () => {
  cms.getEntries.mockResolvedValue([stale]);
  cms.getEntry.mockResolvedValue({ entry: stale, isPreview: false });
  const [listed] = await getContent('services');
  expect(listed.data.description).toBe('Corrected');
  expect(listed.seo.noIndex).toBe(true);
  expect((await getServicePage(stale.id)).entry).toEqual(listed);
});
it('leaves other services, previews, confirmations and newer edits alone', async () => {
  const entries = [
    { ...stale, id: 'another-clinic' },
    { ...stale, data: { ...stale.data, lastUpdated: new Date('2026-02-03') } },
    { ...stale, data: { ...stale.data, providerConfirmation: { by: 'Clinic' } } },
    { ...stale, data: { ...stale.data, status: 'inactive' } },
  ];
  cms.getEntries.mockResolvedValue(entries);
  expect(await getContent('services')).toEqual(entries);
  cms.getEntry.mockResolvedValue({ entry: stale, isPreview: true });
  expect((await getServicePage(stale.id)).entry).toBe(stale);
});
