// Blog post content. Imported by src/pages/BlogPost.tsx at runtime and by
// scripts/prerender.ts at build time. Keep free of React imports.

export interface Post {
  slug: string;
  title: string;
  seoTitle: string;
  description: string;
  date: string;
  isoDate: string;
  category: string;
  /** Markdown: ## and ### headings, lists, **bold**, `code` and [links](/path). */
  content: string;
}

/** Newest first. */
export function sortedPosts(): Post[] {
  return Object.values(POSTS).sort((a, b) => b.isoDate.localeCompare(a.isoDate));
}

export const POSTS: Record<string, Post> = {
  '1': {
    slug: 'glassmorphism-in-ui-design',
    title: 'The Future of Glassmorphism in UI Design',
    seoTitle: 'Glassmorphism in UI Design 2026 | Canvex Studio',
    description: 'Why frosted-glass interfaces stuck around, and how to use the effect without hurting speed or making text hard to read.',
    date: 'Apr 24, 2026',
    isoDate: '2026-04-24',
    category: 'Design Trends',
    content: `
      Glassmorphism started as a visual trend, but it stuck around because it solves a real problem: layering. Blur, transparency, and depth let you stack UI elements without hard edges cutting them apart, the way frosted glass does in the physical world.

      ## The Evolution of the Blur

      At first it was mostly decorative. Now designers use it more deliberately, as a way to separate foreground from background. A blurred layer behind a card pushes that card forward, so the eye lands on the right element without extra effort.

      ## Engineering the Effect

      Getting the effect to run smoothly takes some care. backdrop-filter looks great, but it's one of the more expensive CSS properties to paint. Keep your blur() and saturate() values modest so the effect still renders smoothly on lower-powered devices.

      ### Best Practices

      1.  **Subtle Backgrounds:** The background needs enough texture or color variation for the blur to be noticeable.
      2.  **Semi-transparent Borders:** A 1px white border with low opacity helps define the edge of the glass element.
      3.  **Accessibility First:** Ensure text contrast remains high, regardless of what's behind the glass panel.

      Handled carefully, glassmorphism is a solid tool for layering interfaces without hard edges. Handled carelessly, it's just blur for blur's sake.
    `
  },
  '2': {
    slug: 'micro-interactions-with-framer-motion',
    title: 'Engineering Flawless Micro-Interactions with Framer Motion',
    seoTitle: 'Micro-Interactions with Framer Motion | Canvex Studio',
    description: 'Three Framer Motion patterns that make an interface feel responsive, and why small movements matter more than big ones.',
    date: 'Apr 10, 2026',
    isoDate: '2026-04-10',
    category: 'Development',
    content: `
      You don't consciously notice most micro-interactions. A button that pulses on hover, a menu that slides with actual weight to it, these are small details, but they're the difference between a product that feels crafted and one that feels assembled from a kit.

      ## Why Motion Matters

      Motion is how an interface tells you something happened: a save went through, a step loaded, an item got removed. Strip it out and everything feels stiff.

      ## The Framer Motion Approach

      Framer Motion's declarative API turns what would be a mess of manual timing into a few lines of config. The useSpring hook in particular is worth learning: it produces motion that feels physical, not like a plain easing curve.

      ### Core Patterns

      1.  **Staggered Lists:** Animate children with staggerChildren to guide the eye through content reveals.
      2.  **Layout Animations:** Use the layout prop to automatically animate between different states without calculating positions manually.
      3.  **Exit Animations:** AnimatePresence enables components to animate out before unmounting, critical for smooth transitions.

      The goal is restraint. Motion should support what's happening on screen, not become the main event.
    `
  },
  '3': {
    slug: 'typography-in-minimalist-portfolios',
    title: 'Why Typography is the Backbone of Minimalist Portfolios',
    seoTitle: 'Typography in Minimalist Portfolios | Canvex Studio',
    description: 'Notes on choosing and pairing typefaces for simple, spare websites, where size, weight and spacing have to do most of the work.',
    date: 'Mar 28, 2026',
    isoDate: '2026-03-28',
    category: 'Typography',
    content: `
      Typography does more work than people give it credit for. Before color, before imagery, before layout is even locked, the typeface you pick sets the tone for everything that follows.

      ## The Hierarchy Principle

      Minimalist portfolios live or die on hierarchy. With nothing else to lean on, the relationship between heading weight, body size, and line height has to carry the whole page. Pair a strong display font with a quiet body type and you get contrast without adding noise.

      ## Choosing the Right Pair

      The best pairings share some DNA without matching outright. A geometric sans headline over a humanist body font gives you tension that reads as interesting instead of clashing. Two fonts with the same personality just compete with each other.

      ### Rules to keep

      1.  **Size contrast:** Headlines should be dramatically larger than body text, not just slightly.
      2.  **Weight contrast:** If both fonts are the same weight, the hierarchy collapses.
      3.  **Whitespace:** Leading and letter-spacing are as important as the typeface itself.

      Get the size and weight contrast right, and most of the rest of the page takes care of itself.
    `
  },
  '4': {
    slug: 'webgl-experiences-in-react',
    title: 'Building Performant WebGL Experiences in React',
    seoTitle: 'WebGL Experiences in React | Canvex Studio',
    description: 'Notes on using Three.js and React Three Fiber together, with three ways to keep 3D scenes running fast inside a React site.',
    date: 'Mar 15, 2026',
    isoDate: '2026-03-15',
    category: 'Creative Coding',
    content: `
      WebGL lets you build genuinely immersive 3D scenes in the browser, but only if the architecture underneath is solid. Dropping it into a React app means keeping the render loop separate from the component tree, because the two don't share a mental model.

      ## The Canvas Problem

      React re-renders declaratively and diffs the result. WebGL just runs, continuously and imperatively, frame after frame. Making those two coexist is the real problem with WebGL in React.

      ## Three.js and React Three Fiber

      React Three Fiber wraps Three.js in an API that actually feels like React: components become meshes, hooks drive the animation loop, and the whole scene graph is managed declaratively instead of by hand.

      ### Performance Priorities

      1.  **Instanced Meshes:** Render thousands of objects with a single draw call using InstancedMesh.
      2.  **Frustum Culling:** Three.js handles this automatically, but understanding it helps you structure scenes efficiently.
      3.  **Texture Compression:** Use KTX2/Basis compressed textures to cut GPU memory and load time.

      3D in the browser can look genuinely cinematic. The hard part isn't the code, it's knowing when the extra complexity is worth it.
    `
  },
  '5': {
    slug: 'color-psychology-in-luxury-branding',
    title: 'The Psychology of Color in Luxury Branding',
    seoTitle: 'Color Psychology in Luxury Branding | Canvex Studio',
    description: 'Color sends an emotional signal before a word is read. How luxury brands use restraint, saturation and palette precision to signal premium positioning.',
    date: 'Feb 20, 2026',
    isoDate: '2026-02-20',
    category: 'Art Direction',
    content: `
      Color moves faster than words. Before anyone reads a headline or parses a layout, the palette has already sent a signal. In luxury branding, that signal has to be exact.

      ## Why Luxury Brands Use Fewer Colors

      Luxury brands tend to stick to very few colors. Chanel: black, white, beige. Rolex: gold and green. That's not an accident, restraint reads as exclusivity here the same way a limited product run does.

      ## What Saturation Signals

      High saturation reads as accessible and energetic: think fast food, kids' toys, sports brands. Low saturation reads as considered and refined. Pull the saturation down even slightly and perception shifts hard toward premium.

      ### Strategic Color Choices

      1.  **Deep Navy:** Projects authority and trust without the aggression of black.
      2.  **Warm Champagne:** Signals wealth and warmth, more approachable than cold gold.
      3.  **Charcoal over Black:** Pure black can feel harsh; charcoal retains sophistication with more nuance.

      Get the color right and the brand feels expensive before anyone reads a word of copy.
    `
  },
  '6': {
    slug: 'seo-aeo-geo-difference',
    title: 'SEO, AEO and GEO: what each one does, and which you need first',
    seoTitle: 'SEO vs AEO vs GEO, Explained Simply | Canvex Studio',
    description: 'SEO gets a page ranked, AEO gets a sentence quoted, GEO gets a business named by AI assistants. How they differ, where they overlap and where to start.',
    date: 'Dec 27, 2026',
    isoDate: '2026-12-27',
    category: 'Visibility',
    content: `
SEO gets your page into the list of results. AEO gets a sentence from your page used as the answer above that list. GEO gets your business named when someone asks an AI assistant. They are three outcomes from mostly the same work, and SEO comes first.

## The same question, asked three ways

Say you repair boilers in Queens. A customer with no heat might do any of these:

- Search Google for "boiler repair Queens" and pick from the list. That is **SEO**.
- Search "how much does boiler repair cost" and read the box at the top. That is **AEO**, answer engine optimization.
- Ask ChatGPT "who should I call to fix a boiler in Queens tonight?" That is **GEO**, generative engine optimization.

One customer, one problem, three places you could be missing.

## What each one asks of your website

**SEO** asks whether Google can find, understand and trust the page. That means one clear page per service, titles that say what the page is, fast loading, and business details that match everywhere.

**AEO** asks whether there is something worth lifting. A page that says "pricing depends on many factors, contact us" gives an answer box nothing to use. A page that says "most repairs cost between X and Y, and here is what moves the price" does.

**GEO** asks whether a machine can be sure who you are. Assistants piece together your site, your listings and what other people say about you. If those disagree, you are a risky name to mention.

## Where they overlap

Most of the work counts three times. A clear page about one service helps you rank, gives the answer box a sentence to quote, and gives an assistant a fact to repeat. That is why it makes little sense to buy them from three different people.

The parts that belong to GEO alone are short: let the AI crawlers in, make sure your text is there without JavaScript, and keep your details consistent across the web.

## Which to do first

1. **Fix access.** If Google or the AI crawlers cannot read the page, nothing else matters. The [free audit](/free-audit) checks this in about 30 seconds.
2. **Give each service its own page.** One page that lists everything is hard to rank for any single service.
3. **Answer the questions you get on every call.** Price, timing, area covered, what happens next. Put the answer in the first sentence.
4. **Make your details match.** Name, address, phone, hours and services, the same on your site, your Google profile and every directory.
5. **Then measure.** Search Console shows what you appear for. For AI assistants, ask the same few questions each month and write down what comes back.

## What nobody can promise

Not a position on Google, and not a mention from ChatGPT. Anyone who guarantees either is guessing with your money. What you can control is whether your site is readable, specific and consistent, and that is most of the job.

If you want to see how the pieces fit together, there is a page on each: [SEO](/services/seo), [AEO](/services/aeo) and [GEO](/services/geo).
`,
  },
  '7': {
    slug: 'can-chatgpt-read-your-website',
    title: 'Can ChatGPT read your website? Check in five minutes',
    seoTitle: 'Can ChatGPT Read Your Website? 4 Checks | Canvex Studio',
    description: 'Four checks you can do yourself, with no tools to buy: robots.txt, page source, structured data and a direct question. What each result means and how to fix it.',
    date: 'Dec 27, 2026',
    isoDate: '2026-12-27',
    category: 'Visibility',
    content: `
You can find out in about five minutes with nothing but a browser. Check four things: whether AI crawlers are allowed in, whether your text is there without JavaScript, whether your code says who you are, and what the assistants already say about you.

## 1. Are the crawlers allowed in?

Go to your website address and add \`/robots.txt\` to the end. This small file tells crawlers what they may read.

Look for these names: \`OAI-SearchBot\` (ChatGPT search), \`PerplexityBot\` (Perplexity), \`Claude-SearchBot\` (Claude) and \`Googlebot\` (Google Search and AI Overviews). If one is followed by \`Disallow: /\`, it is asked to stay away from your whole site. Check \`User-agent: *\` too: that rule covers every crawler not named separately.

You may also see \`GPTBot\`, \`ClaudeBot\` and \`Google-Extended\`. Those are mainly about training AI models. Blocking them does not remove you from ChatGPT search or Google.

A clean file is a good sign, not proof. A hosting company or security plugin can block crawlers without mentioning it here.

## 2. Is your text there without JavaScript?

Open your homepage, right-click and choose **View page source**. Press Ctrl+F (Cmd+F on a Mac) and search for a sentence you can see on the page.

If you find it, good. If the source is mostly code and your sentence is missing, your site builds its text in the browser. Google can usually cope with that. Most AI crawlers do not run JavaScript, so they see an empty page.

This is the most serious problem on the list, and the one owners are least likely to know about, because the site looks perfect to them.

## 3. Does your code say who you are?

In the same page source, search for \`application/ld+json\`. That is structured data: a labeled summary of your business with its name, address, services and founder.

It will not make an assistant recommend you. It does remove the guesswork about whether "Smith & Co" on your site is the same "Smith and Company" in a directory.

## 4. What do they already say?

Ask ChatGPT, Perplexity and Gemini the same three questions:

- What does [your business name] do, and where is it?
- Who are the best [what you do] in [your area]?
- How much does [your service] cost in [your area]?

Write down the answers and the sources they list. The sources matter most. If an assistant quotes a directory page about you that is five years out of date, fixing that page may do more good than changing your own site.

Ask again next month. Answers change from day to day, so one reply proves very little.

## What to fix first

Take them in order: access, then text, then structured data, then listings. If a search crawler is blocked, fix that before anything else.

If you would rather not read page source, the [free audit](/free-audit) runs the first three checks for you, along with speed and security. What is involved in fixing them is on the [GEO page](/services/geo).
`,
  },
  '8': {
    slug: 'what-a-small-business-website-costs',
    title: 'What a small business website costs, and what moves the price',
    seoTitle: 'What a Small Business Website Costs | Canvex Studio',
    description: 'At Canvex, a focused site starts at $1,500, a full build runs $3,500 to $10,000+, and stores start at $3,500. Here is what moves a quote up or down.',
    date: 'Dec 27, 2026',
    isoDate: '2026-12-27',
    category: 'Planning',
    content: `
At Canvex Studio, a focused landing page or portfolio site starts at $1,500. A full site for an established business runs from $3,500 to $10,000 or more, and online stores start at $3,500. Other studios charge less or more for the same words, so it helps to know what is behind a number.

## What moves the price up

- **The number of different page designs.** Ten service pages that share one layout cost far less than ten pages that each need their own.
- **Writing.** If the words exist and are good, you save money. If they have to be researched and written, that is real work.
- **Selling online.** Products, payments, shipping and tax all have to be set up and tested.
- **Connections to other systems.** Booking tools, customer lists, membership areas and spreadsheets each add a little.
- **Rules.** Finance, health and legal sites need disclosures and careful wording built in from the start.

## What brings it down

- Knowing the one thing you want a visitor to do.
- Having decent photos of your work, your place and your people.
- One person who can say yes. Projects slow down when five people approve every page.
- Starting smaller. A sharp five-page site that launches this month beats a twenty-page site that never does.

## The costs after launch

Ask about these before you sign with anyone:

- **Your domain name**, renewed yearly. Make sure it is registered to you, not to your designer.
- **Hosting.** For many small business sites this is low. For a busy store it is not.
- **Subscriptions.** Page builders, plugins and store platforms charge every month. Add up three years, not one.
- **Changes.** Find out what a small edit costs and how long it takes.

## How to compare two quotes

Put these questions to both:

1. Who will design it, and who will build it? Can I speak to them?
2. Do I own the site, the code and the domain when it is finished?
3. Is search setup included, and what exactly does that mean?
4. What happens if I am not happy with the first design?
5. What will I pay each year after launch?

A low quote with vague answers is usually the expensive one.

## Getting a real number

The honest answer to "what will mine cost?" takes a conversation, because it depends on the list above. The call is free, takes 30 minutes, and you get the scope and price in writing before you commit to anything. You can also see [what a build includes](/services/web-design) or run the [free audit](/free-audit) on the site you have now.
`,
  },
};
