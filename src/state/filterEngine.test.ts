import { describe, expect, it } from 'vitest';
import { EVIDENCE, STORIES } from '../data';
import { gutenbergLinkFor } from '../data/gutenbergLinks';
import {
  countEvidence, createFilterStore, DEFAULT_FILTERS, filterEvidence,
  filtersFromQuery, filtersToQuery,
} from './filterEngine';

describe('evidence filtering', () => {
  it('combines story, category, year range and text filters', () => {
    const results = filterEvidence(EVIDENCE, STORIES, {
      ...DEFAULT_FILTERS, story: 'musgrave', category: 'physical', q: 'peg', from: 1893, to: 1893,
    });
    expect(results.map(({ evidence }) => evidence.id)).toEqual(['musgrave-peg', 'musgrave-cord']);
    expect(countEvidence(results)).toEqual({ total: 2, physical: 2, circumstantial: 0, spiritual: 0, negative: 0 });
    expect(filterEvidence(EVIDENCE, STORIES, {
      ...DEFAULT_FILTERS, story: 'musgrave', category: 'physical', from: 1900,
    })).toEqual([]);
  });

  it('sorts matching classifications by publication date in either direction', () => {
    const state = { ...DEFAULT_FILTERS, category: 'spiritual' as const };
    const ascending = filterEvidence(EVIDENCE, STORIES, state).map(({ story }) => story.publicationDate);
    const descending = filterEvidence(EVIDENCE, STORIES, { ...state, sort: 'desc' }).map(({ story }) => story.publicationDate);
    expect(ascending).toEqual([...ascending].sort());
    expect(descending).toEqual([...descending].sort().reverse());
    const ascendingDates = [...new Set(ascending)];
    expect(ascendingDates.length).toBeGreaterThan(4);
    expect([...new Set(descending)]).toEqual(ascendingDates.reverse());
  });

  it('searches deductions without case sensitivity and reports empty results', () => {
    expect(filterEvidence(EVIDENCE, STORIES, { ...DEFAULT_FILTERS, q: 'ROYAL CROWN' })
      .map(({ evidence }) => evidence.id)).toContain('musgrave-trust');
    expect(countEvidence(filterEvidence(EVIDENCE, STORIES, { ...DEFAULT_FILTERS, q: 'no such clue' })))
      .toEqual({ total: 0, physical: 0, circumstantial: 0, spiritual: 0, negative: 0 });
  });

  it('rejects broken story references rather than silently dropping evidence', () => {
    expect(() => filterEvidence([{ ...EVIDENCE[0]!, storyId: 'missing' }], STORIES, DEFAULT_FILTERS))
      .toThrow('Unknown story');
  });
});

describe('shareable filter state', () => {
  it('round-trips all filters and preserves unrelated query parameters', () => {
    const state = { ...DEFAULT_FILTERS, story: 'hound', category: 'negative' as const, sort: 'desc' as const, q: 'hound & moor', from: 1900, to: 1905 };
    const query = filtersToQuery(state, '?ref=archive&story=old');
    expect(new URLSearchParams(query).get('ref')).toBe('archive');
    expect(filtersFromQuery(query, STORIES)).toEqual(state);
    expect(filtersToQuery(DEFAULT_FILTERS, query)).toBe('?ref=archive');
  });

  it('normalizes invalid parameters and reversed years', () => {
    expect(filtersFromQuery('?story=unknown&category=nope&sort=nope&from=1910&to=1893', STORIES))
      .toEqual({ ...DEFAULT_FILTERS, from: 1893, to: 1910 });
    expect(filtersFromQuery('?from=1800&to=abc', STORIES)).toEqual(DEFAULT_FILTERS);
    expect(filtersFromQuery('?from=1927&to=1927', STORIES))
      .toEqual({ ...DEFAULT_FILTERS, from: 1927, to: 1927 });
  });

  it('notifies subscribers and isolates the store from external mutation', () => {
    const store = createFilterStore(DEFAULT_FILTERS);
    const seen: string[] = [];
    const unsubscribe = store.subscribe((state) => seen.push(state.q));
    store.set({ q: 'elm' });
    store.get().q = 'changed';
    unsubscribe();
    store.set({ q: 'hound' });
    expect(seen).toEqual(['elm']);
    expect(store.get().q).toBe('hound');
  });
});

describe('canonical dataset', () => {
  it('provides a three-sentence story context for every evidence card', () => {
    expect(EVIDENCE.every(({ context }) =>
      context.before.trim().length > 0
      && context.sentence.trim().length > 0
      && context.after.trim().length > 0)).toBe(true);
  });

  it('includes the full evidence set for The Crooked Man', () => {
    const clues = EVIDENCE.filter((item) => item.storyId === 'memoirs-crooked-man');
    expect(clues).toHaveLength(12);
    expect(clues.map((item) => item.id)).toContain('memoirs-crooked-man-david');
    expect(clues.find((item) => item.id === 'memoirs-crooked-man-dropped-stick')?.description)
      .toContain('deliberately pocketed the key');
    expect(new Set(clues.map((item) => item.category)))
      .toEqual(new Set(['physical', 'circumstantial', 'spiritual']));
  });

  it('covers the hound, Laura Lyons’s appointment and Sir Charles’s cause of death', () => {
    const clues = EVIDENCE.filter((item) => item.storyId === 'hound');
    expect(clues).toHaveLength(12);
    expect(clues.map((item) => item.id)).toContain('hound-pawprint');
    expect(clues.map((item) => item.id)).toContain('hound-laura-appointment');
    expect(clues.map((item) => item.id)).toContain('hound-heart-condition');
  });

  it('covers The Valley of Fear with evidence from Birlstone and Vermissa', () => {
    const clues = EVIDENCE.filter((item) => item.storyId === 'valley-fear');
    expect(clues).toHaveLength(12);
    expect(clues.map((item) => item.id)).toContain('valley-cipher');
    expect(clues.map((item) => item.id)).toContain('valley-moat-bundle');
    expect(clues.map((item) => item.id)).toContain('valley-initiation-oath');
    expect(new Set(clues.map((item) => item.category)))
      .toEqual(new Set(['physical', 'circumstantial', 'spiritual']));
  });

  it('includes the inheritance motive in The Solitary Cyclist', () => {
    const clues = EVIDENCE.filter((item) => item.storyId === 'return-solitary-cyclist');
    expect(clues).toHaveLength(9);
    expect(clues.map((item) => item.id)).toContain('return-solitary-cyclist-inheritance');
  });

  it('covers the 56 short stories and includes both Sherlock Holmes novels', () => {
    expect(STORIES).toHaveLength(58);
    expect(STORIES.filter((story) => story.collection === 'The Adventures of Sherlock Holmes')).toHaveLength(12);
    expect(STORIES.filter((story) => story.collection === 'The Memoirs of Sherlock Holmes')).toHaveLength(11);
    expect(STORIES.filter((story) => story.collection === 'The Return of Sherlock Holmes')).toHaveLength(13);
    expect(STORIES.filter((story) => story.collection === 'His Last Bow')).toHaveLength(8);
    expect(STORIES.filter((story) => story.collection === 'The Case-Book of Sherlock Holmes')).toHaveLength(12);
    expect(STORIES.filter((story) => story.title === 'The Hound of the Baskervilles')).toHaveLength(1);
    expect(STORIES.find((story) => story.title === 'The Valley of Fear')?.publicationDate)
      .toBe('1914-09-01');
    expect(STORIES.find((story) => story.title === 'The Adventure of the Empty House')?.publicationDate)
      .toBe('1903-10-01');
    expect(STORIES.find((story) => story.title === 'The Adventure of the Second Stain')?.publicationDate)
      .toBe('1904-12-01');
    expect(STORIES.find((story) => story.title === 'The Adventure of the Cardboard Box')?.publicationDate)
      .toBe('1893-01-01');
    expect(STORIES.find((story) => story.title === 'The Adventure of Shoscombe Old Place')?.publicationDate)
      .toBe('1927-03-01');
  });

  it('filters negative clues while preserving multiple categories per story', () => {
    const negative = filterEvidence(EVIDENCE, STORIES, { ...DEFAULT_FILTERS, category: 'negative' });
    expect(new Set(negative.map(({ evidence }) => evidence.id))).toEqual(new Set([
      'memoirs-silver-blaze-silent-dog',
      'band-rope',
      'adv-carbuncle-horner-no-stone',
      'lastbow-wisteria-footprint',
      'return-norwood-builder-no-third-footprints',
      'return-golden-pince-nez-no-footprints',
    ]));
    expect(countEvidence(negative)).toEqual({
      total: 6, physical: 0, circumstantial: 0, spiritual: 0, negative: 6,
    });
    const silverBlazeCategories = new Set(
      EVIDENCE.filter((item) => item.storyId === 'memoirs-silver-blaze').map((item) => item.category),
    );
    expect(silverBlazeCategories).toContain('negative');
    expect(silverBlazeCategories.size).toBeGreaterThan(1);
    expect(filtersFromQuery('?category=negative', STORIES).category).toBe('negative');
  });

  it('has unique entries and 8–12 clues spanning all categories for each story', () => {
    expect(new Set(STORIES.map((story) => story.id)).size).toBe(STORIES.length);
    expect(new Set(EVIDENCE.map((item) => item.id)).size).toBe(EVIDENCE.length);
    const storyIds = new Set(STORIES.map((story) => story.id));
    expect(EVIDENCE.every((item) => storyIds.has(item.storyId))).toBe(true);
    expect(EVIDENCE).toHaveLength(488);
    for (const story of STORIES) {
      const entries = EVIDENCE.filter((item) => item.storyId === story.id);
      expect(entries.length).toBeGreaterThanOrEqual(8);
      expect(entries.length).toBeLessThanOrEqual(12);
      expect(entries.every((item) =>
        ['physical', 'circumstantial', 'spiritual', 'negative'].includes(item.category))).toBe(true);
    }
    expect(STORIES.map((story) => story.publicationDate).sort()[0]).toBe('1891-07-01');
    expect(STORIES.map((story) => story.publicationDate).sort().at(-1)).toBe('1927-03-01');
    expect(new Set(EVIDENCE.map((item) => item.category)))
      .toEqual(new Set(['physical', 'circumstantial', 'spiritual', 'negative']));
  });
});

describe('Project Gutenberg story links', () => {
  it('links every story to its own chapter and handles Cardboard Box in Memoirs', () => {
    for (const story of STORIES) {
      expect(gutenbergLinkFor(story.id, story.collection)).toMatch(/\.html#chap\d{2}$/);
    }
    expect(gutenbergLinkFor('musgrave', 'The Memoirs of Sherlock Holmes'))
      .toBe('https://www.gutenberg.org/cache/epub/834/pg834-images.html#chap06');
    expect(gutenbergLinkFor('lastbow-cardboard-box', 'His Last Bow'))
      .toBe('https://www.gutenberg.org/cache/epub/834/pg834-images.html#chap02');
    expect(gutenbergLinkFor('valley-fear', 'The Valley of Fear'))
      .toBe('https://www.gutenberg.org/cache/epub/3289/pg3289-images.html#chap01');
  });

  it('surfaces missing chapter mappings', () => {
    expect(() => gutenbergLinkFor('unknown-story', 'The Memoirs of Sherlock Holmes'))
      .toThrow('Missing Project Gutenberg chapter');
  });
});
