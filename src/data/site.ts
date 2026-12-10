// Studio-wide facts shared by components and structured data. One place to change
// them, so the brand reads the same everywhere.

export const STUDIO = {
  name: 'Canvex Studio',
  founder: 'Dillan Darcheville',
  email: 'canvexstudio@gmail.com',
  bookingUrl: 'https://calendly.com/canvexstudio/30min',
  locality: 'New York',
  region: 'NY',
} as const;

export interface SocialLink {
  label: string;
  url: string;
}

// TODO(dillan): add only profiles that really exist and that you control
// (e.g. LinkedIn, Instagram, X, GitHub, Dribbble). Until then the footer shows no
// social links in production, and a dev-only reminder locally. Remember to add the
// same URLs to the Person/Organization `sameAs` in index.html.
export const SOCIAL_LINKS: SocialLink[] = [];
