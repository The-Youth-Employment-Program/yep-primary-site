#!/usr/bin/env node
/**
 * Optimize raster media in the static export (out/) after `next build`.
 *
 * Uploaded images may still be JPEG/PNG in the repository and may be
 * referenced by content served from TinaCloud. This pass converts everything
 * in the exported site to WebP and rewrites references in the generated HTML,
 * JS, CSS, and JSON, so the deployed site is optimized regardless of the
 * format stored in Git.
 *
 * Usage:
 *   npm run optimize:export
 */

import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const outDir = path.join(projectRoot, "out");
const mediaDir = path.join(outDir, "uploads");
const rasterExtensions = new Set([".jpg", ".jpeg", ".png"]);
const textExtensions = new Set([".html", ".js", ".css", ".json", ".txt", ".xml"]);
const maxWidthArg = process.argv.find((arg) => arg.startsWith("--max-width="));
const qualityArg = process.argv.find((arg) => arg.startsWith("--quality="));
const maxWidth = maxWidthArg ? Number(maxWidthArg.split("=")[1]) : 2000;
const quality = qualityArg ? Number(qualityArg.split("=")[1]) : 82;

async function walk(dir) {
  const entries = await fs.readdir(dir, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) files.push(...(await walk(full)));
    else if (entry.isFile()) files.push(full);
  }
  return files;
}

function formatBytes(bytes) {
  return `${(bytes / 1024 / 1024).toFixed(2)} MB`;
}

async function main() {
  if (!(await fs.stat(mediaDir).catch(() => null))) {
    console.log("No exported uploads directory; nothing to optimize.");
    return;
  }

  const allFiles = await walk(outDir);
  const mediaFiles = (await walk(mediaDir)).filter((file) =>
    rasterExtensions.has(path.extname(file).toLowerCase())
  );
  const textFiles = allFiles.filter((file) =>
    textExtensions.has(path.extname(file).toLowerCase())
  );

  if (mediaFiles.length === 0) {
    console.log("No JPEG/PNG images found in the export; nothing to optimize.");
    return;
  }

  let originalBytes = 0;
  let webpBytes = 0;
  const conversions = [];

  for (const file of mediaFiles) {
    const ext = path.extname(file);
    const output = file.slice(0, -ext.length) + ".webp";
    const originalStat = await fs.stat(file);
    originalBytes += originalStat.size;

    await sharp(file)
      .rotate()
      .resize({ width: maxWidth, height: maxWidth, fit: "inside", withoutEnlargement: true })
      .webp({ quality, effort: 5 })
      .toFile(output);

    const stats = await fs.stat(output);
    webpBytes += stats.size;
    conversions.push({
      original: file,
      output,
      reference: path.relative(outDir, file).split(path.sep).join("/"),
      webpReference: path.relative(outDir, output).split(path.sep).join("/"),
    });
    console.log(`converted ${path.relative(outDir, file)} (${formatBytes(originalStat.size)} -> ${formatBytes(stats.size)})`);
  }

  let updatedFiles = 0;
  for (const file of textFiles) {
    let contents = await fs.readFile(file, "utf8");
    const originalContents = contents;
    for (const { reference, webpReference } of conversions) {
      contents = contents.split(reference).join(webpReference);
      // Handle JSON-escaped slashes in inline page data.
      contents = contents.split(reference.replaceAll("/", "\\/")).join(
        webpReference.replaceAll("/", "\\/")
      );
    }
    if (contents !== originalContents) {
      await fs.writeFile(file, contents);
      updatedFiles++;
    }
  }

  for (const { original } of conversions) await fs.unlink(original);

  console.log("\nExport image optimization complete");
  console.log(`  converted:        ${conversions.length}`);
  console.log(`  files rewritten:  ${updatedFiles}`);
  console.log(`  original size:    ${formatBytes(originalBytes)}`);
  console.log(`  webp size:        ${formatBytes(webpBytes)}`);
  console.log(`  saved:            ${formatBytes(originalBytes - webpBytes)}`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
