import fs from "node:fs";
import path from "node:path";

const DOMAIN = "macrocounter.app";
const RELAY_URL = "https://portfolio-contact-relay.jamie-74d.workers.dev/submit";
const DIST = path.join(process.cwd(), "dist");
const INDEX_HTML = path.join(DIST, "index.html");

if (!fs.existsSync(INDEX_HTML)) {
  console.error("[add-contact-page] dist/index.html not found for", DOMAIN);
  process.exit(1);
}

const homeHtml = fs.readFileSync(INDEX_HTML, "utf8");

function decodeEntities(s) {
  return s
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&mdash;/g, "—")
    .replace(/&ndash;/g, "–");
}

function escapeHtml(s) {
  return String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function deriveSiteName(html) {
  const og = html.match(/<meta[^>]+property=["']og:site_name["'][^>]+content=["']([^"']+)["']/i)
    || html.match(/<meta[^>]+content=["']([^"']+)["'][^>]+property=["']og:site_name["']/i);
  if (og && og[1].trim()) return decodeEntities(og[1].trim());
  const titleMatch = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
  if (titleMatch) {
    const raw = decodeEntities(titleMatch[1].trim());
    const parts = raw.split(/\s+[—–|\-:]\s+/);
    if (parts[0] && parts[0].length <= 48) return parts[0].trim();
  }
  return DOMAIN;
}

function detectAccentColor(html) {
  let cssBlob = "";
  for (const m of html.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/gi)) {
    cssBlob += "\n" + m[1];
  }
  for (const m of html.matchAll(/<link[^>]+rel=["']stylesheet["'][^>]+href=["']([^"']+)["']/gi)) {
    const href = m[1];
    if (href.startsWith("/") && !href.startsWith("//")) {
      const p = path.join(DIST, href.split("?")[0]);
      if (fs.existsSync(p)) {
        try { cssBlob += "\n" + fs.readFileSync(p, "utf8"); } catch {}
      }
    }
  }
  const varNames = [
    "--accent", "--brand", "--primary", "--accent-color", "--brand-color",
    "--color-accent", "--color-primary", "--link", "--cta", "--teal", "--blue", "--green", "--emerald", "--indigo"
  ];
  for (const v of varNames) {
    const re = new RegExp(v.replace(/[-]/g, "\\-") + "\\s*:\\s*(#[0-9a-fA-F]{3,8})\\b");
    const m = cssBlob.match(re);
    if (m && m[1]) {
      const hex = m[1].toLowerCase();
      if (hex !== "#fff" && hex !== "#ffffff" && hex !== "#f8fafc" && hex !== "#f9fafb") {
        return hex;
      }
    }
  }
  return "#0f172a";
}

function extractHead(html, siteName, accent) {
  const m = html.match(/<head[^>]*>([\s\S]*?)<\/head>/i);
  let inner = m ? m[1] : "";
  // Remove homepage-specific metadata & JSON-LD
  inner = inner
    .replace(/<title[^>]*>[\s\S]*?<\/title>/gi, "")
    .replace(/<meta[^>]+name=["']description["'][^>]*>/gi, "")
    .replace(/<link[^>]+rel=["']canonical["'][^>]*>/gi, "")
    .replace(/<meta[^>]+property=["']og:(?:title|description|url)["'][^>]*>/gi, "")
    .replace(/<meta[^>]+name=["']twitter:(?:title|description)["'][^>]*>/gi, "")
    .replace(/<script[^>]+type=["']application\/ld\+json["'][^>]*>[\s\S]*?<\/script>/gi, "");

  const contactTitle = `Contact — ${siteName}`;
  const contactDesc = `Contact ${siteName} (${DOMAIN}) for editorial updates, corrections, listing inquiries, or partnerships.`;
  const canonicalUrl = `https://${DOMAIN}/contact`;

  const contactStyles = `<style id="portfolio-contact-styles">
:root { color-scheme: light only; --pc-accent: ${accent}; }
.pc-main { max-width: 960px; margin: 0 auto; padding: 48px 20px 72px; color: #0f172a; }
.pc-eyebrow { font-size: 0.78rem; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase; color: var(--pc-accent); margin: 0 0 10px; }
.pc-title { font-size: clamp(1.85rem, 3.2vw, 2.5rem); line-height: 1.15; margin: 0 0 12px; color: #0f172a; }
.pc-lead { font-size: 1.05rem; line-height: 1.6; color: #475569; max-width: 64ch; margin: 0 0 32px; }
.pc-grid { display: grid; grid-template-columns: minmax(0, 1.5fr) minmax(0, 1fr); gap: 28px; align-items: start; }
@media (max-width: 760px) { .pc-grid { grid-template-columns: 1fr; } }
.pc-card { background: #ffffff; border: 1px solid #e2e8f0; border-radius: 14px; padding: 28px; box-shadow: 0 1px 3px rgba(15, 23, 42, 0.04); }
.pc-side { background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 14px; padding: 24px; }
.pc-side h2 { font-size: 1.05rem; margin: 0 0 10px; color: #0f172a; }
.pc-side p, .pc-side li { font-size: 0.94rem; line-height: 1.55; color: #475569; }
.pc-side ul { margin: 12px 0 0; padding-left: 18px; }
.pc-side li { margin-bottom: 6px; }
.pc-email-link { display: inline-block; margin: 4px 0 14px; font-weight: 600; color: var(--pc-accent); text-decoration: underline; text-underline-offset: 3px; word-break: break-all; }
.pc-field { margin-bottom: 16px; }
.pc-field label { display: block; font-size: 0.88rem; font-weight: 600; color: #1e293b; margin-bottom: 6px; }
.pc-field input, .pc-field select, .pc-field textarea { width: 100%; box-sizing: border-box; font: inherit; font-size: 0.96rem; color: #0f172a; background: #ffffff; border: 1px solid #cbd5e1; border-radius: 9px; padding: 10px 13px; transition: border-color 0.15s ease, box-shadow 0.15s ease; }
.pc-field input:focus, .pc-field select:focus, .pc-field textarea:focus { outline: none; border-color: var(--pc-accent); box-shadow: 0 0 0 3px rgba(15, 23, 42, 0.08); }
.pc-field textarea { min-height: 140px; resize: vertical; }
.pc-hp { position: absolute !important; left: -9999px !important; width: 1px !important; height: 1px !important; overflow: hidden !important; opacity: 0 !important; pointer-events: none !important; }
.pc-btn { display: inline-flex; align-items: center; justify-content: center; font: inherit; font-size: 0.96rem; font-weight: 600; color: #ffffff; background: var(--pc-accent); border: none; border-radius: 9px; padding: 12px 22px; cursor: pointer; transition: opacity 0.15s ease; }
.pc-btn:hover { opacity: 0.92; }
.pc-btn:disabled { opacity: 0.6; cursor: not-allowed; }
.pc-status { margin-top: 14px; font-size: 0.93rem; line-height: 1.5; border-radius: 8px; padding: 11px 14px; display: none; }
.pc-status.is-ok { display: block; background: #ecfdf5; color: #065f46; border: 1px solid #a7f3d0; }
.pc-status.is-err { display: block; background: #fef2f2; color: #991b1b; border: 1px solid #fecaca; }
</style>`;

  return `<head>
${inner.trim()}
<meta name="color-scheme" content="light only">
<title>${escapeHtml(contactTitle)}</title>
<meta name="description" content="${escapeHtml(contactDesc)}">
<link rel="canonical" href="${canonicalUrl}">
<meta property="og:title" content="${escapeHtml(contactTitle)}">
<meta property="og:description" content="${escapeHtml(contactDesc)}">
<meta property="og:url" content="${canonicalUrl}">
${contactStyles}
</head>`;
}

function extractHeader(html) {
  const m = html.match(/<header\b[^>]*>[\s\S]*?<\/header>/i);
  if (!m) return "";
  return m[0].replace(/\s+aria-current=["']page["']/gi, "");
}

function extractFooter(html) {
  const matches = [...html.matchAll(/<footer\b[^>]*>[\s\S]*?<\/footer>/gi)];
  if (!matches.length) return "";
  return matches[matches.length - 1][0];
}

function injectContactIntoFooter(footerHtml) {
  if (!footerHtml || /href=["']\/contact\/?["']/i.test(footerHtml)) {
    return footerHtml;
  }
  // If footer has a privacy or about link inside a list item, match <li> structure
  const liMatch = footerHtml.match(/(<li[^>]*>\s*<a\b[^>]*href=["']\/(?:privacy|terms|about)[^"']*["'][^>]*>[\s\S]*?<\/a>\s*<\/li>)/i);
  if (liMatch) {
    const cls = liMatch[1].match(/<a\b[^>]*class=["']([^"']+)["']/i);
    const aTag = cls ? `<a class="${cls[1]}" href="/contact">Contact</a>` : `<a href="/contact">Contact</a>`;
    return footerHtml.replace(liMatch[1], `${liMatch[1]}<li>${aTag}</li>`);
  }
  // If footer has an inline <a href="/privacy..."> or <a href="/about...">
  const aMatch = footerHtml.match(/(<a\b[^>]*href=["']\/(?:privacy|terms|about)[^"']*["'][^>]*>[\s\S]*?<\/a>)/i);
  if (aMatch) {
    const cls = aMatch[1].match(/class=["']([^"']+)["']/i);
    const aTag = cls ? `<a class="${cls[1]}" href="/contact">Contact</a>` : `<a href="/contact">Contact</a>`;
    // Preserve dot/pipe separator if used right before it
    const idx = footerHtml.indexOf(aMatch[1]);
    const before = footerHtml.slice(Math.max(0, idx - 16), idx);
    const sep = before.includes("·") ? " · " : before.includes("|") ? " | " : " ";
    return footerHtml.replace(aMatch[1], `${aMatch[1]}${sep}${aTag}`);
  }
  // Fallback: insert clean link before closing </footer>
  return footerHtml.replace(/<\/footer>/i, `<div style="text-align:center;margin-top:10px;font-size:0.88rem"><a href="/contact">Contact</a></div></footer>`);
}

function updateHtmlFooter(filePath) {
  const html = fs.readFileSync(filePath, "utf8");
  const matches = [...html.matchAll(/<footer\b[^>]*>[\s\S]*?<\/footer>/gi)];
  if (!matches.length) return false;
  const last = matches[matches.length - 1];
  const origFooter = last[0];
  if (/href=["']\/contact\/?["']/i.test(origFooter)) return false;
  const newFooter = injectContactIntoFooter(origFooter);
  if (newFooter === origFooter) return false;
  const updated = html.slice(0, last.index) + newFooter + html.slice(last.index + origFooter.length);
  fs.writeFileSync(filePath, updated, "utf8");
  return true;
}

function walkHtml(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walkHtml(full, out);
    else if (entry.isFile() && entry.name.endsWith(".html")) out.push(full);
  }
  return out;
}

const siteName = deriveSiteName(homeHtml);
const accent = detectAccentColor(homeHtml);
const headHtml = extractHead(homeHtml, siteName, accent);
const headerHtml = extractHeader(homeHtml);
const footerHtml = injectContactIntoFooter(extractFooter(homeHtml));

const contactPageHtml = `<!doctype html>
<html lang="en" style="color-scheme:light only">
${headHtml}
<body>
${headerHtml}
<main class="pc-main">
  <p class="pc-eyebrow">Contact</p>
  <h1 class="pc-title">Contact ${escapeHtml(siteName)}</h1>
  <p class="pc-lead">Have an editorial correction, data update, listing inquiry, or partnership question for ${escapeHtml(DOMAIN)}? Send us a message below or email us directly.</p>
  <div class="pc-grid">
    <section class="pc-card" aria-label="Contact form">
      <form id="pc-contact-form" method="post" action="${RELAY_URL}" novalidate>
        <input type="hidden" name="site" value="${escapeHtml(DOMAIN)}">
        <div class="pc-hp" aria-hidden="true">
          <label for="pc-website">Website</label>
          <input id="pc-website" name="website" type="text" tabindex="-1" autocomplete="off">
        </div>
        <div class="pc-field">
          <label for="pc-name">Your name</label>
          <input id="pc-name" name="name" type="text" required maxlength="120" autocomplete="name" placeholder="Jane Doe">
        </div>
        <div class="pc-field">
          <label for="pc-email">Email address</label>
          <input id="pc-email" name="email" type="email" required maxlength="200" autocomplete="email" placeholder="you@example.com">
        </div>
        <div class="pc-field">
          <label for="pc-topic">Topic</label>
          <select id="pc-topic" name="topic">
            <option value="General inquiry">General inquiry</option>
            <option value="Editorial or data correction">Editorial or data correction</option>
            <option value="Listing or tool update">Listing or tool update</option>
            <option value="Partnership or sponsorship">Partnership or sponsorship</option>
            <option value="Technical issue">Technical issue</option>
          </select>
        </div>
        <div class="pc-field">
          <label for="pc-message">Message</label>
          <textarea id="pc-message" name="message" required minlength="10" maxlength="5000" placeholder="Include relevant URLs or details so we can help quickly."></textarea>
        </div>
        <button id="pc-submit" class="pc-btn" type="submit">Send message</button>
        <div id="pc-status" class="pc-status" role="status" aria-live="polite"></div>
      </form>
    </section>
    <aside class="pc-side" aria-label="Direct contact details">
      <h2>Direct email</h2>
      <p>Prefer your own email client? Reach the ${escapeHtml(DOMAIN)} team directly:</p>
      <a class="pc-email-link" href="mailto:hello@${escapeHtml(DOMAIN)}">hello@${escapeHtml(DOMAIN)}</a>
      <h2>Helpful details to include</h2>
      <ul>
        <li>The exact page URL on ${escapeHtml(DOMAIN)} if reporting an issue or correction.</li>
        <li>Official source links for pricing, spec, or listing updates.</li>
        <li>Your organization and preferred reply email for partnerships.</li>
      </ul>
    </aside>
  </div>
</main>
${footerHtml}
<script>
(function () {
  var form = document.getElementById("pc-contact-form");
  var btn = document.getElementById("pc-submit");
  var status = document.getElementById("pc-status");
  if (!form || !btn || !status) return;
  form.addEventListener("submit", async function (e) {
    e.preventDefault();
    status.className = "pc-status";
    status.textContent = "";
    var payload = {
      site: form.elements.site.value,
      website: form.elements.website.value,
      name: form.elements.name.value.trim(),
      email: form.elements.email.value.trim(),
      topic: form.elements.topic.value,
      message: form.elements.message.value.trim()
    };
    if (!payload.name) {
      status.className = "pc-status is-err";
      status.textContent = "Please enter your name.";
      return;
    }
    if (!payload.email || payload.email.indexOf("@") === -1) {
      status.className = "pc-status is-err";
      status.textContent = "Please enter a valid email address.";
      return;
    }
    if (payload.message.length < 10) {
      status.className = "pc-status is-err";
      status.textContent = "Please enter a message of at least 10 characters.";
      return;
    }
    btn.disabled = true;
    btn.textContent = "Sending...";
    try {
      var res = await fetch("${RELAY_URL}", {
        method: "POST",
        headers: { "Content-Type": "application/json", "Accept": "application/json" },
        body: JSON.stringify(payload)
      });
      var data = await res.json().catch(function () { return {}; });
      if (res.ok && data.ok) {
        status.className = "pc-status is-ok";
        status.textContent = data.message || "Thank you. Your message has been sent.";
        form.reset();
      } else {
        status.className = "pc-status is-err";
        status.textContent = data.error || "Could not send right now. Please email hello@${DOMAIN} directly.";
      }
    } catch (err) {
      status.className = "pc-status is-err";
      status.textContent = "Network error. Please email hello@${DOMAIN} directly.";
    } finally {
      btn.disabled = false;
      btn.textContent = "Send message";
    }
  });
})();
</script>
</body>
</html>
`;

const contactDir = path.join(DIST, "contact");
fs.mkdirSync(contactDir, { recursive: true });
fs.writeFileSync(path.join(contactDir, "index.html"), contactPageHtml, "utf8");

// Inject /contact link into footer across all HTML pages in dist/
const htmlFiles = walkHtml(DIST);
let updatedFooters = 0;
for (const f of htmlFiles) {
  if (updateHtmlFooter(f)) updatedFooters++;
}

// Add https://<domain>/contact to dist/sitemap.xml
const sitemapPath = path.join(DIST, "sitemap.xml");
let sitemapUpdated = false;
if (fs.existsSync(sitemapPath)) {
  const xml = fs.readFileSync(sitemapPath, "utf8");
  const contactUrl = `https://${DOMAIN}/contact`;
  if (!xml.includes(`<loc>${contactUrl}</loc>`) && xml.includes("</urlset>")) {
    const today = new Date().toISOString().slice(0, 10);
    const entry = `  <url><loc>${contactUrl}</loc><lastmod>${today}</lastmod><changefreq>yearly</changefreq><priority>0.3</priority></url>\n`;
    fs.writeFileSync(sitemapPath, xml.replace("</urlset>", entry + "</urlset>"), "utf8");
    sitemapUpdated = true;
  }
}

console.log(`[add-contact-page] ${DOMAIN}: wrote /contact (accent=${accent}), updated ${updatedFooters}/${htmlFiles.length} footers, sitemap=${sitemapUpdated}`);
