#!/usr/bin/env node
/**
 * Generate small build-time site data used by shared layout components.
 * Currently this only tracks whether the hiring banner should be shown.
 *
 * The output is deterministic so it does not create noisy diffs.
 */

import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const jobsDir = path.join(projectRoot, "content", "jobs");
const outputFile = path.join(projectRoot, "lib", "generated", "site-data.json");

async function main() {
  const entries = await fs.readdir(jobsDir).catch(() => []);
  let activeJobCount = 0;

  for (const entry of entries) {
    if (!entry.endsWith(".json") || entry.startsWith(".")) continue;
    try {
      const job = JSON.parse(await fs.readFile(path.join(jobsDir, entry), "utf8"));
      if (job.active === true) activeJobCount++;
    } catch (error) {
      console.warn(`Could not read job ${entry}: ${error.message}`);
    }
  }

  const data = {
    hasActiveJobs: activeJobCount > 0,
    activeJobCount,
  };

  await fs.mkdir(path.dirname(outputFile), { recursive: true });
  await fs.writeFile(outputFile, JSON.stringify(data, null, 2) + "\n");
  console.log(`site-data: ${activeJobCount} active job(s)`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
