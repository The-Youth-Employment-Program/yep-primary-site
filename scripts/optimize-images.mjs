#!/usr/bin/env node
/**
 * Convert raster media in public/uploads to WebP and update references.
 *
 * - Resizes photos so the longest edge is at most --max-width (default 2000px)
 * - Applies EXIF orientation, strips metadata, and writes WebP at --quality
 * - Rewrites local image paths in content and component source files
 * - Removes the original image only when no references to it remain
 *
 * Usage:
 *   npm run optimize:images
 *   npm run optimize:images -- --dry-run
 *   npm run optimize:images -- --keep-originals
 */

import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const mediaRoot = path.join(projectRoot, "public", "uploads");
const textRoots = ["content", "pages", "components", "tina/collections"].map((dir) =>
  path.join(projectRoot, dir)
);
const textExtensions = new Set([".json", ".js", ".jsx", ".ts", ".tsx", ".md", ".mdx", ".css"]);
const rasterExtensions = new Set([".jpg", ".jpeg", ".png"]);

const args = new Set(process.argv.slice(2));
const dryRun = args.has("--dry-run");
const keepOriginals = args.has("--keep-originals");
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
  const mediaFiles = (await walk(mediaRoot)).filter((file) =>
    rasterExtensions.has(path.extname(file).toLowerCase())
  );
  const textFiles = (
    await Promise.all(textRoots.map((dir) => walk(dir).catch(() => [])))
  )
    .flat()
    .filter((file) => textExtensions.has(path.extname(file).toLowerCase()));

  const textContents = new Map();
  for (const file of textFiles) textContents.set(file, await fs.readFile(file, "utf8"));

  let originalBytes = 0;
  let webpBytes = 0;
  let converted = 0;
  let skipped = 0;
  const conversions = [];
  const outputNames = new Set();

  for (const file of mediaFiles) {
    const ext = path.extname(file);
    const output = file.slice(0, -ext.length) + ".webp";
    if (outputNames.has(output)) {
      console.warn(`skip (duplicate output): ${path.relative(projectRoot, file)}`);
      skipped++;
      continue;
    }
    outputNames.add(output);

    const originalStat = await fs.stat(file);
    originalBytes += originalStat.size;

    if (dryRun) {
      console.log(`would convert ${path.relative(projectRoot, file)} -> ${path.relative(projectRoot, output)}`);
      converted++;
      continue;
    }

    try {
      await sharp(file)
        .rotate()
        .resize({ width: maxWidth, height: maxWidth, fit: "inside", withoutEnlargement: true })
        .webp({ quality, effort: 5 })
        .toFile(output);
      const stats = await fs.stat(output);
      webpBytes += stats.size;
      converted++;
      conversions.push({
        original: file,
        output,
        reference: path.relative(path.join(projectRoot, "public"), file).split(path.sep).join("/"),
        webpReference: path
          .relative(path.join(projectRoot, "public"), output)
          .split(path.sep)
          .join("/"),
      });
      console.log(
        `converted ${path.relative(projectRoot, file)} (${formatBytes(originalStat.size)} -> ${formatBytes(stats.size)})`
      );
    } catch (error) {
      console.warn(`failed ${path.relative(projectRoot, file)}: ${error.message}`);
      skipped++;
    }
  }

  if (dryRun) {
    console.log(`\nDry run: ${converted} images would be converted, ${skipped} skipped.`);
    return;
  }

  // Rewrite every reference (absolute, relative, or ./-prefixed) to the WebP file.
  let updatedFiles = 0;
  for (const [file, contents] of textContents) {
    let next = contents;
    for (const { reference, webpReference } of conversions) {
      next = next.split(reference).join(webpReference);
    }
    if (next !== contents) {
      await fs.writeFile(file, next);
      textContents.set(file, next);
      updatedFiles++;
    }
  }

  // Only delete originals once no source file still references them.
  let removed = 0;
  let retained = 0;
  let reclaimedBytes = 0;
  for (const conversion of conversions) {
    const stillReferenced = [...textContents.values()].some((contents) =>
      contents.includes(conversion.reference)
    );
    if (stillReferenced) {
      console.warn(`kept original (still referenced): ${conversion.reference}`);
      retained++;
      continue;
    }
    if (keepOriginals) {
      retained++;
      continue;
    }
    const originalStat = await fs.stat(conversion.original);
    await fs.unlink(conversion.original);
    reclaimedBytes += originalStat.size - (await fs.stat(conversion.output)).size;
    removed++;
  }

  console.log("\nImage optimization complete");
  console.log(`  converted:          ${converted}`);
  console.log(`  skipped:            ${skipped}`);
  console.log(`  source files edited:${updatedFiles}`);
  console.log(`  originals removed:  ${removed}`);
  console.log(`  originals retained: ${retained}`);
  console.log(`  original size:      ${formatBytes(originalBytes)}`);
  console.log(`  webp size:          ${formatBytes(webpBytes)}`);
  console.log(`  net reclaimed:      ${formatBytes(reclaimedBytes)}`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
