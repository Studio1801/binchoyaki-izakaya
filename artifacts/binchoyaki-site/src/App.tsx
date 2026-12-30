import { lazy, Suspense, useEffect, type ComponentType, type ReactNode } from 'react';
import { ErrorBoundary } from '@/components/error-boundary';
import { usePageMeta } from '@/lib/seo';
import { markFirstViewDone } from '@/lib/boot';
import {
  Route,
  Switch,
  useLocation,
  Router as WouterRouter,
} from 'wouter';

// Each page loads on its own, so a visitor only downloads the page they open first.
// The page being opened is loaded before the site starts (see main.tsx), so nothing flickers.
type Page = ComponentType & { preload: () => Promise<unknown> };

function page(load: () => Promise<{ default: ComponentType }>): Page {
  let Loaded: ComponentType | null = null;
  let pending: Promise<unknown> | null = null;
  const preload = () => (pending ??= load().then((m) => { Loaded = m.default; }));
  const Lazy = lazy(() => load());
  const View = () => {
    // Runs after everything on the page has appeared, so the whole first page counts as the saved view.
    useEffect(() => { markFirstViewDone(); }, []);
    return Loaded ? <Loaded /> : <Lazy />;
  };
  return Object.assign(View, { preload });
}

const legal = () => import('@/pages/Legal');

export const ROUTES: Record<string, Page> = {
  '/': page(() => import('@/pages/Home')),
  '/menu': page(() => import('@/pages/Menu')),
  '/story': page(() => import('@/pages/Story')),
  '/people': page(() => import('@/pages/People')),
  '/grill': page(() => import('@/pages/Grill')),
  '/visit': page(() => import('@/pages/Visit')),
  '/catering': page(() => import('@/pages/Catering')),
  '/privacy': page(() => legal().then((m) => ({ default: m.Privacy }))),
  '/terms': page(() => legal().then((m) => ({ default: m.Terms }))),
  '/accessibility': page(() => legal().then((m) => ({ default: m.Accessibility }))),
};
const NotFound = page(() => import('@/pages/not-found'));

export function pageFor(path: string): Page {
  const clean = path.length > 1 ? path.replace(/\/+$/, '') : path;
  return ROUTES[clean] ?? NotFound;
}

export function preloadAll() {
  [...Object.values(ROUTES), NotFound].forEach((p) => { p.preload().catch(() => {}); });
}

// Shown only while a page that has not loaded yet is opening: the site's own dark background.
function PageLoading() {
  return <div className="min-h-screen bg-background" aria-busy="true" />;
}

function Router() {
  const [location] = useLocation();
  usePageMeta(location);
  return (
    <RoutedErrorBoundary>
      <Suspense fallback={<PageLoading />}>
        <Switch>
          {Object.entries(ROUTES).map(([path, C]) => (
            <Route key={path} path={path} component={C} />
          ))}
          <Route component={NotFound} />
        </Switch>
      </Suspense>
    </RoutedErrorBoundary>
  );
}

function RoutedErrorBoundary({ children }: { children: ReactNode }) {
  const [location] = useLocation();
  return <ErrorBoundary resetKey={location}>{children}</ErrorBoundary>;
}

function App() {
  return (
    <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, '')}>
      <Router />
    </WouterRouter>
  );
}

export default App;
