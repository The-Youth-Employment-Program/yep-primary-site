/**
 * Location visibility helpers.
 *
 * The schema still uses the historical `branch` field names so existing
 * content keeps working. "Location" is the public-facing term.
 *
 * A location is active unless it explicitly sets `active: false`. Inactive
 * locations stay in the codebase and content but are not listed or built.
 */
export function isActiveLocation(location) {
  return location?.active !== false;
}

export function activeLocationEdges(connection) {
  return (connection?.edges ?? []).filter(({ node }) => isActiveLocation(node));
}

export function isVisibleJob(job) {
  return Boolean(job?.active) && isActiveLocation(job?.branch);
}

export function isPublishedArticle(article) {
  return Boolean(article?.published) && isActiveLocation(article?.branch);
}
