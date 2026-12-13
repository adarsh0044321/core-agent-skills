#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const skillsDir = path.join(root, "skills");
const bundlesPath = path.join(root, "bundles.json");
const catalogPath = path.join(root, "CATALOG.md");
const readmePath = path.join(root, "README.md");

let errors = 0;
const fail = (msg) => {
  console.error(`ERROR: ${msg}`);
  errors++;
};

if (!fs.existsSync(skillsDir)) {
  fail("Missing skills/ directory.");
  process.exit(1);
}

const skillFolders = fs
  .readdirSync(skillsDir, { withFileTypes: true })
  .filter((d) => d.isDirectory())
  .map((d) => d.name)
  .sort();

if (skillFolders.length === 0) {
  fail("No skills found in skills/.");
}

const catalogText = fs.existsSync(catalogPath) ? fs.readFileSync(catalogPath, "utf8") : "";
if (!catalogText) {
  fail("Missing or empty CATALOG.md.");
}

const readmeText = fs.existsSync(readmePath) ? fs.readFileSync(readmePath, "utf8") : "";
if (!readmeText) {
  fail("Missing or empty README.md.");
}

// Check for stray __pycache__ or .pyc files
const walkForPyc = (dir) => {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name === "__pycache__") {
        fail(`Committed __pycache__ directory found at ${path.relative(root, full)}`);
      } else {
        walkForPyc(full);
      }
    } else if (/\.py[cod]$/.test(entry.name)) {
      fail(`Compiled Python artifact found at ${path.relative(root, full)}`);
    }
  }
};
walkForPyc(skillsDir);

for (const folder of skillFolders) {
  const skillFile = path.join(skillsDir, folder, "SKILL.md");
  if (!fs.existsSync(skillFile)) {
    fail(`skills/${folder} is missing SKILL.md`);
    continue;
  }

  const content = fs.readFileSync(skillFile, "utf8");
  const fmMatch = content.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/);
  if (!fmMatch) {
    fail(`skills/${folder}/SKILL.md is missing valid YAML frontmatter (--- ... ---)`);
    continue;
  }

  const frontmatter = fmMatch[1];
  const body = fmMatch[2].trim();

  if (!/^name:\s*.+/m.test(frontmatter)) {
    fail(`skills/${folder}/SKILL.md frontmatter missing 'name'`);
  }
  if (!/^description:\s*.+/m.test(frontmatter)) {
    fail(`skills/${folder}/SKILL.md frontmatter missing 'description'`);
  }
  if (body.length < 40) {
    fail(`skills/${folder}/SKILL.md body is too short (${body.length} chars)`);
  }
  if (catalogText && !catalogText.includes(`\`${folder}\``)) {
    fail(`CATALOG.md does not list skill '${folder}'`);
  }
}

// Check README and CATALOG skill counts match actual skillFolders.length
const countStr = String(skillFolders.length);
if (!readmeText.includes(`**${countStr} curated`) || !readmeText.includes(`all ${countStr} skills`)) {
  fail(`README.md skill count does not match actual count (${countStr})`);
}
if (!catalogText.includes(`Curated Skills (${countStr}`)) {
  fail(`CATALOG.md skill count does not match actual count (${countStr})`);
}

if (fs.existsSync(bundlesPath)) {
  const bundlesData = JSON.parse(fs.readFileSync(bundlesPath, "utf8"));
  const skillSet = new Set(skillFolders);
  const covered = new Set();

  for (const [bundleName, bundle] of Object.entries(bundlesData.bundles || {})) {
    if (!Array.isArray(bundle.skills) || bundle.skills.length === 0) {
      fail(`Bundle '${bundleName}' has no skills`);
      continue;
    }
    for (const s of bundle.skills) {
      if (!skillSet.has(s)) {
        fail(`Bundle '${bundleName}' references unknown skill '${s}'`);
      } else {
        covered.add(s);
      }
    }
    const rowRe = new RegExp(`\\|\\s*\`${bundleName}\`\\s*\\|\\s*${bundle.skills.length}\\s*\\|`);
    if (!rowRe.test(readmeText)) {
      fail(`README.md bundle table count for '${bundleName}' does not match bundles.json (${bundle.skills.length})`);
    }
  }

  for (const s of skillFolders) {
    if (!covered.has(s)) {
      fail(`Skill '${s}' is not included in any bundle in bundles.json`);
    }
  }
} else {
  fail("Missing bundles.json");
}

if (errors > 0) {
  console.error(`\nValidation failed with ${errors} error(s).`);
  process.exit(1);
}

console.log(`OK: Validated ${skillFolders.length} skills, bundles.json, CATALOG.md, and README.md counts.`);
