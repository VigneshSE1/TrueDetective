// Builds public/sitemap.xml. Runs automatically before `build` (see package.json).
//
// lastmod is the date of the last git commit that touched the files behind each page, so it
// only moves when the page's content really changed. Pages whose files have uncommitted
// changes get today's date. Blog posts use their own `updated` / `published` date.
// If git is unavailable (for example a shallow build checkout), the previous sitemap's date
// is kept when there is one.
import { execFileSync } from "node:child_process";
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const SITE = "https://www.truedetective.co.in";
const read = (f) => readFileSync(join(root, f), "utf8");
const today = new Date().toISOString().slice(0, 10);

const run = (args) => {
  try {
    return execFileSync("git", args, {
      cwd: root,
      encoding: "utf8",
      stdio: ["ignore", "pipe", "ignore"],
    }).trim();
  } catch {
    return null;
  }
};

const previous = new Map();
const smPath = join(root, "public/sitemap.xml");
if (existsSync(smPath)) {
  for (const m of read("public/sitemap.xml").matchAll(
    /<loc>([^<]+)<\/loc>\s*<lastmod>([^<]+)<\/lastmod>/g,
  )) {
    previous.set(m[1], m[2]);
  }
}

// Files with uncommitted changes (including new, untracked ones).
const dirty = (run(["status", "--porcelain", "-uall"]) ?? "")
  .split("\n")
  .map((l) => l.slice(3).trim().replace(/^"|"$/g, ""))
  .filter(Boolean);

function lastmod(url, files) {
  let best = "";
  for (const f of files) {
    if (dirty.includes(f)) return today;
    const d = run(["log", "-1", "--format=%cs", "--", f]);
    if (d && d > best) best = d;
  }
  return best || previous.get(url) || today;
}

const entries = [];
const add = (path, files, changefreq, priority, fixed) =>
  entries.push({ path, files, changefreq, priority, fixed });

add("/", ["src/routes/index.tsx"], "weekly", "1.0");
add("/services", ["src/routes/services.tsx"], "monthly", "0.9");
add("/about", ["src/routes/about.tsx"], "monthly", "0.7");
add("/contact", ["src/routes/contact.tsx"], "monthly", "0.8");

const siteTs = read("src/lib/site.ts");
const serviceBlock = siteTs.slice(
  siteTs.indexOf("export const services"),
  siteTs.indexOf("export const approachSteps"),
);
for (const m of serviceBlock.matchAll(/slug: "([^"]+)"/g)) {
  add(
    `/services/${m[1]}`,
    ["src/lib/service-pages.ts", "src/routes/services_.$slug.tsx"],
    "monthly",
    "0.8",
  );
}

add("/matrimonial-investigation", ["src/routes/matrimonial-investigation.tsx"], "monthly", "0.9");
add(
  "/detective-agency-coimbatore",
  ["src/lib/locations.ts", "src/components/site/CityPage.tsx"],
  "monthly",
  "0.9",
);
add(
  "/detective-agency-madurai",
  ["src/lib/locations.ts", "src/components/site/CityPage.tsx"],
  "monthly",
  "0.9",
);
add("/areas", ["src/routes/areas.tsx", "src/components/site/DistrictMap.tsx"], "monthly", "0.7");

const loc = read("src/lib/locations.ts");
for (const m of loc
  .slice(loc.indexOf("export const districtInfo"))
  .matchAll(/^\s*d\(\s*"([^"]+)"/gm)) {
  add(
    `/areas/${m[1].toLowerCase().replace(/\s+/g, "-")}`,
    ["src/lib/locations.ts", "src/routes/areas_.$district.tsx"],
    "monthly",
    "0.6",
  );
}

const tamil = read("src/lib/tamil-pages.ts");
for (const m of tamil.matchAll(/^\s*slug: "([^"]+)",\n\s*englishSlug/gm)) {
  add(`/ta/${m[1]}`, ["src/lib/tamil-pages.ts", "src/routes/ta.$slug.tsx"], "monthly", "0.7");
}

add("/faqs", ["src/routes/faqs.tsx"], "monthly", "0.7");
add("/cases", ["src/routes/cases.tsx"], "monthly", "0.7");

const blog = read("src/lib/blog-posts.ts");
let newest = "";
for (const m of blog.matchAll(
  /slug: "([^"]+)",[\s\S]*?published: "([^"]+)",(?:\s*updated: "([^"]+)",)?/g,
)) {
  const date = m[3] ?? m[2];
  if (date > newest) newest = date;
  add(`/blog/${m[1]}`, [], "monthly", "0.7", date);
}
add("/blog", ["src/routes/blog.index.tsx"], "weekly", "0.8", newest || undefined);
add("/privacy", ["src/routes/privacy.tsx"], "yearly", "0.3");

const xml = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...entries.map((e) => {
    const url = `${SITE}${e.path === "/" ? "/" : e.path}`;
    const d = e.fixed ?? lastmod(url, e.files);
    return `  <url>\n    <loc>${url}</loc>\n    <lastmod>${d}</lastmod>\n    <changefreq>${e.changefreq}</changefreq>\n    <priority>${e.priority}</priority>\n  </url>`;
  }),
  "</urlset>",
  "",
].join("\n");

writeFileSync(smPath, xml);
console.log(`sitemap.xml: ${entries.length} URLs`);
