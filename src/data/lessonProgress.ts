/**
 * Remembers the last lesson page someone was on, so they can continue there on a later visit.
 * It is kept in their own browser and never sent anywhere.
 */
const STORAGE_KEY = 'fern-lesson-progress';

// Browsers can block storage, for example in some private windows. The lesson then works without it.

export function loadLessonProgress(): string | null {
  try {
    return window.localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
}

export function saveLessonProgress(page: string) {
  try {
    window.localStorage.setItem(STORAGE_KEY, page);
  } catch {
    // Nothing to do: progress is not remembered.
  }
}

export function clearLessonProgress() {
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Nothing to do: nothing was remembered.
  }
}
