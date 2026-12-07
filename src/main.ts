import { STORIES, EVIDENCE } from './data';
import { gutenbergLinkFor } from './data/gutenbergLinks';
import {
  countEvidence, createFilterStore, DEFAULT_FILTERS, filterEvidence, MAX_PUBLICATION_YEAR,
  MIN_PUBLICATION_YEAR,
  filtersFromQuery, filtersToQuery,
} from './state/filterEngine';
import type { FilterState } from './state/filterEngine';
import './styles/main.css';

const app = document.querySelector<HTMLDivElement>('#app');
if (!app) throw new Error('Application root not found');

const escapeHtml = (value: string) => value.replace(/[&<>"']/g, (character) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
})[character] ?? character);

const years = Array.from(
  { length: MAX_PUBLICATION_YEAR - MIN_PUBLICATION_YEAR + 1 },
  (_, index) => MIN_PUBLICATION_YEAR + index,
);
const storyOptions = STORIES.map((story) =>
  `<option value="${escapeHtml(story.id)}">${escapeHtml(story.title)}</option>`).join('');
const yearOptions = years.map((year) => `<option value="${year}">${year}</option>`).join('');
const evidenceCounts = new Map<string, number>();
for (const item of EVIDENCE) {
  evidenceCounts.set(item.storyId, (evidenceCounts.get(item.storyId) ?? 0) + 1);
}
const evidenceCountOptions = STORIES.map((source) => {
  const count = evidenceCounts.get(source.id);
  if (count === undefined) throw new Error(`Missing evidence count for "${source.id}"`);
  return `<li><button type="button" class="case-count-button" data-story-id="${escapeHtml(source.id)}" aria-label="${escapeHtml(source.title)}, ${count} pieces of evidence">
    <span class="case-count-title">${escapeHtml(source.title)}</span>
    <span class="case-count-quantity"><strong>${count}</strong><span>${count === 1 ? 'piece' : 'pieces'}</span></span>
  </button></li>`;
}).join('');

app.innerHTML = `
  <div class="page-shell">
    <header class="masthead">
      <a class="brand" href="./" aria-label="The Evidence Index, home">
        <span class="brand-mark" aria-hidden="true">S<span>.</span></span>
        <span class="brand-name">THE SHERLOCK<br>ARCHIVE</span>
      </a>
      <span class="masthead-center">AN INDEX OF OBSERVATION &amp; DEDUCTION</span>
      <span class="edition">VOL. I <span>/</span> 1891—1927</span>
    </header>

    <main>
      <section class="intro" aria-labelledby="page-title">
        <div class="intro-copy">
          <div class="eyebrow"><span class="eyebrow-dot"></span> THE CASE FILES <span class="eyebrow-rule"></span> 01—58</div>
          <h1 id="page-title">The Evidence<br><em>Index.</em></h1>
          <p>Fair warning: 100% spoilers herein.</p><p>Every detail tells a story. Explore the clues, curious circumstances, and lingering legends across Conan Doyle’s 56 short stories and two novels: <em>The Hound of the Baskervilles</em> and <em>The Valley of Fear</em>.</p>
        </div>
        <div class="intro-aside" aria-hidden="true">
          <div class="seal"><span>THE ART OF</span><strong>Observation</strong><span>EST. 1892</span></div>
          <p>Look closely.<br>The smallest detail matters.</p>
          <span>— A DETECTIVE’S PRINCIPLE</span>
        </div>
      </section>

      <section class="catalogue" aria-labelledby="catalogue-heading">
        <div class="section-heading">
          <div><span class="section-number">01 / THE COLLECTION</span><h2 id="catalogue-heading">Examine the evidence<span>.</span></h2></div>
          <p>56 SHORT STORIES <span>·</span> 2 NOVELS</p>
        </div>

        <div class="controls">
          <div class="control-row">
            <label class="search-control" for="search">
              <span class="search-icon" aria-hidden="true"></span>
              <span class="sr-only">Search evidence</span>
              <input id="search" type="search" placeholder="Search for a clue, detail, or deduction..." autocomplete="off">
              <kbd aria-hidden="true">/</kbd>
            </label>
            <label class="select-control"><span>STORY</span><select id="story"><option value="all">All stories</option>${storyOptions}</select></label>
            <button type="button" class="sort-control" id="sort"><span class="sort-icon" aria-hidden="true">↕</span><span id="sort-label">Oldest first</span></button>
            <div class="evidence-count-wrap" id="evidence-count-wrap">
              <button type="button" class="evidence-count-toggle" id="evidence-count-toggle" aria-expanded="false" aria-controls="evidence-count-menu" aria-label="Evidence count: ${EVIDENCE.length} pieces across ${STORIES.length} cases">
                <span>Evidence count</span><strong>${EVIDENCE.length}</strong><span class="count-chevron" aria-hidden="true">⌄</span>
              </button>
              <div class="evidence-count-menu" id="evidence-count-menu" hidden>
                <div class="evidence-count-menu-heading"><span>CASE FILE</span><span>${STORIES.length} CASES · ${EVIDENCE.length} ITEMS</span></div>
                <ul class="evidence-count-list">${evidenceCountOptions}</ul>
              </div>
            </div>
          </div>
          <div class="filter-row">
            <div class="category-controls" aria-label="Evidence classification">
              <button type="button" class="category-tab" data-category="all">All evidence <span data-count="total"></span></button>
              <button type="button" class="category-tab" data-category="physical">Physical <span data-count="physical"></span></button>
              <button type="button" class="category-tab" data-category="circumstantial">Circumstantial <span data-count="circumstantial"></span></button>
              <button type="button" class="category-tab" data-category="spiritual">Spiritual <span data-count="spiritual"></span></button>
            </div>
            <div class="year-controls">
              <span>YEAR</span>
              <label><span class="sr-only">From year</span><select id="from">${yearOptions}</select></label>
              <span class="year-dash">—</span>
              <label><span class="sr-only">To year</span><select id="to">${yearOptions}</select></label>
            </div>
          </div>
        </div>

        <div class="results-heading">
          <p id="results-count" role="status" aria-live="polite" aria-atomic="true"></p>
          <button type="button" id="clear" class="clear-button">CLEAR FILTERS <span>×</span></button>
        </div>
        <div id="evidence-grid" class="evidence-grid" tabindex="-1"></div>
      </section>
    </main>
    <footer>
      <div><span class="footer-brand">S<span>.</span></span><strong>THE SHERLOCK ARCHIVE</strong><p>A study in details, deductions &amp; deception.</p></div>
      <div class="footer-note"><strong>A NOTE ON THE INDEX</strong><p>Contains story spoilers. “Spiritual” groups ritual, folklore, and supernatural interpretations—not proof of the supernatural. Dates use the first of the publication month for sorting; <em>Hound</em> uses April 1902, its final serial month, and <em>Valley</em> uses September 1914, its first serial month.</p><p>Sources: <a href="https://en.wikipedia.org/wiki/The_Adventure_of_the_Musgrave_Ritual">Musgrave</a> · <a href="https://en.wikipedia.org/wiki/The_Adventure_of_the_Speckled_Band">Speckled Band</a> · <a href="https://www.gutenberg.org/cache/epub/2852/pg2852-images.html">Hound</a> · <a href="https://www.gutenberg.org/cache/epub/3289/pg3289-images.html">Valley of Fear</a> · <a href="https://en.wikipedia.org/wiki/The_Adventure_of_the_Devil%27s_Foot">Devil’s Foot</a></p><p>Hat icon adapted from <a href="https://game-icons.net/1x1/delapouite/sherlock-holmes.html">Sherlock Holmes by Delapouite</a>, <a href="https://creativecommons.org/licenses/by/3.0/">CC BY 3.0</a>.</p></div>
      <span class="footer-end">END OF FILE / 01</span>
    </footer>
  </div>`;

function required<T extends Element>(selector: string): T {
  const element = document.querySelector<T>(selector);
  if (!element) throw new Error(`Missing element: ${selector}`);
  return element;
}

const search = required<HTMLInputElement>('#search');
const story = required<HTMLSelectElement>('#story');
const from = required<HTMLSelectElement>('#from');
const to = required<HTMLSelectElement>('#to');
const sort = required<HTMLButtonElement>('#sort');
const sortLabel = required<HTMLElement>('#sort-label');
const evidenceCountWrap = required<HTMLDivElement>('#evidence-count-wrap');
const evidenceCountToggle = required<HTMLButtonElement>('#evidence-count-toggle');
const evidenceCountMenu = required<HTMLDivElement>('#evidence-count-menu');
const caseCountButtons = Array.from(evidenceCountMenu.querySelectorAll<HTMLButtonElement>('[data-story-id]'));
const grid = required<HTMLElement>('#evidence-grid');
const count = required<HTMLElement>('#results-count');
const tabs = Array.from(document.querySelectorAll<HTMLButtonElement>('.category-tab'));
const store = createFilterStore(filtersFromQuery(window.location.search, STORIES));

const dateFormatter = new Intl.DateTimeFormat('en', { month: 'short', year: 'numeric', timeZone: 'UTC' });
function render(state: FilterState) {
  const results = filterEvidence(EVIDENCE, STORIES, state);
  const summary = countEvidence(results);
  const available = countEvidence(filterEvidence(EVIDENCE, STORIES, { ...state, category: 'all' }));
  search.value = state.q;
  story.value = state.story;
  from.value = String(state.from);
  to.value = String(state.to);
  sortLabel.textContent = state.sort === 'asc' ? 'Oldest first' : 'Newest first';
  sort.setAttribute('aria-label', `Sort: ${sortLabel.textContent}. Activate to reverse order.`);
  for (const button of caseCountButtons) {
    if (button.dataset.storyId === state.story) button.setAttribute('aria-current', 'true');
    else button.removeAttribute('aria-current');
  }
  for (const tab of tabs) {
    const category = tab.dataset.category ?? 'all';
    tab.setAttribute('aria-pressed', String(category === state.category));
    const countElement = tab.querySelector<HTMLElement>('[data-count]');
    if (countElement) {
      const key = countElement.dataset.count as keyof typeof available;
      countElement.textContent = String(available[key]);
    }
  }
  count.textContent = `${summary.total} ${summary.total === 1 ? 'piece' : 'pieces'} of evidence found · ${summary.physical} physical · ${summary.circumstantial} circumstantial · ${summary.spiritual} spiritual`;
  grid.innerHTML = results.length ? results.map(({ evidence, story: source }, index) => `
    <article class="evidence-card">
      <div class="card-top"><span class="card-index">EVIDENCE / ${String(index + 1).padStart(2, '0')}</span><span class="badge badge--${evidence.category}"><span></span>${evidence.category}</span></div>
      <h3>${escapeHtml(evidence.title)}</h3>
      <div class="card-source"><a href="${gutenbergLinkFor(source.id, source.collection)}" target="_blank" rel="noreferrer">${escapeHtml(source.title)} <span aria-hidden="true">↗</span><span class="sr-only"> — Project Gutenberg story text, opens in a new tab</span></a><time datetime="${source.publicationDate}">${dateFormatter.format(new Date(`${source.publicationDate}T00:00:00Z`))}</time></div>
      <div class="card-detail"><span>THE OBSERVATION</span><p>${escapeHtml(evidence.description)}</p></div>
      <div class="card-detail deduction"><span>HOLMES’S DEDUCTION</span><p>${escapeHtml(evidence.holmesDeduction)}</p></div>
      <div class="card-bottom">${evidence.isRedHerring ? '<span class="red-herring">↗ &nbsp; RED HERRING</span>' : '<span>CASE FILE / INDEXED</span>'}
        <svg class="hat-ornament" viewBox="40 16 365 200" aria-hidden="true" focusable="false">
          <path d="M185.418 36.882s-24.67 5.747-35.756 15.557c-38.586 34.149-51.256 67.652-53.746 105.53l-43.97 47.023c96.221-17.906 207.672-21.92 340.581-20.912-21.002-14.144-41.37-25.753-59.322-36.814-14.473-35.496-33.701-76.597-65.934-95.373-14.145-8.24-29.144-14.024-43.962-16.83-10.736-20.307-35.4-11.819-37.89 1.82z" />
          <path class="hat-seams" d="M96 158c72-17 163-19 237-11M191 42c-21 27-27 70-26 104M218 42c29 28 45 63 48 101" />
        </svg>
      </div>
    </article>`).join('') : `
      <div class="empty-state"><span>NO. 00 / NO MATCHES</span><h3>No clues found.</h3><p>Try a different search or widen your filters. The answer may be hiding elsewhere.</p><button type="button" id="empty-clear">Clear all filters <span>↗</span></button></div>`;
  const emptyClear = document.querySelector<HTMLButtonElement>('#empty-clear');
  emptyClear?.addEventListener('click', clearFilters);
}

function clearFilters() {
  store.set(DEFAULT_FILTERS);
}

function setEvidenceCountMenuOpen(open: boolean) {
  evidenceCountMenu.hidden = !open;
  evidenceCountToggle.setAttribute('aria-expanded', String(open));
}

function showCase(storyId: string) {
  const selectedStory = STORIES.find((source) => source.id === storyId);
  if (!selectedStory) throw new Error(`Unknown story "${storyId}" in evidence count menu`);
  const sortOrder = store.get().sort;
  setEvidenceCountMenuOpen(false);
  store.set({ ...DEFAULT_FILTERS, story: selectedStory.id, sort: sortOrder });
  grid.focus({ preventScroll: true });
  grid.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

store.subscribe((state) => {
  render(state);
  const query = filtersToQuery(state, window.location.search);
  window.history.replaceState(window.history.state, '', `${window.location.pathname}${query}${window.location.hash}`);
});

search.addEventListener('input', () => store.set({ q: search.value }));
story.addEventListener('change', () => store.set({ story: story.value }));
from.addEventListener('change', () => {
  const year = Number(from.value);
  store.set({ from: year, to: Math.max(year, store.get().to) });
});
to.addEventListener('change', () => {
  const year = Number(to.value);
  store.set({ to: year, from: Math.min(year, store.get().from) });
});
sort.addEventListener('click', () => store.set({ sort: store.get().sort === 'asc' ? 'desc' : 'asc' }));
evidenceCountToggle.addEventListener('click', () => setEvidenceCountMenuOpen(evidenceCountMenu.hidden));
for (const button of caseCountButtons) {
  button.addEventListener('click', () => {
    const storyId = button.dataset.storyId;
    if (!storyId) throw new Error('Evidence count button is missing its story id');
    showCase(storyId);
  });
}
document.addEventListener('click', (event) => {
  if (event.target instanceof Node && !evidenceCountWrap.contains(event.target)) {
    setEvidenceCountMenuOpen(false);
  }
});
for (const tab of tabs) {
  tab.addEventListener('click', () => {
    const category = tab.dataset.category;
    if (category === 'all' || category === 'physical' || category === 'circumstantial' || category === 'spiritual') {
      store.set({ category });
    }
  });
}
required<HTMLButtonElement>('#clear').addEventListener('click', clearFilters);
window.addEventListener('popstate', () => store.set(filtersFromQuery(window.location.search, STORIES)));
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    setEvidenceCountMenuOpen(false);
    clearFilters();
  } else if (event.key === '/' && !event.ctrlKey && !event.metaKey && !event.altKey) {
    const target = event.target;
    if (target instanceof HTMLElement && (target.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName))) return;
    event.preventDefault();
    search.focus();
  }
});
render(store.get());
