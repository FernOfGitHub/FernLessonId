import { useSyncExternalStore } from 'react';

/**
 * Page addresses. Each page is the part of the address after "#/", for example
 * https://fernofgithub.github.io/FernLessonId/#/ferns/database
 * The "#" lets links and refreshes work on GitHub Pages, which only serves one real page.
 */
export const PAGES = [
  '', // Welcome
  'about',
  'quotes',
  'definition',
  'start',
  'ferns/lesson',
  'ferns/identify',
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

export type Page = (typeof PAGES)[number];

/** The page named in the address bar. Unknown addresses give the welcome page. */
function currentPage(): Page {
  const path = window.location.hash.replace(/^#?\/*/, '').replace(/\/+$/, '').toLowerCase();
  return PAGES.find((page) => page === path) ?? '';
}

/** Open a page and add it to the browser history, so the browser's Back button returns here. */
export function goToPage(page: Page) {
  if (page === currentPage()) return;
  const { pathname, search } = window.location;
  window.history.pushState(null, '', page ? `#/${page}` : pathname + search);
  // pushState does not announce itself; send the event the browser sends for Back and Forward.
  window.dispatchEvent(new PopStateEvent('popstate'));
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
