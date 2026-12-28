import { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import Breadcrumb from '../components/Breadcrumb';
import Markdown from '../components/Markdown';
import NotFound from '../components/NotFound';
import { findPost } from '../data/lookup';
import { POSTS, sortedPosts } from '../data/posts';
import { blogPostSchemas } from '../data/schemas';
import { STUDIO } from '../data/site';
import { scrollToTopInstant } from '../lib/lenisInstance';
import { readTime } from '../lib/readTime';
import { useSEO } from '../lib/useSEO';

export default function BlogPost() {
  const { id } = useParams();
  useEffect(() => { scrollToTopInstant(); }, [id]);

  const found = findPost(id);
  const post = found ?? POSTS['1'];

  useSEO(
    found ? post.seoTitle : 'Article Not Found | Canvex Studio',
    found ? post.description : 'This article could not be found. Browse the Canvex Studio journal for writing on websites, search and AI visibility.',
    found ? `/blog/${post.slug}` : undefined,
    found ? blogPostSchemas(post) : undefined,
    found ? `https://www.canvexstudio.com/og/${post.slug}.jpg` : undefined,
    'article',
    !found
  );
  if (!found) return <NotFound kind="article" backTo="/blog" backLabel="Back to the Journal" />;

  const more = sortedPosts()
    .filter((p) => p.slug !== post.slug)
    .sort((a, b) => Number(b.category === post.category) - Number(a.category === post.category))
    .slice(0, 3);

  return (
    <main className="max-w-7xl mx-auto px-6 md:px-12 pt-32 md:pt-40 pb-24 md:pb-32">
      <article>
        <header className="enter max-w-4xl mb-14 md:mb-20">
          <Breadcrumb items={[{ label: 'Home', to: '/' }, { label: 'Journal', to: '/blog' }, { label: post.category }]} />
          <h1 className="t-h2 text-[clamp(2.1rem,1.4rem+3vw,3.75rem)] mb-6">{post.title}</h1>
          <p className="text-ink-3">
            <span className="text-ink-2">Dillan Darcheville</span> · <time dateTime={post.isoDate}>{post.date}</time> · {readTime(post)}
          </p>
        </header>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16">
          <div className="lg:col-span-8"><Markdown>{post.content}</Markdown></div>
          <aside aria-label="Free audit" className="lg:col-span-4">
            <div className="lg:sticky lg:top-28 border-t border-line pt-6">
              <h2 className="t-h3 mb-3">Check your own site</h2>
              <p className="text-ink-2 mb-6">See whether Google and AI assistants can read it. Free, no sign-up, about 30 seconds.</p>
              <Link to="/free-audit" className="btn btn-primary mb-3 mr-3">Check my site for free</Link>
              <a href={STUDIO.bookingUrl} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">Book a free call</a>
            </div>
          </aside>
        </div>
      </article>

      <nav aria-labelledby="more-title" className="mt-24 md:mt-32">
        <h2 id="more-title" className="t-h3 mb-6">More from the Journal</h2>
        <ul className="border-t border-line">
          {more.map((p) => (
            <li key={p.slug} className="border-b border-line">
              <Link to={`/blog/${p.slug}`} className="flex flex-col md:flex-row md:items-baseline justify-between gap-x-8 gap-y-1 py-6 hover:text-accent transition-colors">
                <span className="text-lg font-medium">{p.title}</span>
                <span className="text-sm text-ink-3 shrink-0">{p.category} · {readTime(p)}</span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </main>
  );
}
