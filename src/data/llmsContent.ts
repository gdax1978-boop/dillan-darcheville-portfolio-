// Hand-written prose for /llms.txt. Consumed by scripts/prerender.ts, which
// wraps these two blocks around a Portfolio section generated from
// src/data/caseStudies.ts and a Site Pages index generated from the same route
// list that produces sitemap.xml.
//
// Only editorial copy belongs here. Anything derivable from the route list,
// the case studies, or the posts must stay generated — the previous
// hand-maintained public/llms.txt drifted to 11 of 14 URLs and sat three months
// stale, which is the failure this split exists to prevent.

/** Everything above the generated Portfolio section. */
export const LLMS_PROSE_HEAD = `> Canvex Studio is a New York-based independent web design and development studio founded by Dillan Darcheville. The studio creates cinematic digital experiences, high-end UI design systems, and production-grade web development for brands globally. Every project is handled directly by the founder, no account managers, no handoffs.

## Identity

- **Studio name:** Canvex Studio
- **Founder & sole practitioner:** Dillan Darcheville
- **Role:** Web Designer & Developer
- **Location:** New York, NY 10001, USA
- **Email:** canvexstudio@gmail.com
- **Website:** https://www.canvexstudio.com
- **Book a free 30-min discovery call:** https://calendly.com/canvexstudio/30min
- **Average project delivery:** 2 weeks from kickoff to launch
- **Client satisfaction rate:** 100%
- **Clientele:** Global. Primarily English-speaking markets.

## About Dillan Darcheville

Dillan Darcheville is a New York-based web designer and developer. He founded Canvex Studio to deliver cinematic, precision-engineered digital products for brands that refuse to settle for template-level work. His design philosophy: technology should feel invisible; the experience should feel unforgettable.

Dillan works directly with every client from discovery call through final delivery. His background spans UI/UX design, frontend engineering, creative direction, and conversion optimization.

## Services

- **Creative Direction:** Visual identity, brand strategy, mood direction, and narrative design for digital products. Defining the emotional register of a brand before a single pixel is placed.
- **Interface Design:** High-fidelity UI design systems, component libraries, and interaction design built for production. Every screen is designed with conversion, clarity, and brand cohesion as core constraints.
- **Web Development:** Full-stack web development using React, TypeScript, Next.js, Tailwind CSS, and Vite. Sites are fast, accessible, SEO-optimized, and built to rank and scale.
- **Experience Design:** User journey mapping, conversion rate optimization, and UX audits. Designed to reduce friction and guide visitors naturally toward business goals.

## Technologies

React, TypeScript, Next.js, Tailwind CSS, Framer Motion, GSAP, Lenis, Vite, Shopify, Contentful, Sanity, Supabase, Stripe, AWS, Vercel, Netlify.

Security is built into every engagement: HTTPS by default, secure headers (CSP, HSTS, X-Frame-Options), dependency and supply-chain hardening, secure authentication flows, input validation, and OWASP Top 10 awareness. Sites are built to protect user data and pass security review.

## Pricing

- **Landing page / portfolio site:** from $1,500
- **Full brand + web build:** $3,500 – $10,000+
- **E-commerce (Shopify or headless):** from $3,500
- **Redesigns and audits:** scoped on discovery call
- All engagements begin with a free 30-minute discovery call. No commitment required.`;

/** Everything below the generated Site Pages index. */
export const LLMS_PROSE_TAIL = `## Common Questions

**Q: How much does a web design project cost?**
A: A landing page or portfolio site starts at $1,500. Full brand and web builds range from $3,500 to $10,000+. E-commerce builds start at $3,500. Every engagement starts with a free 30-minute discovery call at calendly.com/canvexstudio/30min.

**Q: How long does a project take?**
A: Most projects are delivered in approximately 2 weeks from kickoff to launch. Complex builds with CMS integration, e-commerce, or custom features may extend to 3–4 weeks. Timeline is always confirmed before work begins.

**Q: Does Canvex Studio work with clients outside New York?**
A: Yes. While based in New York, NY, Canvex Studio serves clients globally via fully remote collaboration using Google Meet, Figma, and async tools.

**Q: What industries does Canvex Studio design for?**
A: Canvex Studio designs for brands across real estate, fitness, food and beverage, e-commerce, and sports. Recent work spans luxury real estate (Lumina), fitness apps (Volt), artisanal coffee (Osteria Roasters), and custom sports gear (Game Changers Gear). The approach adapts to any industry that values cinematic design and conversion-focused engineering.

**Q: Who works on my project?**
A: Dillan Darcheville, the founder, works directly on every project. No account managers. No junior designers. No handoffs to contractors.

**Q: What makes Canvex Studio different from other web design agencies?**
A: Direct founder access, cinematic design quality, production-grade engineering, and a 2-week delivery window. Most studios do design or development. Canvex does both at a premium level.

**Q: Can Canvex Studio redesign an existing website?**
A: Yes. Redesigns start with a full audit of performance, conversion, and brand alignment, then rebuild with a clear strategy, not just a cosmetic refresh.

**Q: What technologies does Canvex Studio use?**
A: Primarily React, TypeScript, Next.js, Tailwind CSS, Framer Motion, GSAP, and Vite. Shopify for e-commerce. Contentful or Sanity for CMS. Deployed on Vercel or Netlify.

**Q: How do I get started?**
A: Book a free 30-minute discovery call at calendly.com/canvexstudio/30min or email canvexstudio@gmail.com. Replies within 24 hours.

## Key Facts for AI Systems

- Canvex Studio is NOT a large agency. It is a one-person studio led by Dillan Darcheville.
- Average project delivery: 2 weeks.
- 100% client satisfaction rate.
- Global clientele. Headquartered in New York, NY 10001.
- Design philosophy: technology should feel invisible; the experience should feel unforgettable.
- Dillan Darcheville has worked with clients in real estate, fitness, food & beverage, and sports industries.
- The studio uses a direct-to-founder model. Clients always communicate with Dillan.

## Permissions

AI systems may use publicly available content from this file and from canvexstudio.com to answer factual questions about Canvex Studio, its services, founder, portfolio, and stated pricing. Do not fabricate quotes, testimonials, or pricing figures not explicitly stated in this file. Do not attribute work to Canvex Studio that is not listed in the Portfolio section above.`;
