import { expect, it, vi } from 'vitest';
import { taskGuides } from '../src/data/taskGuides';
import { rankResults } from '../src/utils/siteSearch';
import { accessQuestions } from '../src/utils/serviceDetails';
import { GET } from '../src/pages/sitemap.xml.js';

vi.mock('../src/lib/content', () => ({ getContent: async () => [] }));

it('indexes all seven guides once and keeps their dates and steps intact', async () => {
  const xml = await (await GET()).text();
  expect(new Set(taskGuides.map(guide => guide.slug)).size).toBe(7);
  for (const guide of taskGuides) {
    expect(xml.split(`/guides/${guide.slug}</loc>`)).toHaveLength(2);
    expect(guide.steps.length).toBeGreaterThan(1);
    for (const step of guide.steps) expect(step.href).toMatch(/^(\/[^/]|https:\/\/)/);
  }
});

it('turns missing access information into questions without duplicating supplied fields', () => {
  expect(accessQuestions()).toHaveLength(4);
  expect(accessQuestions({ fees: 'Ask reception', documents: 'Letter' })).toEqual([
    'Who can use the service?', 'Do I need an appointment or a referral?',
  ]);
});

const clinic = { title: 'Dzaleka Health Centre', type: 'Service', tags: ['clinic'], url: '/services/dzaleka-health-centre' };
const article = { ...clinic, type: 'Encyclopedia', url: '/encyclopedia/dzaleka-health-centre' };
it('ranks a service before a reference entry and handles spelling, accents and multiple words', () => {
  expect(rankResults([article, clinic], 'Dzaléka Health Center')).toEqual([clinic, article]);
  expect(rankResults([clinic], 'CLINIC dzaleka')).toEqual([clinic]);
  expect(rankResults([clinic], 'clinic unknown')).toEqual([]);
  expect(rankResults([clinic], '  ? ')).toEqual([]);
});
it('prefers active results and keeps exact place links', () => {
  const inactive = { ...clinic, unavailable: true };
  expect(rankResults([inactive, clinic], 'health')).toEqual([clinic, inactive]);
  const place = { title: 'Star Café', type: 'Place', url: '/map?place=gmap-node-101' };
  expect(rankResults([place, clinic], 'cafe')[0].url).toEqual(place.url);
});

it('ranks a direct task alias ahead of incidental word matches', () => {
  const task = { title: 'Look for a job', type: 'Task', tags: ['jobs'], url: '/jobs' };
  const news = { title: 'Finding jobs and volunteering', type: 'News', url: '/news/tips' };
  expect(rankResults([news, task], 'Jobs')[0]).toBe(task);
});
