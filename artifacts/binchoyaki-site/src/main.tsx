import { createRoot, hydrateRoot } from 'react-dom/client';

import App, { pageFor, preloadAll } from './App';
import { ErrorBoundary } from '@/components/error-boundary';
import { setupResy } from '@/lib/resy';

import './index.css';

setupResy();

async function start() {
  const rootEl = document.getElementById('root')!;
  // Load the page being opened first, so it appears in one go.
  await pageFor(window.location.pathname.replace(new RegExp('^' + import.meta.env.BASE_URL.replace(/\/$/, '')), '') || '/')
    .preload()
    .catch(() => {});
  const app = (
    <ErrorBoundary>
      <App />
    </ErrorBoundary>
  );
  // Keeps caught errors off reportError(), which would raise the dev overlay.
  const onCaughtError = (error: unknown, errorInfo: { componentStack?: string }) => {
    console.error(error, errorInfo.componentStack);
  };
  if (rootEl.hasAttribute('data-prerendered')) {
    // A page saved ahead of time is already on screen: take it over in place, without redrawing it.
    hydrateRoot(rootEl, app, {
      onCaughtError,
      onRecoverableError: (error) => console.warn('[saved page] redrawn instead of taken over:', error),
    });
    rootEl.removeAttribute('data-prerendered');
  } else {
    createRoot(rootEl, { onCaughtError }).render(app);
  }
  // Then quietly load the other pages, so moving around the site stays instant.
  const idle = (window as unknown as { requestIdleCallback?: (cb: () => void) => void }).requestIdleCallback ?? ((cb: () => void) => setTimeout(cb, 1500));
  // (Skipped while pages are being saved ahead of time, so each saved page lists only its own files.)
  if (!(window as unknown as { __PRERENDER__?: boolean }).__PRERENDER__) idle(preloadAll);
}

start();
