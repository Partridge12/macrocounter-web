#!/usr/bin/env node
// Content-engine /blog renderer (post-build step).
// Reads the blog data file (data/blog-posts.json, src/data/blog-posts.json or src/blog-posts.json).
// When the list is empty nothing is written, so no empty /blog index can ever be deployed.
// When posts exist, renders /blog + /blog/<slug>, reusing this site's own header, footer,
// fonts and stylesheets from an existing page, and adds the new URLs to dist/sitemap.xml.
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const DIST = path.join(ROOT, "dist");
const DATA_CANDIDATES = ["data/blog-posts.json", "src/data/blog-posts.json", "src/blog-posts.json"];

function fail(msg) { console.error("[build-blog] ERROR " + msg); process.exit(1); }
function esc(s) {
  return String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
function walk(dir, out = []) {
  if (!fs.existsSync(dir)) return out;
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) walk(full, out);
    else if (e.isFile() && e.name.endsWith(".html")) out.push(full);
  }
  return out;
}

const dataPath = DATA_CANDIDATES.map((p) => path.join(ROOT, p)).find((p) => fs.existsSync(p));
if (!dataPath) { console.log("[build-blog] no blog data file; skipping"); process.exit(0); }
let posts;
try { posts = JSON.parse(fs.readFileSync(dataPath, "utf8")); } catch (e) { fail("invalid JSON in " + dataPath + ": " + e.message); }
if (!Array.isArray(posts)) fail("blog data must be an array");
if (posts.length === 0) { console.log("[build-blog] 0 posts; /blog not emitted (no empty blog pages)"); process.exit(0); }
if (!fs.existsSync(path.join(DIST, "index.html"))) fail("dist/index.html missing; run the site build first");

const home = fs.readFileSync(path.join(DIST, "index.html"), "utf8");
const canon = home.match(/<link[^>]+rel=["']canonical["'][^>]+href=["']https?:\/\/([^/"']+)/i) || home.match(/property=["']og:url["'][^>]+content=["']https?:\/\/([^/"']+)/i);
if (!canon) fail("cannot determine domain");
const DOMAIN = canon[1].replace(/^www\./, "");
const ORIGIN = "https://" + DOMAIN;

function dirStyle() {
  const g = path.join(DIST, "guides");
  if (fs.existsSync(g)) {
    const ents = fs.readdirSync(g, { withFileTypes: true });
    if (ents.some((e) => e.isDirectory())) return true;
    if (ents.some((e) => e.isFile() && e.name.endsWith(".html"))) return false;
  }
  if (fs.existsSync(path.join(DIST, "about", "index.html"))) return true;
  if (fs.existsSync(path.join(DIST, "about.html"))) return false;
  return true;
}
const DIR_STYLE = dirStyle();
function outFile(route) {
  const rel = route.replace(/^\//, "");
  return DIR_STYLE ? path.join(DIST, rel, "index.html") : path.join(DIST, rel + ".html");
}

function pickTemplate() {
  const guides = walk(path.join(DIST, "guides")).filter((f) => !/\/guides\/index\.html$/.test(f)).sort();
  if (guides.length) return guides[0];
  for (const c of ["about.html", "about/index.html"]) {
    const p = path.join(DIST, c);
    if (fs.existsSync(p)) return p;
  }
  return path.join(DIST, "index.html");
}
const templatePath = pickTemplate();
const template = fs.readFileSync(templatePath, "utf8");

const siteNameMatch = home.match(/property=["']og:site_name["'][^>]+content=["']([^"']+)["']/i);
function headerBrandName() {
  const hm = home.match(/<header\b[^>]*>([\s\S]*?)<\/header>/i);
  if (!hm) return "";
  const a = hm[1].match(/<a\b[^>]*class=["'][^"']*brand[^"']*["'][^>]*>([\s\S]*?)<\/a>/i);
  if (!a) return "";
  return a[1].replace(/<svg[\s\S]*?<\/svg>/gi, "").replace(/<[^>]+>/g, " ").replace(/&amp;/g, "&").replace(/\s+/g, " ").trim();
}
const SITE_NAME = siteNameMatch ? siteNameMatch[1] : (headerBrandName() || DOMAIN);

function detectAccent() {
  let css = "";
  for (const m of template.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/gi)) css += "\n" + m[1];
  for (const m of template.matchAll(/<link[^>]+rel=["']stylesheet["'][^>]+href=["']([^"']+)["']/gi)) {
    const href = m[1];
    if (href.startsWith("/") && !href.startsWith("//")) {
      const p = path.join(DIST, href.split("?")[0]);
      if (fs.existsSync(p)) css += "\n" + fs.readFileSync(p, "utf8");
    }
  }
  for (const v of ["--accent", "--primary", "--brand", "--green", "--blue", "--coral", "--theme"]) {
    const m = css.match(new RegExp(v + "\\s*:\\s*(#[0-9a-fA-F]{3,8})\\b"));
    if (m && !/^#(fff|ffffff)$/i.test(m[1])) return m[1];
  }
  return "#0f172a";
}
const ACCENT = detectAccent();

const BLOG_CSS = `<style id="ce-blog-styles">
:root { color-scheme: light only; --ce-accent: ${ACCENT}; }
.ce-blog { max-width: 860px; margin: 0 auto; padding: 40px 20px 72px; color: #0f172a; background: transparent; }
.ce-blog .ce-crumbs { font-size: 0.88rem; margin: 0 0 14px; color: #475569; }
.ce-blog .ce-crumbs a { color: var(--ce-accent); }
.ce-blog .ce-eyebrow { display: inline-block; font-size: 0.78rem; font-weight: 700; letter-spacing: 0.06em; text-transform: uppercase; color: var(--ce-accent); margin: 0 0 10px; }
.ce-blog h1 { font-size: clamp(1.9rem, 3.4vw, 2.6rem); line-height: 1.15; margin: 0 0 14px; color: #0f172a; }
.ce-blog .ce-lead { font-size: 1.08rem; line-height: 1.65; color: #475569; margin: 0 0 12px; }
.ce-blog .ce-meta { font-size: 0.88rem; color: #64748b; margin: 0 0 22px; }
.ce-blog .ce-hero { margin: 0 0 28px; }
.ce-blog .ce-hero img { width: 100%; height: auto; display: block; border-radius: 14px; border: 1px solid #e2e8f0; background: #ffffff; }
.ce-blog .ce-body { font-size: 1.02rem; line-height: 1.74; color: #1e293b; }
.ce-blog .ce-body h2 { font-size: 1.5rem; line-height: 1.25; margin: 38px 0 12px; color: #0f172a; }
.ce-blog .ce-body h3 { font-size: 1.18rem; line-height: 1.3; margin: 26px 0 10px; color: #0f172a; }
.ce-blog .ce-body p, .ce-blog .ce-body li { line-height: 1.74; }
.ce-blog .ce-body a { color: var(--ce-accent); text-decoration: underline; text-underline-offset: 2px; }
.ce-blog .ce-body img { max-width: 100%; height: auto; border-radius: 10px; }
.ce-blog .ce-body table { width: 100%; border-collapse: collapse; margin: 18px 0; font-size: 0.95rem; background: #ffffff; }
.ce-blog .ce-body th, .ce-blog .ce-body td { border: 1px solid #e2e8f0; padding: 9px 12px; text-align: left; vertical-align: top; }
.ce-blog .ce-body th { background: #f8fafc; }
.ce-blog .ce-answer { border-left: 4px solid var(--ce-accent); background: #ffffff; border-top: 1px solid #e2e8f0; border-right: 1px solid #e2e8f0; border-bottom: 1px solid #e2e8f0; border-radius: 10px; padding: 14px 18px; margin: 0 0 24px; }
.ce-blog .ce-faq details { border: 1px solid #e2e8f0; border-radius: 10px; padding: 14px 18px; margin-bottom: 10px; background: #ffffff; }
.ce-blog .ce-faq summary { font-weight: 700; cursor: pointer; }
.ce-blog .ce-faq details p { margin: 10px 0 0; }
.ce-blog .ce-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); gap: 22px; margin-top: 26px; }
.ce-blog .ce-card { border: 1px solid #e2e8f0; border-radius: 12px; background: #ffffff; padding: 18px; }
.ce-blog .ce-card img { width: 100%; height: auto; display: block; border-radius: 8px; border: 1px solid #e2e8f0; margin-bottom: 12px; }
.ce-blog .ce-card h2 { font-size: 1.15rem; margin: 8px 0; line-height: 1.3; }
.ce-blog .ce-card h2 a { color: #0f172a; text-decoration: none; }
.ce-blog .ce-card p { font-size: 0.94rem; color: #475569; margin: 0 0 10px; }
.ce-blog .ce-card .ce-more { font-weight: 600; color: var(--ce-accent); }
</style>`;

function buildHead(title, description, url, heroImage, schemas, ogType) {
  const m = template.match(/<head[^>]*>([\s\S]*?)<\/head>/i);
  let inner = m ? m[1] : "";
  inner = inner
    .replace(/<title[^>]*>[\s\S]*?<\/title>/gi, "")
    .replace(/<meta[^>]+name=["']description["'][^>]*>/gi, "")
    .replace(/<meta[^>]+name=["']robots["'][^>]*>/gi, "")
    .replace(/<link[^>]+rel=["']canonical["'][^>]*>/gi, "")
    .replace(/<meta[^>]+property=["']og:(?:title|description|url|type|image(?::width|:height)?)["'][^>]*>/gi, "")
    .replace(/<meta[^>]+name=["']twitter:(?:title|description|image|card)["'][^>]*>/gi, "")
    .replace(/<script[^>]+type=["']application\/ld\+json["'][^>]*>[\s\S]*?<\/script>/gi, "")
    .replace(/<style id="portfolio-contact-styles">[\s\S]*?<\/style>/gi, "");
  const img = heroImage ? ORIGIN + heroImage : null;
  return `<head>
${inner.trim()}
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${url}">
<meta property="og:type" content="${ogType}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${url}">
${img ? `<meta property="og:image" content="${img}">\n<meta name="twitter:image" content="${img}">` : ""}
<meta name="twitter:card" content="${img ? "summary_large_image" : "summary"}">
<meta name="twitter:title" content="${esc(title)}">
<meta name="twitter:description" content="${esc(description)}">
${schemas.map((s) => `<script type="application/ld+json">${JSON.stringify(s).replace(/</g, "\\u003c")}</script>`).join("\n")}
${BLOG_CSS}
</head>`;
}

function shellParts() {
  const htmlOpen = (template.match(/<html[^>]*>/i) || ['<html lang="en">'])[0];
  const bodyOpen = (template.match(/<body[^>]*>/i) || ["<body>"])[0];
  const headerM = template.match(/<header\b[^>]*>[\s\S]*?<\/header>/i);
  const header = headerM ? headerM[0].replace(/\s+aria-current=["'][^"']*["']/gi, "") : "";
  const footers = [...template.matchAll(/<footer\b[^>]*>[\s\S]*?<\/footer>/gi)];
  const footer = footers.length ? footers[footers.length - 1][0] : "";
  return { htmlOpen, bodyOpen, header, footer };
}
const PARTS = shellParts();

function page(head, mainInner) {
  return `<!doctype html>
${PARTS.htmlOpen}
${head}
${PARTS.bodyOpen}
${PARTS.header}
<main>
${mainInner}
</main>
${PARTS.footer}
</body>
</html>
`;
}

const seen = new Set();
for (const p of posts) {
  for (const k of ["slug", "title", "description", "datePublished"]) if (!p[k]) fail(`post missing ${k}: ${JSON.stringify(p).slice(0, 120)}`);
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(p.slug)) fail("bad slug " + p.slug);
  if (/20\d\d/.test(p.slug)) fail("year in slug " + p.slug);
  if (seen.has(p.slug)) fail("duplicate slug " + p.slug);
  seen.add(p.slug);
  if (!(p.bodyHtml || p.body)) fail("post missing bodyHtml: " + p.slug);
}

const sorted = [...posts].sort((a, b) => String(b.datePublished).localeCompare(String(a.datePublished)));

for (const p of sorted) {
  const url = `${ORIGIN}/blog/${p.slug}`;
  const h1 = p.h1 || p.title;
  const faqs = Array.isArray(p.faqs) ? p.faqs : [];
  const schemas = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: h1,
      description: p.description,
      ...(p.heroImage ? { image: ORIGIN + p.heroImage } : {}),
      datePublished: p.datePublished,
      dateModified: p.dateModified || p.datePublished,
      author: { "@type": "Organization", name: SITE_NAME, url: ORIGIN + "/" },
      publisher: { "@type": "Organization", name: SITE_NAME, url: ORIGIN + "/" },
      mainEntityOfPage: url,
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: ORIGIN + "/" },
        { "@type": "ListItem", position: 2, name: "Blog", item: ORIGIN + "/blog" },
        { "@type": "ListItem", position: 3, name: h1, item: url },
      ],
    },
  ];
  if (faqs.length) {
    schemas.push({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: String(f.a).replace(/<[^>]+>/g, "") } })),
    });
  }
  const eyebrow = [p.eyebrow, p.readTime].filter(Boolean).map(esc).join(" &middot; ");
  const faqHtml = faqs.length
    ? `<h2>Frequently Asked Questions</h2>\n<div class="ce-faq">\n${faqs.map((f) => `<details><summary>${esc(f.q)}</summary><p>${esc(f.a)}</p></details>`).join("\n")}\n</div>`
    : "";
  const main = `<article class="ce-blog">
  <nav class="ce-crumbs" aria-label="Breadcrumb"><a href="/">Home</a> &rsaquo; <a href="/blog">Blog</a> &rsaquo; <span>${esc(h1)}</span></nav>
  ${eyebrow ? `<span class="ce-eyebrow">${eyebrow}</span>` : ""}
  <h1>${esc(h1)}</h1>
  ${p.summary ? `<p class="ce-lead">${esc(p.summary)}</p>` : ""}
  <p class="ce-meta">Published ${esc(p.datePublished)}${p.dateModified && p.dateModified !== p.datePublished ? " &middot; Updated " + esc(p.dateModified) : ""}</p>
  ${p.heroImage ? `<figure class="ce-hero"><img src="${esc(p.heroImage)}" alt="${esc(p.heroAlt || h1)}" width="1200" height="675" loading="eager"></figure>` : ""}
  ${p.directAnswer ? `<div class="ce-answer">${p.directAnswer}</div>` : ""}
  <div class="ce-body">
${p.bodyHtml || p.body}
${faqHtml}
  </div>
</article>`;
  const file = outFile("/blog/" + p.slug);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, page(buildHead(p.title, p.description, url, p.heroImage, schemas, "article"), main), "utf8");
}

{
  const url = ORIGIN + "/blog";
  const title = `${SITE_NAME} Blog (2027)`;
  const description = `Practical 2027 guides and explainers from ${SITE_NAME}.`;
  const cards = sorted.map((p) => `<article class="ce-card">
${p.heroImage ? `<a href="/blog/${esc(p.slug)}"><img src="${esc(p.heroImage)}" alt="${esc(p.heroAlt || p.h1 || p.title)}" width="1200" height="675" loading="lazy"></a>` : ""}
<span class="ce-eyebrow">${esc(p.eyebrow || p.datePublished)}</span>
<h2><a href="/blog/${esc(p.slug)}">${esc(p.h1 || p.title)}</a></h2>
<p>${esc(p.summary || p.description)}</p>
<a class="ce-more" href="/blog/${esc(p.slug)}">Read the guide</a>
</article>`).join("\n");
  const schemas = [{
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: title,
    url,
    hasPart: sorted.map((p) => ({ "@type": "Article", headline: p.h1 || p.title, url: `${ORIGIN}/blog/${p.slug}` })),
  }];
  const main = `<section class="ce-blog">
  <nav class="ce-crumbs" aria-label="Breadcrumb"><a href="/">Home</a> &rsaquo; <span>Blog</span></nav>
  <h1>${esc(SITE_NAME)} Blog</h1>
  <p class="ce-lead">${esc(description)}</p>
  <div class="ce-grid">
${cards}
  </div>
</section>`;
  const file = outFile("/blog");
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, page(buildHead(title, description, url, sorted[0].heroImage, schemas, "website"), main), "utf8");
}

const sitemapPath = path.join(DIST, "sitemap.xml");
let added = 0;
if (fs.existsSync(sitemapPath)) {
  let xml = fs.readFileSync(sitemapPath, "utf8");
  const entries = [{ loc: ORIGIN + "/blog", lastmod: sorted[0].dateModified || sorted[0].datePublished }];
  for (const p of sorted) entries.push({ loc: `${ORIGIN}/blog/${p.slug}`, lastmod: p.dateModified || p.datePublished });
  for (const e of entries) {
    if (xml.includes(`<loc>${e.loc}</loc>`) || xml.includes(`<loc>${e.loc}/</loc>`)) continue;
    xml = xml.replace("</urlset>", `  <url><loc>${e.loc}</loc><lastmod>${esc(e.lastmod)}</lastmod></url>\n</urlset>`);
    added++;
  }
  fs.writeFileSync(sitemapPath, xml, "utf8");
} else {
  fail("dist/sitemap.xml missing");
}

function addBlogFooter(file) {
  const html = fs.readFileSync(file, "utf8");
  const footers = [...html.matchAll(/<footer\b[^>]*>[\s\S]*?<\/footer>/gi)];
  if (!footers.length) return false;
  const last = footers[footers.length - 1];
  const f = last[0];
  if (/href=["']\/blog\/?["']/i.test(f)) return false;
  let nf = f;
  const li = f.match(/<li[^>]*>\s*<a\b[^>]*href=["']\/about[^"']*["'][^>]*>[\s\S]*?<\/a>\s*<\/li>/i);
  if (li) nf = f.replace(li[0], `<li><a href="/blog">Blog</a></li>` + li[0]);
  else {
    const a = f.match(/<a\b[^>]*href=["']\/about[^"']*["'][^>]*>[\s\S]*?<\/a>/i);
    if (a) nf = f.replace(a[0], `<a href="/blog">Blog</a> &middot; ` + a[0]);
    else {
      const c = f.match(/<a\b[^>]*href=["']\/contact["'][^>]*>[\s\S]*?<\/a>/i);
      if (c) nf = f.replace(c[0], `<a href="/blog">Blog</a> &middot; ` + c[0]);
      else nf = f.replace(/<\/footer>/i, `<p class="ce-footer-blog" style="text-align:center;margin:10px 0 0;font-size:0.88rem"><a href="/blog">Blog</a></p></footer>`);
    }
  }
  fs.writeFileSync(file, html.slice(0, last.index) + nf + html.slice(last.index + f.length), "utf8");
  return true;
}
let footers = 0;
if (process.env.CE_BLOG_FOOTER_LINK !== "0") {
  for (const f of walk(DIST)) if (addBlogFooter(f)) footers++;
}

// Content engine: copy blog hero images into dist (some site builds only copy named public files).
for (const srcDir of ["public/images/blog", "src/images/blog"]) {
  const from = path.join(ROOT, srcDir);
  if (!fs.existsSync(from)) continue;
  const to = path.join(DIST, "images", "blog");
  fs.mkdirSync(to, { recursive: true });
  fs.cpSync(from, to, { recursive: true });
}

console.log(`[build-blog] ${DOMAIN}: rendered /blog + ${sorted.length} post(s) (${DIR_STYLE ? "directory" : "flat"} output, template ${path.relative(ROOT, templatePath)}), sitemap +${added}, footer links ${footers}`);
