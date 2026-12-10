import { scrollToTopInstant } from '../lib/lenisInstance';
import { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Clock } from 'lucide-react';
import { useSEO } from '../lib/useSEO';
import { POSTS } from '../data/posts';
import { findPost } from '../data/lookup';
import { blogPostSchemas } from '../data/schemas';
import NotFound from '../components/NotFound';

export default function BlogPost() {
  const { id } = useParams();

  useEffect(() => {
    scrollToTopInstant();
  }, []);

  const found = findPost(id);
  const notFound = !found;
  const post = found ?? POSTS['1'];

  const [articleSchema, breadcrumbSchema] = blogPostSchemas(post);

  useSEO(
    notFound ? 'Article Not Found | Canvex Studio' : post.seoTitle,
    notFound
      ? 'This article could not be found. Browse the Canvex Studio journal for writing on web design and development.'
      : post.description,
    notFound ? undefined : `/blog/${post.slug}`,
    notFound ? undefined : [articleSchema, breadcrumbSchema],
    notFound ? undefined : post.image,
    'article',
    notFound
  );

  if (notFound) {
    return <NotFound kind="article" backTo="/blog" backLabel="Back to the Journal" />;
  }

  return (
    <main className="min-h-screen pt-32 pb-20 bg-base text-ink relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-accent/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="max-w-3xl mx-auto px-6 md:px-12 relative z-10">
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-ink-2 mb-6 font-medium uppercase tracking-widest">
          <Link to="/" className="hover:text-accent transition-colors">Home</Link>
          <span>/</span>
          <Link to="/blog" className="hover:text-accent transition-colors">Journal</Link>
          <span>/</span>
          <span className="text-ink-2 truncate max-w-[200px]">{post.title}</span>
        </nav>

        <Link to="/blog" className="inline-flex items-center gap-2 text-ink-2 hover:text-accent transition-all mb-8 uppercase tracking-widest text-xs font-bold">
          <ArrowLeft className="w-4 h-4" /> Back to Journal
        </Link>

        <div className="enter">
          <div className="flex items-center gap-4 text-xs font-bold uppercase tracking-widest text-accent mb-6">
            <span className="">{post.category}</span>
            <span className="w-1 h-1 rounded-full bg-white/30"></span>
            <span className="flex items-center gap-1 text-ink-2"><Clock className="w-3 h-3" /> {post.readTime}</span>
          </div>

          <h1 className="text-4xl md:text-6xl font-display font-[560] tracking-[-0.035em] mb-8 text-ink">
            {post.title}
          </h1>

          <p className="text-ink-2 font-medium mb-12">{post.date}</p>
        </div>
      </div>

      <div
        className="enter enter-2 w-full h-[50vh] md:h-[70vh] mb-16 max-w-5xl mx-auto rounded-3xl overflow-hidden"
      >
        <img src={post.image} alt={post.title} className="w-full h-full object-cover" loading="eager" decoding="async" />
      </div>

      <div className="max-w-3xl mx-auto px-6 md:px-12 relative z-10">
        <div className="prose prose-invert prose-lg prose-headings:font-display prose-a:text-accent">
          {post.content.split('\n').map((paragraph, idx) => {
            if (paragraph.trim().startsWith('## ')) {
              return <h2 key={idx} className="text-3xl font-bold mt-12 mb-6 text-ink">{paragraph.replace('## ', '')}</h2>;
            }
            if (paragraph.trim().startsWith('### ')) {
              return <h3 key={idx} className="text-2xl font-bold mt-8 mb-4 text-ink">{paragraph.replace('### ', '')}</h3>;
            }
            if (paragraph.trim().startsWith('1.') || paragraph.trim().startsWith('2.') || paragraph.trim().startsWith('3.')) {
              return <p key={idx} className="font-medium text-accent ml-4">{paragraph}</p>;
            }
            if (paragraph.trim() !== '') {
              return <p key={idx} className="text-ink-2 leading-relaxed mb-6">{paragraph}</p>;
            }
            return null;
          })}
        </div>

        <div className="mt-20 pt-12 border-t border-line flex flex-col sm:flex-row items-start sm:items-center gap-6 justify-between">
          <div>
            <p className="text-ink-3 text-sm mb-1">Written by</p>
            <p className="text-ink font-semibold">Dillan Darcheville</p>
            <p className="text-ink-3 text-sm">Web Designer &amp; Developer, <span className="text-accent">Canvex Studio, New York</span></p>
          </div>
          <Link
            to="/#contact"
            className="inline-flex items-center gap-2 px-6 py-3 bg-accent text-accent-ink rounded-full font-medium text-sm transition-all whitespace-nowrap"
          >
            Start a Project
          </Link>
        </div>

        {/* Related posts */}
        <div className="mt-16">
          <p className="text-ink-2 text-xs font-bold uppercase tracking-widest mb-6">More from the Journal</p>
          <div className="flex flex-col gap-3">
            {Object.entries(POSTS)
              .filter(([, p]) => p.slug !== post.slug)
              .slice(0, 3)
              .map(([id, p]) => (
                <Link
                  key={id}
                  to={`/blog/${p.slug}`}
                  className="flex items-center gap-4 p-4 rounded-xl border border-line hover:border-accent/40 bg-elev hover:bg-elev transition-all group"
                >
                  <img src={p.image.replace('w=2000', 'w=120')} alt={p.title} width={60} height={60} className="w-14 h-14 object-cover rounded-lg shrink-0" loading="lazy" />
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-widest text-accent mb-1">{p.category}</p>
                    <p className="text-sm font-medium text-ink group-hover:text-accent transition-colors leading-snug">{p.title}</p>
                  </div>
                </Link>
              ))}
          </div>
        </div>
      </div>
    </main>
  );
}
