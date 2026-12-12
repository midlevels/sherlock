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
          <p>Fair warning: 100% spoilers herein.</p><p>Every detail tells a story. Explore the clues, curious circumstances, and lingering legends across my 56 casebook entries and two longer "novels": <em>The Hound of the Baskervilles</em> and <em>The Valley of Fear</em>.</p>
        <p>&mdash;Dr John Watson</p>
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
              <button type="button" class="category-tab" data-category="negative">Negative <span data-count="negative"></span></button>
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
    <dialog id="context-dialog" class="context-dialog" aria-labelledby="context-dialog-title">
      <div class="context-dialog-panel">
        <div class="context-dialog-heading">
          <span>THE STORY TEXT</span>
          <button type="button" class="context-close" aria-label="Close context" autofocus>×</button>
        </div>
        <h2 id="context-dialog-title"></h2>
        <p class="context-dialog-source"></p>
        <div class="context-excerpt">
          <p class="context-before"></p>
          <p class="context-sentence"></p>
          <p class="context-after"></p>
        </div>
      </div>
    </dialog>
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
const contextDialog = required<HTMLDialogElement>('#context-dialog');
const contextTitle = required<HTMLElement>('#context-dialog-title');
const contextSource = required<HTMLElement>('.context-dialog-source');
const contextBefore = required<HTMLElement>('.context-before');
const contextSentence = required<HTMLElement>('.context-sentence');
const contextAfter = required<HTMLElement>('.context-after');
const contextClose = required<HTMLButtonElement>('.context-close');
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
  count.textContent = `${summary.total} ${summary.total === 1 ? 'piece' : 'pieces'} of evidence found · ${summary.physical} physical · ${summary.circumstantial} circumstantial · ${summary.spiritual} spiritual · ${summary.negative} negative`;
  grid.innerHTML = results.length ? results.map(({ evidence, story: source }, index) => `
    <article class="evidence-card">
      <div class="card-top"><span class="card-index">EVIDENCE / ${String(index + 1).padStart(2, '0')}</span><span class="badge badge--${evidence.category}"><span></span>${evidence.category}</span></div>
      <h3>${escapeHtml(evidence.title)}</h3>
      <div class="card-source"><a href="${gutenbergLinkFor(source.id, source.collection)}" target="_blank" rel="noreferrer">${escapeHtml(source.title)} <span aria-hidden="true">↗</span><span class="sr-only"> — Project Gutenberg story text, opens in a new tab</span></a><time datetime="${source.publicationDate}">${dateFormatter.format(new Date(`${source.publicationDate}T00:00:00Z`))}</time></div>
      <div class="card-detail"><span>THE OBSERVATION</span><p>${escapeHtml(evidence.description)}</p></div>
      <div class="card-detail deduction">
        <span>HOLMES’S DEDUCTION</span>
        <button type="button" class="deduction-reveal" aria-label="Click to reveal deduction" aria-expanded="false" title="Click to reveal deduction">
          <span class="deduction-copy" aria-hidden="true">${escapeHtml(evidence.holmesDeduction)}</span>
        </button>
      </div>
      <div class="card-bottom"><div class="card-bottom-copy"><span>${evidence.isRedHerring ? '<span class="red-herring">↗ &nbsp; RED HERRING</span>' : 'CASE FILE / INDEXED'}</span>${evidence.context ? `<button type="button" class="context-link" data-evidence-id="${escapeHtml(evidence.id)}" aria-haspopup="dialog">Context</button>` : ''}</div>
        <svg class="sherlock-profile" viewBox="0 0 512 512" aria-hidden="true" focusable="false">
          <path d="M185.418 36.882s-24.67 5.747-35.756 15.557c-38.586 34.149-51.256 67.652-53.746 105.53l-43.97 47.023c96.221-17.906 207.672-21.92 340.581-20.912-21.002-14.144-41.37-25.753-59.322-36.814-14.473-35.496-33.701-76.597-65.934-95.373-14.145-8.24-29.144-14.024-43.962-16.83-10.736-20.307-35.4-11.819-37.89 1.82zM104.977 214.8c20.328 40.62 56.635 79.575 89.761 103.012 18.256 12.63 36.742 21.653 51.035 24.144 11.946 2.242 23.46-1.416 28.825-10.672l.002-.004v-.002c8.103-14.299 14.714-28.724 20.359-43.197 15.776 1.737 33.408 2.541 38.04-1.178 7.31-5.871-8.751-56.088-16.056-69.443 3.057-6.22 3.057-12.795 3.057-17.58-39.436-2.194-150.638 6.423-215.023 14.92zm342.142 6.07c-13.335.302-24.897 9.857-33.428 22.668-9.413 14.137-16.138 33.34-18.798 55.055-2.66 21.714-.771 41.971 4.95 57.963 4.29 11.99 11.133 22.318 20.655 27.515l-10.77 108.676 17.913 1.775 10.615-107.13c12.015-1.592 22.443-10.62 30.299-22.418 9.413-14.137 16.136-33.339 18.797-55.053 2.66-21.714.77-41.974-4.952-57.965-5.721-15.991-15.983-29.026-31.087-30.877a29.036 29.036 0 0 0-4.194-.209zm2.004 18.076c5.494.673 11.846 6.541 16.33 19.075 4.485 12.533 6.397 30.421 4.033 49.71-2.363 19.29-8.538 36.186-15.916 47.266-7.377 11.08-14.955 15.242-20.449 14.568-5.494-.673-11.844-6.54-16.328-19.074-4.485-12.533-6.396-30.42-4.033-49.709 2.363-19.289 8.536-36.187 15.914-47.267 5.011-6.164 12.69-15.168 20.449-14.569zM99.172 242.53c-6.243 8.543-13.975 17.27-23.111 25.744-12.11 11.231-26.664 21.827-43.198 30.211 37.101 7.524 77.514 23.385 115.21 42.594 42.326 21.57 80.776 47.18 106.775 71.145l2.314-24.686c-11.388-12.634-23.526-23.83-35.869-34.252-12.152-5.001-24.557-12.203-36.797-20.672-36.371-25.164-70.878-60.916-85.324-90.084zm344.582 11.276c.036 21.503 3.015 45.534 9.771 64.632 6.729-19.745 7.02-55.246-9.771-64.632zm-137.598 54.43a353.014 353.014 0 0 1-7.74 16.574c7.33 5.423 11.536 10.592 13.904 15.505 3.119 6.47 3.49 13.077 2.176 21.295-2.24 14.002-10.213 31.472-14.32 52.23-9.049 12.67-1.565 56.042 18.265 60.938 44.677 11.03 69.71-35.7 59.614-46.716-9.817-10.713-37.598-19.736-57.92-19.952 4.048-14.733 9.79-28.985 12.136-43.656 1.666-10.412 1.325-21.456-3.736-31.955-4.255-8.827-11.576-16.856-22.379-24.264zm-272.875 8.81C28.53 324.342 23.344 332.53 18 341.459V494h255.152c-2.921-14.12-5.609-28.7-8.763-42.629-.65-5.674-5.269-9.093-9.059-13.314-21.957-24.459-66.328-55.92-115.432-80.942-35.16-17.917-72.94-32.625-106.617-40.07z" />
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
grid.addEventListener('click', (event) => {
  if (!(event.target instanceof Element)) return;
  const contextButton = event.target.closest<HTMLButtonElement>('.context-link');
  if (contextButton && grid.contains(contextButton)) {
    const evidenceId = contextButton.dataset.evidenceId;
    if (!evidenceId) throw new Error('Context link is missing its evidence id');
    const evidence = EVIDENCE.find((item) => item.id === evidenceId);
    if (!evidence?.context) throw new Error(`Missing story context for evidence "${evidenceId}"`);
    const source = STORIES.find((item) => item.id === evidence.storyId);
    if (!source) throw new Error(`Unknown story "${evidence.storyId}" for evidence "${evidenceId}"`);

    contextTitle.textContent = evidence.title;
    contextSource.textContent = source.title;
    contextBefore.textContent = evidence.context.before;
    contextSentence.textContent = evidence.context.sentence;
    contextAfter.textContent = evidence.context.after;
    contextDialog.showModal();
    return;
  }
  const button = event.target.closest<HTMLButtonElement>('.deduction-reveal');
  if (!button || !grid.contains(button)) return;
  const copy = button.querySelector<HTMLSpanElement>('.deduction-copy');
  if (!copy) throw new Error('Deduction reveal button is missing its text');

  const revealed = button.getAttribute('aria-expanded') === 'true';
  button.setAttribute('aria-expanded', String(!revealed));
  if (revealed) {
    copy.setAttribute('aria-hidden', 'true');
    button.setAttribute('aria-label', 'Click to reveal deduction');
    button.title = 'Click to reveal deduction';
  } else {
    copy.removeAttribute('aria-hidden');
    button.removeAttribute('aria-label');
    button.title = 'Click to hide deduction';
  }
});
contextClose.addEventListener('click', () => contextDialog.close());
contextDialog.addEventListener('click', (event) => {
  if (event.target === contextDialog) contextDialog.close();
});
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
    if (category === 'all' || category === 'physical' || category === 'circumstantial' || category === 'spiritual' || category === 'negative') {
      store.set({ category });
    }
  });
}
required<HTMLButtonElement>('#clear').addEventListener('click', clearFilters);
window.addEventListener('popstate', () => store.set(filtersFromQuery(window.location.search, STORIES)));
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    if (contextDialog.open) {
      event.preventDefault();
      contextDialog.close();
      return;
    }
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
