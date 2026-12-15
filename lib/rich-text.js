/**
 * Flatten Tina rich-text (Slate) content to a short plain-text string for
 * meta descriptions.
 */
export function richTextToPlainText(value, maxLength = 160) {
  const parts = [];

  function walk(node) {
    if (!node) return;
    if (Array.isArray(node)) {
      node.forEach(walk);
      return;
    }
    if (typeof node === "object") {
      if (typeof node.text === "string") parts.push(node.text);
      Object.values(node).forEach(walk);
    }
  }

  walk(value);
  const text = parts.join(" ").replace(/\s+/g, " ").trim();
  if (text.length <= maxLength) return text;
  return `${text.slice(0, maxLength - 1).trimEnd()}…`;
}
