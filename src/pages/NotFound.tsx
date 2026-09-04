import { Link } from 'react-router-dom';
import { useEffect } from 'react';
import { useSEO } from '../lib/useSEO';

/**
 * Catch-all for unrouted URLs.
 *
 * Vercel's SPA rewrite serves dist/index.html for any path that is not a real
 * file, so before this existed every typo'd URL rendered the homepage under the
 * homepage's canonical — a duplicate of "/" at an unlimited number of
 * addresses. Passing `noindex` keeps those out of the index, and passing no
 * canonicalPath makes useSEO() derive the canonical from the actual URL rather
 * than pointing it at "/".
 */
export default function NotFound() {
  useSEO(
    'Page Not Found | Canvex Studio',
    'That page does not exist. Browse the selected work, read The Journal, or book a free 30-minute discovery call with Canvex Studio.',
    undefined,
    undefined,
    undefined,
    'website',
    true
  );

  useEffect(() => { window.scrollTo(0, 0); }, []);

  return (
    <div className="min-h-screen bg-[#030303] text-white pt-36 pb-24 px-6 md:px-12">
      <div className="max-w-3xl mx-auto">
        <p className="text-[#00F0FF] text-xs font-medium uppercase tracking-widest mb-6">
          Error 404
        </p>

        <h1 className="text-5xl md:text-7xl font-display font-bold tracking-tighter uppercase mb-6">
          Page Not Found
        </h1>

        <p className="text-white/60 font-light leading-relaxed mb-12 max-w-xl">
          The page you asked for does not exist, or it moved. Nothing is broken on
          your end.
        </p>

        <nav aria-label="Suggested pages" className="flex flex-col gap-4 mb-16">
          <Link to="/" className="text-white/80 hover:text-[#00F0FF] transition-colors">
            Home &mdash; selected work, services, and pricing
          </Link>
          <Link to="/blog" className="text-white/80 hover:text-[#00F0FF] transition-colors">
            The Journal &mdash; design and engineering writing
          </Link>
          <Link to="/free-audit" className="text-white/80 hover:text-[#00F0FF] transition-colors">
            Free website audit &mdash; real Google Lighthouse data
          </Link>
        </nav>

        <a
          href="https://calendly.com/canvexstudio/30min"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block px-8 py-4 bg-white text-black rounded-full text-sm font-semibold hover:bg-[#00F0FF] transition-colors"
        >
          Book a free 30-min call
        </a>
      </div>
    </div>
  );
}
