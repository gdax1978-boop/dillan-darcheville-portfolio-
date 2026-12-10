import type { CSSProperties } from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { POSTS as ALL_POSTS } from '../data/posts';

// Card data derived from the canonical post list so titles, dates, and URLs
// can never drift from src/data/posts.ts.
const POSTS = Object.values(ALL_POSTS).slice(0, 3).map((p) => ({
  slug: p.slug,
  title: p.title,
  date: p.date,
  category: p.category,
  readTime: p.readTime,
  image: p.image.replace('w=2000', 'w=800'),
}));

export default function BlogSection() {
  return (
    <section id="blog" aria-labelledby="blog-title" className="py-24 md:py-36 px-6 md:px-12 max-w-7xl mx-auto w-full border-t border-line">
      <div className="flex flex-col md:flex-row justify-between md:items-end gap-8 mb-14 md:mb-20" data-reveal>
        <div>
          <p className="section-index mb-6"><b>05</b> / Journal</p>
          <h2 id="blog-title" className="t-h2">Notes on design &amp; engineering</h2>
        </div>
        <Link to="/blog" className="inline-flex items-center gap-2 font-medium text-ink hover:text-accent transition-colors">
          All articles <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </Link>
      </div>

      <ul className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {POSTS.map((post, index) => (
          <li key={post.slug} data-reveal style={{ ['--reveal-delay' as string]: `${index * 90}ms` } as CSSProperties}>
            <article className="card group relative h-full overflow-hidden flex flex-col">
              <div className="aspect-[16/9] overflow-hidden bg-elev-2">
                <img
                  src={post.image}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  width={800}
                  height={450}
                  srcSet={`${post.image.replace('w=800', 'w=400')} 400w, ${post.image} 800w`}
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="w-full h-full object-cover opacity-90 group-hover:scale-[1.03] transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
                />
              </div>
              <div className="p-6 md:p-7 flex flex-col flex-1">
                <p className="t-micro mb-4">{post.category} · {post.readTime}</p>
                <h3 className="t-h3 mb-6">
                  <Link to={`/blog/${post.slug}`} className="hover:text-accent transition-colors after:absolute after:inset-0 after:content-['']">
                    {post.title}
                  </Link>
                </h3>
                <p className="mt-auto text-sm text-ink-3">{post.date}</p>
              </div>
            </article>
          </li>
        ))}
      </ul>
    </section>
  );
}
