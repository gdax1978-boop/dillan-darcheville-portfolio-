import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';

/**
 * The small Markdown subset our articles use, rendered to real elements: ## and ###
 * headings, - and 1. lists, **bold**, `code` and [links](/path). Content is our own
 * (src/data/posts.ts). Raw HTML is never interpreted.
 */
function inline(text: string): ReactNode[] {
  return text.split(/(\*\*[^*]+\*\*|`[^`]+`|\[[^\]]+\]\([^)\s]+\))/g).filter(Boolean).map((part, i) => {
    if (part.startsWith('**')) return <strong key={i}>{part.slice(2, -2)}</strong>;
    if (part.startsWith('`')) return <code key={i}>{part.slice(1, -1)}</code>;
    const link = /^\[([^\]]+)\]\(([^)\s]+)\)$/.exec(part);
    if (link) {
      return link[2].startsWith('/')
        ? <Link key={i} to={link[2]}>{link[1]}</Link>
        : <a key={i} href={link[2]} target="_blank" rel="noopener noreferrer">{link[1]}</a>;
    }
    return part;
  });
}

export default function Markdown({ children }: { children: string }) {
  const out: ReactNode[] = [];
  let list: { ordered: boolean; items: string[] } | null = null;
  const flush = () => {
    if (!list) return;
    const items = list.items.map((t, i) => <li key={i}>{inline(t)}</li>);
    out.push(list.ordered ? <ol key={out.length}>{items}</ol> : <ul key={out.length}>{items}</ul>);
    list = null;
  };

  for (const raw of children.split('\n')) {
    const line = raw.trim();
    const item = /^(?:(-)|\d+\.)\s+(.*)$/.exec(line);
    if (item) {
      const ordered = !item[1];
      if (list && list.ordered !== ordered) flush();
      list ??= { ordered, items: [] };
      list.items.push(item[2]);
      continue;
    }
    if (!line) continue; // a blank line between items does not end a list
    flush();
    if (line.startsWith('### ')) out.push(<h3 key={out.length}>{inline(line.slice(4))}</h3>);
    else if (line.startsWith('## ')) out.push(<h2 key={out.length}>{inline(line.slice(3))}</h2>);
    else out.push(<p key={out.length}>{inline(line)}</p>);
  }
  flush();
  return <div className="prose-canvex">{out}</div>;
}
