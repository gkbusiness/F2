import { readFileSync } from "node:fs";

const read = (path) => readFileSync(new URL(path, import.meta.url), "utf8");
const app = read("./App.tsx");
const css = read("./styles.css");
const html = read("./index.html");
const main = read("./main.tsx");
const pkg = JSON.parse(read("./package.json"));

const failures = [];
const pass = (name) => console.log(`PASS  ${name}`);
const fail = (name, detail) => failures.push(`FAIL  ${name}: ${detail}`);
const check = (condition, name, detail = "condition not met") => condition ? pass(name) : fail(name, detail);

const enStart = app.indexOf("  en: {");
const hiStart = app.indexOf("  hi: {");
const hiEnd = app.indexOf("\n  },\n} as const", hiStart);
if (enStart < 0 || hiStart < 0 || hiEnd < 0) {
  fail("translation dictionaries", "could not locate en/hi dictionaries");
} else {
  const enBlock = app.slice(enStart, hiStart);
  const hiBlock = app.slice(hiStart, hiEnd);
  const keys = (block) => [...block.matchAll(/^    ([A-Za-z][A-Za-z0-9]*):/gm)].map((m) => m[1]);
  const enKeys = keys(enBlock);
  const hiKeys = keys(hiBlock);
  const missingHi = enKeys.filter((key) => !hiKeys.includes(key));
  const missingEn = hiKeys.filter((key) => !enKeys.includes(key));
  check(missingHi.length === 0 && missingEn.length === 0, "Hindi/English key parity", JSON.stringify({ missingHi, missingEn }));
  const refs = [...app.matchAll(/\bt\.([A-Za-z][A-Za-z0-9]*)/g)].map((m) => m[1]);
  const undefinedRefs = [...new Set(refs.filter((key) => !enKeys.includes(key)))];
  check(undefinedRefs.length === 0, "translation references", JSON.stringify(undefinedRefs));
}

const anchors = [...app.matchAll(/href="#([^"]+)"/g)].map((m) => m[1]);
const ids = [...app.matchAll(/\bid="([^"]+)"/g)].map((m) => m[1]);
const missingTargets = [...new Set(anchors.filter((id) => !ids.includes(id)))];
const duplicateIds = ids.filter((id, index) => ids.indexOf(id) !== index);
check(missingTargets.length === 0, "in-page navigation targets", JSON.stringify(missingTargets));
check(duplicateIds.length === 0, "unique element IDs", JSON.stringify(duplicateIds));

check(app.includes('id="main" tabIndex={-1}'), "keyboard skip-link target");
check(app.includes("document.documentElement.lang = locale"), "document language updates");
check(app.includes("document.title = t.pageTitle"), "localized document title");
check(!/className=["'][^"']*sidebar/i.test(app) && !/\.sidebar\b/i.test(css), "no sidebar implementation");
check(!/@import|fonts\.googleapis|Manrope|DM Sans/i.test(css), "no external font dependency");
check(/@media\s*\(max-width:\s*700px\)/.test(css) && /@media\s*\(max-width:\s*1000px\)/.test(css), "responsive breakpoints");
check(/prefers-reduced-motion:\s*reduce/.test(css), "reduced-motion support");
check(/:focus-visible/.test(css), "visible keyboard focus");
check(/name="description"/.test(html) && /property="og:title"/.test(html), "page metadata");
check(/data:image\/svg\+xml/.test(html), "inline SVG favicon");
check(main.includes('from "./App"') && main.includes('import "./styles.css"'), "React entry imports");
check(pkg.scripts?.typecheck && pkg.scripts?.build, "typecheck and build scripts");

if (failures.length) {
  console.error("\nSource verification failed:");
  for (const item of failures) console.error(item);
  process.exitCode = 1;
} else {
  console.log("\nAll BusinessOS Phase 1 source checks passed.");
}
