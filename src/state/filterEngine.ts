import type { EvidenceCategory, EvidenceItem, Story } from '../types';

export type SortOrder = 'asc' | 'desc';

export interface FilterState {
  story: string;
  category: EvidenceCategory | 'all';
  sort: SortOrder;
  q: string;
  from: number;
  to: number;
}

export const MIN_PUBLICATION_YEAR = 1891;
export const MAX_PUBLICATION_YEAR = 1927;

export interface EvidenceResult {
  evidence: EvidenceItem;
  story: Story;
}

export type SummaryCounts = Record<EvidenceCategory | 'total', number>;

export const DEFAULT_FILTERS: FilterState = {
  story: 'all', category: 'all', sort: 'asc', q: '',
  from: MIN_PUBLICATION_YEAR, to: MAX_PUBLICATION_YEAR,
};

const categories: EvidenceCategory[] = ['physical', 'circumstantial', 'spiritual', 'negative'];

function validYear(value: string | null, fallback: number): number {
  if (!value || !/^\d{4}$/.test(value)) return fallback;
  const year = Number(value);
  return year >= MIN_PUBLICATION_YEAR && year <= MAX_PUBLICATION_YEAR ? year : fallback;
}

export function filtersFromQuery(search: string, stories: Story[]): FilterState {
  const params = new URLSearchParams(search);
  const story = params.get('story');
  const category = params.get('category');
  const from = validYear(params.get('from'), DEFAULT_FILTERS.from);
  const to = validYear(params.get('to'), DEFAULT_FILTERS.to);
  return {
    story: story && stories.some((item) => item.id === story) ? story : 'all',
    category: categories.find((item) => item === category) ?? 'all',
    sort: params.get('sort') === 'desc' ? 'desc' : 'asc',
    q: params.get('q') ?? '',
    from: Math.min(from, to),
    to: Math.max(from, to),
  };
}

export function filtersToQuery(state: FilterState, search = ''): string {
  const params = new URLSearchParams(search);
  for (const key of ['story', 'category', 'sort', 'q', 'from', 'to']) params.delete(key);
  if (state.story !== 'all') params.set('story', state.story);
  if (state.category !== 'all') params.set('category', state.category);
  if (state.sort !== 'asc') params.set('sort', state.sort);
  if (state.q) params.set('q', state.q);
  if (state.from !== DEFAULT_FILTERS.from) params.set('from', String(state.from));
  if (state.to !== DEFAULT_FILTERS.to) params.set('to', String(state.to));
  const query = params.toString();
  return query ? `?${query}` : '';
}

export function filterEvidence(
  evidence: EvidenceItem[], stories: Story[], state: FilterState,
): EvidenceResult[] {
  const storyMap = new Map(stories.map((story) => [story.id, story]));
  const query = state.q.trim().toLocaleLowerCase();
  const results: EvidenceResult[] = [];

  for (const item of evidence) {
    const story = storyMap.get(item.storyId);
    if (!story) throw new Error(`Unknown story "${item.storyId}" for evidence "${item.id}"`);
    const year = Number(story.publicationDate.slice(0, 4));
    if (state.story !== 'all' && story.id !== state.story) continue;
    if (state.category !== 'all' && item.category !== state.category) continue;
    if (year < state.from || year > state.to) continue;
    if (query && ![item.title, item.description, item.holmesDeduction]
      .some((text) => text.toLocaleLowerCase().includes(query))) continue;
    results.push({ evidence: item, story });
  }

  return results.sort((a, b) => {
    const dateOrder = a.story.publicationDate.localeCompare(b.story.publicationDate);
    return state.sort === 'asc' ? dateOrder : -dateOrder;
  });
}

export function countEvidence(results: EvidenceResult[]): SummaryCounts {
  const counts: SummaryCounts = { total: results.length, physical: 0, circumstantial: 0, spiritual: 0, negative: 0 };
  for (const { evidence } of results) counts[evidence.category]++;
  return counts;
}

export function createFilterStore(initial: FilterState) {
  let state = { ...initial };
  const listeners = new Set<(state: FilterState) => void>();
  return {
    get: () => ({ ...state }),
    set(patch: Partial<FilterState>) {
      state = { ...state, ...patch };
      for (const listener of listeners) listener({ ...state });
    },
    subscribe(listener: (state: FilterState) => void) {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
  };
}
