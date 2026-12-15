/**
 * Content links are sometimes authored as relative paths ("./about",
 * "team/partners"). Those resolve against the current route in the browser,
 * which breaks on nested pages. Normalize them to root-relative paths.
 */
export function normalizeHref(href, fallback = "#") {
  if (!href) return fallback;
  const value = String(href).trim();
  if (!value) return fallback;
  // Absolute URLs, protocol-relative URLs, anchors, and root-relative paths.
  if (/^(?:[a-z][a-z0-9+.-]*:|\/\/|#|\/)/i.test(value)) return value;
  return "/" + value.replace(/^\.?\//, "");
}
