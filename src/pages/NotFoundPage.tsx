import NotFound from '../components/NotFound';
import { useSEO } from '../lib/useSEO';

/**
 * Catch-all route. Unknown URLs are served the prerendered dist/404.html with a real
 * 404 status by the host; this is what React renders for them (and for in-app
 * navigation to an unknown path). Marked noindex so nothing here is ever indexed.
 */
export default function NotFoundPage() {
  useSEO(
    'Page not found | Canvex Studio',
    'This page could not be found. Browse selected work or the journal from Canvex Studio, New York.',
    undefined,
    undefined,
    undefined,
    'website',
    true
  );
  return <NotFound kind="page" backTo="/" backLabel="Back to the homepage" />;
}
