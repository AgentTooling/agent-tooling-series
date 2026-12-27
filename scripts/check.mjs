// Checks the repository. Prints every problem and exits 1 if there is one.
// Usage: node scripts/check.mjs
//
// 1. site/ matches the output of build-site.mjs.
// 2. README.md links each toolkit in brand.mjs, and its install section.
// 3. Relative links in README.md and docs/*.md resolve.
import { execFileSync } from "node:child_process";
import { existsSync, mkdtempSync, readFileSync, readdirSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { ORG_URL, tools } from "./brand.mjs";

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const read = (...p) => readFileSync(join(root, ...p), "utf8");
const problems = [];

const scratch = mkdtempSync(join(tmpdir(), "agenttooling-check-"));
try {
  execFileSync(process.execPath, [join(root, "scripts", "build-site.mjs"), scratch], { stdio: ["ignore", "ignore", "inherit"] });
  for (const f of readdirSync(scratch)) {
    if (!existsSync(join(root, "site", f)) || readFileSync(join(scratch, f), "utf8") !== read("site", f))
      problems.push(`site/${f} is out of date: run node scripts/build-site.mjs`);
  }
} finally {
  rmSync(scratch, { recursive: true, force: true });
}

const readme = read("README.md");
for (const t of tools) {
  for (const url of [`${ORG_URL}/${t.name}`, `${ORG_URL}/${t.name}#${t.install}`])
    if (!readme.includes(`(${url})`)) problems.push(`README.md does not link ${url}`);
}

for (const file of ["README.md", ...readdirSync(join(root, "docs")).filter((f) => f.endsWith(".md")).map((f) => `docs/${f}`)]) {
  for (const [, link] of read(file).matchAll(/\]\(([^)\s]+)\)|(?:src|srcset|href)="([^"]+)"/g).map((m) => [m[0], m[1] ?? m[2]])) {
    if (/^([a-z]+:|#)/.test(link)) continue;
    if (!existsSync(join(root, dirname(file), link.split("#")[0]))) problems.push(`${file}: broken link ${link}`);
  }
}

for (const p of problems) console.error(p);
console.log(problems.length ? `${problems.length} problem(s)` : `ok: ${tools.length} toolkits, site and links up to date`);
process.exitCode = problems.length ? 1 : 0;
