/**
 * Rehype plugin to match heading ids with the old MkDocs setup.
 */
import { visit } from 'unist-util-visit';

function to_text(node) {
  return (node.type === "text")
    ? node.value
    : (node.children ?? []).map(to_text).join("");
}

export default function rehypeMkdocsHeadingIds() {
  return (tree) => {
    const counts = new Map();
    visit(tree, 'element', (node) => {
      if (!/^h[1-6]$/.test(node.tagName) || node.properties.id) return;
      const id = to_text(node)
        .replace(/[^\w\s-]/g, '')
        .trim()
        .toLowerCase()
        .replace(/[-\s]+/g, '-');
      const n = counts.get(id) ?? 0;
      counts.set(id, n + 1);
      node.properties.id = n ? `${id}_${n}` : id;
    });
  };
}
