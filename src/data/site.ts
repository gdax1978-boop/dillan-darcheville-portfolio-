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

// TODO(dillan): one honest line about when you can start new work, e.g.
// 'Booking projects for February'. Empty = hidden on the live site (the dev server
// shows a dashed reminder where it will appear). Update it whenever it changes.
export const AVAILABILITY = '';

export interface SocialLink {
  label: 'LinkedIn' | 'Instagram' | 'X' | 'GitHub' | 'Dribbble';
  /** Empty until Dillan confirms the profile. Empty entries never render in production. */
  url: string;
}

// TODO(dillan): paste the real profile URLs. A link only appears on the live site
// once its URL is filled in; locally (dev server) empty slots show as a reminder.
// Add the same URLs to the Person/Organization `sameAs` in index.html.
export const SOCIAL_LINKS: SocialLink[] = [
  { label: 'LinkedIn', url: '' },
  { label: 'Instagram', url: '' },
  { label: 'X', url: '' },
];

export const SITE = 'https://www.canvexstudio.com';

/** Default share image, 1200x630. */
export const OG_IMAGE = `${SITE}/og.jpg`;
