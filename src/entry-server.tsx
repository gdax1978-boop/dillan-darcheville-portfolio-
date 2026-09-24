// Build-time server entry, bundled by `vite build --ssr` and used only by
// scripts/prerender.ts. Never shipped to the browser.
import { StrictMode } from 'react';
import { prerender } from 'react-dom/static';
import { StaticRouter } from 'react-router-dom';
import App from './App';

/** Render the app for `url` to an HTML string, waiting for lazy routes to resolve. */
export async function render(url: string): Promise<string> {
  const errors: unknown[] = [];
  const { prelude } = await prerender(
    <StrictMode>
      <StaticRouter location={url}>
        <App />
      </StaticRouter>
    </StrictMode>,
    {
      // By default React outlines any Suspense boundary bigger than ~12.8 KB into a
      // hidden segment that an inline <script> swaps in. That puts content outside the
      // normal flow and needs an inline script (blocked by our CSP). Static pages
      // want everything inline, in order.
      progressiveChunkSize: Infinity,
      // A Suspense boundary that errors on the server is silently handed to the
      // client (React error #419 + inline recovery scripts that the CSP blocks).
      // Fail the build instead so it can't ship.
      onError(error) {
        errors.push(error);
      },
    }
  );
  if (errors.length) throw errors[0];
  return await new Response(prelude).text();
}
