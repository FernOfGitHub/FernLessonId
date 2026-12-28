import { useSyncExternalStore } from 'react';
import { fernDatabase, fernSlug } from './data/ferns';
import { LESSON_TOPICS, type LessonTopic } from './data/lessonTopics';

/**
 * Page addresses. Each page is the part of the address after "#/", for example
 * https://fernofgithub.github.io/FernLessonId/#/ferns/database
 * The "#" lets links and refreshes work on GitHub Pages, which only serves one real page.
 */
const MAIN_PAGES = [
  '', // Welcome
  'about',
  'quotes',
  'definition',
  'start',
  'ferns/lesson',
  'ferns/lesson/final-quiz',
  'ferns/identify', // Choose a region
  'ferns/identify/species',
  'ferns/identify/frond-division',
  'ferns/identify/sori',
  'ferns/identify/sori-type',
  'ferns/identify/outline',
  'ferns/identify/stipe-surface',
  'ferns/identify/stipe-groove',
  'ferns/identify/stipe-color',
  'ferns/identify/results',
  'ferns/database',
  'lycophytes',
  'lycophytes/groups',
  'horsetails',
  'horsetails/details',
  'horsetails/species',
  'clubmosses',
  'clubmosses/details',
  'clubmosses/species',
  'spike-mosses',
  'spike-mosses/details',
  'quillworts',
  'quillworts/details',
] as const;

export type LessonPage =
  | 'ferns/lesson'
  | 'ferns/lesson/final-quiz'
  | `ferns/lesson/${LessonTopic}`
  | `ferns/lesson/${LessonTopic}/practice`;
export type IdentifierPage = Extract<(typeof MAIN_PAGES)[number], `ferns/identify${string}`>;
export type DatabasePage = 'ferns/database' | `ferns/database/${string}`;
export type Page = (typeof MAIN_PAGES)[number] | LessonPage | DatabasePage;

const PAGES = new Set<string>([
  ...MAIN_PAGES,
  ...LESSON_TOPICS.flatMap((topic) => [`ferns/lesson/${topic}`, `ferns/lesson/${topic}/practice`]),
  ...fernDatabase.map((fern) => `ferns/database/${fernSlug(fern.scientific)}`),
]);
PAGES.delete('ferns/lesson/ready/practice'); // The closing slide has no quiz.

const isPage = (path: string): path is Page => PAGES.has(path);

/** Saved with each browser history entry. */
type PageData = {
  /** The page this one was opened from. */
  from?: Page;
  [key: string]: unknown;
};

/** What was saved with the current page; it survives Back, Forward and refreshing. */
export function pageData(): PageData {
  return window.history.state ?? {};
}

/** The page named in the address bar. Unknown addresses give the welcome page. */
export function currentPage(): Page {
  const path = window.location.hash.replace(/^#?\/*/, '').replace(/\/+$/, '').toLowerCase();
  return isPage(path) ? path : '';
}

const addressOf = (page: Page) => (page ? `#/${page}` : window.location.pathname + window.location.search);

// The browser does not announce pushState and replaceState, so send the event it sends for Back and Forward.
const announcePageChange = () => window.dispatchEvent(new PopStateEvent('popstate'));

/** Open a page and add it to the browser history, so the browser's Back button returns here. */
export function goToPage(page: Page, data: Record<string, unknown> = {}) {
  const from = currentPage();
  if (page === from) return;
  window.history.pushState({ ...data, from }, '', addressOf(page));
  announcePageChange();
}

/** Show a page in place of the current one, without adding to the browser history. */
export function replacePage(page: Page, data: Record<string, unknown> = {}) {
  window.history.replaceState({ ...pageData(), ...data }, '', addressOf(page));
  announcePageChange();
}

/**
 * For on-page Back buttons. Steps back in the browser history when that leads to the wanted page, so
 * the browser's own Back button does not then return to the page just left. Otherwise opens the page.
 */
export function goBackToPage(page: Page, data: Record<string, unknown> = {}) {
  if (page === currentPage()) return;
  if (pageData().from === page) window.history.back();
  else goToPage(page, data);
}

/** Run a function whenever the page changes, including by Back, Forward or an edited address. */
export function onPageChange(callback: () => void) {
  window.addEventListener('popstate', callback);
  return () => window.removeEventListener('popstate', callback);
}

/** The current page; the component re-renders when it changes. */
export function usePage(): Page {
  return useSyncExternalStore(onPageChange, currentPage);
}
