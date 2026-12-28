/**
 * Publishing a new version removes the old version's picture files, so a page left open from before
 * then shows missing pictures. When a picture fails to load, check for a newer version and, if there
 * is one, reload to get it. The address and identifier answers survive the reload.
 */
const RELOADED_FOR_KEY = 'fern-reloaded-for';

/** The main script's file name changes with every version. */
const scriptIn = (page: Document) => page.querySelector('script[type="module"][src]')?.getAttribute('src') ?? null;

let checking = false;

async function reloadIfOutdated() {
  if (checking) return;
  checking = true;
  try {
    const response = await fetch(window.location.pathname, { cache: 'no-store' });
    if (!response.ok) return;
    const latest = scriptIn(new DOMParser().parseFromString(await response.text(), 'text/html'));
    // The same version means the picture failed for another reason, such as a weak signal.
    if (!latest || latest === scriptIn(document)) return;
    // Reload once at most for each version, so this can never keep reloading.
    if (window.sessionStorage.getItem(RELOADED_FOR_KEY) === latest) return;
    window.sessionStorage.setItem(RELOADED_FOR_KEY, latest);
    window.location.reload();
  } catch {
    // Offline, or the browser blocks storage: leave the page as it is.
  } finally {
    checking = false;
  }
}

export function reloadWhenUpdated() {
  // Picture errors do not bubble, so listen during the capture phase.
  window.addEventListener(
    'error',
    (event) => {
      if (event.target instanceof HTMLImageElement) void reloadIfOutdated();
    },
    true
  );
}
