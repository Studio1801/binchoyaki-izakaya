import { createRoot } from 'react-dom/client';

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
  // Pages saved ahead of time for search engines are swapped for the live page here.
  if (rootEl.hasAttribute('data-prerendered')) {
    rootEl.textContent = '';
    rootEl.removeAttribute('data-prerendered');
  }
  createRoot(rootEl, {
    // Keeps caught errors off reportError(), which would raise the dev overlay.
    onCaughtError: (error, errorInfo) => {
      console.error(error, errorInfo.componentStack);
    },
  }).render(
    <ErrorBoundary>
      <App />
    </ErrorBoundary>,
  );
  // Then quietly load the other pages, so moving around the site stays instant.
  const idle = (window as unknown as { requestIdleCallback?: (cb: () => void) => void }).requestIdleCallback ?? ((cb: () => void) => setTimeout(cb, 1500));
  // (Skipped while pages are being saved ahead of time, so each saved page lists only its own files.)
  if (!(window as unknown as { __PRERENDER__?: boolean }).__PRERENDER__) idle(preloadAll);
}

start();
