import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import Breadcrumb from '../components/Breadcrumb';
import { sortedPosts } from '../data/posts';
import { blogIndexSchemas } from '../data/schemas';
import { scrollToTopInstant } from '../lib/lenisInstance';
import { readTime } from '../lib/readTime';
import { useSEO } from '../lib/useSEO';

const POSTS = sortedPosts();
const FOR_OWNERS = new Set(['Visibility', 'Planning']);

/** Title and description must match src/data/staticPages.ts. */
export default function BlogIndex() {
  useEffect(() => { scrollToTopInstant(); }, []);
  useSEO(
    'Journal: Websites, Search & AI Visibility | Canvex Studio',
    'Plain-English writing on websites, search and AI visibility for business owners, plus design and engineering notes, by Dillan Darcheville of Canvex Studio.',
    '/blog',
    blogIndexSchemas(POSTS)
  );

  const [first, ...rest] = POSTS;
  const groups = [
    { title: 'For business owners', posts: rest.filter((p) => FOR_OWNERS.has(p.category)) },
    { title: 'Design notes', posts: rest.filter((p) => !FOR_OWNERS.has(p.category)) },
  ];
  return (
    <main className="max-w-7xl mx-auto px-6 md:px-12 pt-32 md:pt-40 pb-24 md:pb-32">
      <Breadcrumb items={[{ label: 'Home', to: '/' }, { label: 'Journal' }]} />
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 mb-16 md:mb-24 enter">
        <h1 className="t-h1 lg:col-span-7">Journal</h1>
        <p className="t-lead lg:col-span-5">
          Plain answers about websites, search and AI for people who run a business, and notes on
          design and code for people who build them.
        </p>
      </div>

      <article className="group relative on-paper rounded-xl p-8 md:p-12 lg:p-16 mb-6 enter enter-2">
        <p className="text-sm text-paper-ink-2 mb-6">{first.category} · {first.date} · {readTime(first)}</p>
        <h2 className="t-h2 max-w-4xl mb-5">
          <Link to={`/blog/${first.slug}`} className="after:absolute after:inset-0 after:content-['']">{first.title}</Link>
        </h2>
        <p className="t-lead max-w-2xl">{first.description}</p>
      </article>

      {groups.map((group) => (
      <section key={group.title} className="mt-16 md:mt-20">
      <h2 className="t-h3 pb-6 border-b border-line-strong">{group.title}</h2>
      <ol>
        {group.posts.map((post) => (
          <li key={post.slug} className="border-b border-line">
            <article className="group relative grid grid-cols-1 lg:grid-cols-12 gap-x-8 gap-y-3 py-9 md:py-11">
              <p className="lg:col-span-3 text-sm text-ink-3 lg:pt-1.5">{post.category}<span className="lg:hidden"> · </span><br className="hidden lg:block" />{post.date} · {readTime(post)}</p>
              <h3 className="lg:col-span-5 t-h3 text-balance">
                <Link to={`/blog/${post.slug}`} className="group-hover:text-accent transition-colors after:absolute after:inset-0 after:content-['']">{post.title}</Link>
              </h3>
              <p className="lg:col-span-4 text-[0.9375rem] text-ink-2">{post.description}</p>
            </article>
          </li>
        ))}
      </ol>
      </section>
      ))}
    </main>
  );
}
