// When a visitor opens a page saved ahead of time (the SiteGround build), they see it straight away.
// When the site's code arrives, React takes over that same page instead of redrawing it ("hydration").
// These helpers keep the first draw identical to the saved page, then switch to live values.
import { useSyncExternalStore } from 'react';

export const startedFromSavedPage =
  typeof document !== 'undefined' && !!document.getElementById('root')?.hasAttribute('data-prerendered');

let firstViewDone = false;
/** Called once the first page has been taken over. Later pages animate as normal. */
export function markFirstViewDone() { firstViewDone = true; }
/** True only while the first, saved page is being taken over. */
export function isFirstSavedView() { return startedFromSavedPage && !firstViewDone; }

const noSubscribe = () => () => {};
/** The saved page's value for the first draw, then the live value. */
export function useLiveValue<T>(live: () => T, saved: T, subscribe: (cb: () => void) => () => void = noSubscribe): T {
  return useSyncExternalStore(subscribe, live, () => saved);
}

// Pages are saved at phone width (most visitors are on phones). Keep in step with scripts/prerender.mjs.
export const SAVED_WIDTH = 390;
