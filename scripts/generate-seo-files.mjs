#!/usr/bin/env node
/**
 * Generate public/sitemap.xml and public/robots.txt for the static export.
 *
 * The sitemap only includes routes that are actually built: active locations,
 * published articles, and active jobs.
 */

import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

async function loadSiteUrl() {
  if (process.env.NEXT_PUBLIC_SITE_URL) return process.env.NEXT_PUBLIC_SITE_URL.replace(/\/$/, "");
  try {
    const env = await fs.readFile(path.join(projectRoot, ".env"), "utf8");
    for (const line of env.split("\n")) {
      const match = line.match(/^\s*NEXT_PUBLIC_SITE_URL\s*=\s*(.+?)\s*$/);
      if (match) return match[1].replace(/^["']|["']$/g, "").replace(/\/$/, "");
    }
  } catch {
    // No .env file; use the production default.
  }
  return "https://youthemploymentprogram.org";
}

async function readJsonFiles(dir) {
  const entries = await fs.readdir(dir).catch(() => []);
  const files = [];
  for (const entry of entries) {
    if (!entry.endsWith(".json") || entry.startsWith(".")) continue;
    try {
      const data = JSON.parse(await fs.readFile(path.join(dir, entry), "utf8"));
      files.push({ slug: entry.replace(/\.json$/, ""), data });
    } catch (error) {
      console.warn(`Could not read ${entry}: ${error.message}`);
    }
  }
  return files;
}

function escapeXml(value) {
  return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

async function main() {
  const siteUrl = await loadSiteUrl();
  const paths = new Set(["/"]);

  const locations = await readJsonFiles(path.join(projectRoot, "content", "contact"));
  const activeLocationFiles = new Set(
    locations
      .filter(({ data }) => data.active !== false)
      .map(({ slug }) => `content/contact/${slug}.json`)
  );
  for (const { slug, data } of locations) {
    if (data.active !== false) paths.add(`/contacts/${slug}/`);
  }

  const pages = await readJsonFiles(path.join(projectRoot, "content", "page"));
  for (const { slug } of pages) {
    if (slug !== "home") paths.add(`/${slug}/`);
  }

  const articles = await readJsonFiles(path.join(projectRoot, "content", "articles"));
  for (const { slug, data } of articles) {
    const locationActive = !data.branch || activeLocationFiles.has(data.branch);
    if (data.published === true && locationActive) paths.add(`/articles/${slug}/`);
  }

  const jobs = await readJsonFiles(path.join(projectRoot, "content", "jobs"));
  for (const { slug, data } of jobs) {
    const locationActive = !data.branch || activeLocationFiles.has(data.branch);
    if (data.active === true && locationActive) paths.add(`/jobs/${slug}/`);
  }

  const team = await readJsonFiles(path.join(projectRoot, "content", "team"));
  for (const { slug } of team) paths.add(`/team/${slug}/`);

  for (const staticPath of [
    "/articles/",
    "/articles/newsletters/",
    "/contacts/",
    "/jobs/",
    "/team/",
    "/team/board/",
    "/team/employees/",
    "/team/partners/",
  ]) {
    paths.add(staticPath);
  }

  const urls = [...paths]
    .sort()
    .map((route) => `  <url><loc>${escapeXml(`${siteUrl}${route}`)}</loc></url>`)
    .join("\n");

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
  const robots = `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`;

  await fs.writeFile(path.join(projectRoot, "public", "sitemap.xml"), sitemap);
  await fs.writeFile(path.join(projectRoot, "public", "robots.txt"), robots);

  console.log(`sitemap: ${paths.size} URLs at ${siteUrl}/sitemap.xml`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
