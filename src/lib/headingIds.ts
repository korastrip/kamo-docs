import GithubSlugger from 'github-slugger';

// French pages keep the heading ids of their English page, so /docs/x#anchor and /fr/docs/x#anchor
// point at the same section. A French page must have the same headings, in the same order.

function headingText(line: string): string {
  return line
    .replace(/^#{2,6}\s+/, '')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/[`*]/g, '')
    .trim();
}

/** The ids the English page's h2-h6 headings get, in order. */
export function englishHeadingIds(source: string): string[] {
  const slugger = new GithubSlugger();
  const ids: string[] = [];
  let fence: string | null = null;
  for (const line of source.split('\n')) {
    const marker = line.match(/^\s*(`{3,}|~{3,})/);
    if (marker) {
      if (!fence) fence = marker[1];
      else if (marker[1][0] === fence[0] && marker[1].length >= fence.length) fence = null;
      continue;
    }
    if (!fence && /^#{2,6}\s/.test(line)) ids.push(slugger.slug(headingText(line)));
  }
  return ids;
}

/** Replaces the ids of the h2-h6 headings in rendered HTML, in document order. */
export function replaceHeadingIds(html: string, ids: string[]): string {
  let i = 0;
  return html.replace(/<h([2-6])([^>]*?)\sid="[^"]*"/g, (match, level, attrs) =>
    i < ids.length ? `<h${level}${attrs} id="${ids[i++]}"` : match,
  );
}
