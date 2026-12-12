export interface SearchItem {
  title: string;
  description?: string;
  type: string;
  category?: string;
  tags?: string[];
  url: string;
  unavailable?: boolean;
}

function normalize(value = '') {
  return value.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, ' ').trim()
    .replace(/\bcenters?\b/g, 'centre')
    .replace(/\bhealth care\b/g, 'healthcare');
}

const priority: Record<string, number> = { Task: 15, Guide: 10, Service: 8, Place: 5 };

export function rankResults(records: SearchItem[], query: string) {
  const phrase = normalize(query);
  if (!phrase) return [];
  const terms = [...new Set(phrase.split(' '))];
  return records.flatMap(item => {
    const title = normalize(item.title);
    const keywords = normalize([item.type, item.category, ...(item.tags ?? [])].join(' '));
    const text = [title, keywords, normalize(item.description)].join(' ');
    if (!terms.every(term => text.includes(term))) return [];
    const directTask = item.type === 'Task' && item.tags?.some(tag => normalize(tag) === phrase);
    const score = (title === phrase ? 100 : directTask ? 85 : title.includes(phrase) ? 50 : 0)
      + terms.reduce((sum, term) => sum + (title.includes(term) ? 12 : keywords.includes(term) ? 5 : 0), 0)
      + (priority[item.type] ?? 0) - (item.unavailable ? 40 : 0);
    return [{ item, score }];
  }).sort((a, b) => b.score - a.score || a.item.title.localeCompare(b.item.title))
    .map(({ item }) => item);
}
