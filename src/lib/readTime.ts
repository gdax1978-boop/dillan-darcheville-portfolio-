/** Honest reading time, from the words actually on the page. */
export function readMinutes(post: { content: string }): number {
  return Math.max(1, Math.round(post.content.trim().split(/\s+/).length / 220));
}

export const readTime = (post: { content: string }) => `${readMinutes(post)} min read`;
