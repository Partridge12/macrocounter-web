import fs from "node:fs";
import path from "node:path";
import { SITE, PAGES } from "../src/pages.js";

const ROOT = process.cwd();
const DIST = path.join(ROOT, "dist");
fs.rmSync(DIST, { recursive: true, force: true });
fs.mkdirSync(DIST, { recursive: true });

const indexNowKey = fs.readFileSync(path.join(ROOT, "src/indexnow-key.txt"), "utf8").trim();
const clientBody = fs.readFileSync(path.join(ROOT, "src/client.js"), "utf8");
const stylesCss = fs.readFileSync(path.join(ROOT, "src/styles.css"), "utf8");
const faviconSvg = fs.readFileSync(path.join(ROOT, "src/favicon.svg"), "utf8");
const INLINE_LOGO = '<svg viewBox="0 0 64 64" width="32" height="32" aria-hidden="true"><rect width="64" height="64" rx="16" fill="#F5F5F4"/><circle cx="32" cy="32" r="20" fill="none" stroke="#E7E5E4" stroke-width="7"/><circle cx="32" cy="32" r="20" fill="none" stroke="#DC2626" stroke-width="7" stroke-dasharray="48 126" stroke-dashoffset="0" stroke-linecap="round" transform="rotate(-90 32 32)"/><circle cx="32" cy="32" r="20" fill="none" stroke="#0F172A" stroke-width="7" stroke-dasharray="40 126" stroke-dashoffset="-52" stroke-linecap="round" transform="rotate(-90 32 32)"/><circle cx="32" cy="32" r="20" fill="none" stroke="#D97706" stroke-width="7" stroke-dasharray="28 126" stroke-dashoffset="-96" stroke-linecap="round" transform="rotate(-90 32 32)"/><circle cx="32" cy="32" r="6" fill="#DC2626"/></svg>';

function renderWidget(p) {
  if (p.widget === "macro-lab") {
    return [
      '<section class="lab-card" id="macro-lab" data-preset="' + (p.preset || "cutting") + '"><div class="macro-grid"><div>',
      '<div class="unit-toggle" role="group" aria-label="Unit system"><button type="button" class="unit-btn active" data-unit="metric">Metric (cm / kg)</button><button type="button" class="unit-btn" data-unit="imperial">Imperial (ft / lb)</button></div>',
      '<div class="input-grid">',
      '<div><label class="flbl" for="mc-sex">Sex</label><select id="mc-sex"><option value="male">Male</option><option value="female">Female</option></select></div>',
      '<div><label class="flbl" for="mc-age">Age</label><input type="number" id="mc-age" value="30" min="16" max="90"></div>',
      '<div><label class="flbl" for="mc-act">Activity</label><select id="mc-act"><option value="1.2">Sedentary</option><option value="1.375">Light (1-3/wk)</option><option value="1.55" selected>Moderate (3-5/wk)</option><option value="1.725">Active (6-7/wk)</option><option value="1.9">Athlete / Physical</option></select></div>',
      '<div><label class="flbl" for="mc-meals">Meals / Day</label><select id="mc-meals"><option value="3">3 meals</option><option value="4" selected>4 meals</option><option value="5">5 meals</option></select></div>',
      '</div>',
      '<div class="input-grid" id="unit-metric"><div><label class="flbl" for="mc-cm">Height (cm)</label><input type="number" id="mc-cm" value="178" min="120" max="230"></div><div><label class="flbl" for="mc-kg">Weight (kg)</label><input type="number" id="mc-kg" value="78" min="35" max="250"></div></div>',
      '<div class="input-grid" id="unit-imperial" style="display:none"><div><label class="flbl" for="mc-ft">Height (ft)</label><input type="number" id="mc-ft" value="5" min="4" max="7"></div><div><label class="flbl" for="mc-in">Height (in)</label><input type="number" id="mc-in" value="10" min="0" max="11"></div><div><label class="flbl" for="mc-lb">Weight (lb)</label><input type="number" id="mc-lb" value="172" min="80" max="500"></div></div>',
      '<label class="flbl">Goal Preset</label><div class="presets">',
      '<button type="button" class="preset-btn" data-preset="cutting">Fat Loss / Cutting</button>',
      '<button type="button" class="preset-btn" data-preset="maintenance">Maintenance</button>',
      '<button type="button" class="preset-btn" data-preset="bulking">Lean Bulk</button>',
      '<button type="button" class="preset-btn" data-preset="high-protein">High-Protein</button>',
      '<button type="button" class="preset-btn" data-preset="keto">Keto</button>',
      '<button type="button" class="preset-btn" data-preset="athlete">Balanced Athlete</button>',
      '<button type="button" class="preset-btn" data-preset="recomp">Body Recomp</button>',
      '</div>',
      '<div class="slider-row"><div class="slider-head"><span style="color:var(--coral)">Protein %</span><span class="mono" id="lbl-p-pct">35%</span></div><input type="range" id="sl-p" min="10" max="60" value="35"></div>',
      '<div class="slider-row"><div class="slider-head"><span style="color:var(--amber)">Carbs %</span><span class="mono" id="lbl-c-pct">35%</span></div><input type="range" id="sl-c" min="5" max="70" value="35"></div>',
      '<div class="slider-row"><div class="slider-head"><span style="color:var(--sky)">Fat %</span><span class="mono" id="lbl-f-pct">30%</span></div><input type="range" id="sl-f" min="10" max="75" value="30"></div>',
      '<div style="margin-top:16px;padding-top:14px;border-top:1px solid var(--border)">',
      '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px"><strong>Quick Daily Meal Adder (Local)</strong><button type="button" id="clr-meals-btn" class="preset-btn">Clear Day</button></div>',
      '<div class="input-grid" style="margin-bottom:8px"><div><input type="text" id="ml-name" placeholder="Meal name (e.g., Chicken Bowl)"></div><div><input type="number" id="ml-p" placeholder="Protein g" min="0"></div><div><input type="number" id="ml-c" placeholder="Carbs g" min="0"></div><div><input type="number" id="ml-f" placeholder="Fat g" min="0"></div></div>',
      '<button type="button" id="add-meal-btn" class="btn-coral">+ Log Meal Macros</button>',
      '<p id="meal-rem" class="mono" style="font-size:0.8rem;color:var(--muted);margin:10px 0 4px"></p>',
      '<ul id="meal-log-ul" class="log-list"></ul></div></div>',
      '<aside class="ring-panel">',
      '<svg viewBox="0 0 140 140" width="168" height="168" aria-label="Macro split ring" style="display:block;margin:0 auto 10px"><circle cx="70" cy="70" r="54" fill="none" stroke="#E7E5E4" stroke-width="14"/><circle id="ring-p" cx="70" cy="70" r="54" fill="none" stroke="#DC2626" stroke-width="14" transform="rotate(-90 70 70)"/><circle id="ring-c" cx="70" cy="70" r="54" fill="none" stroke="#D97706" stroke-width="14" transform="rotate(-90 70 70)"/><circle id="ring-f" cx="70" cy="70" r="54" fill="none" stroke="#0284C7" stroke-width="14" transform="rotate(-90 70 70)"/><text x="70" y="66" text-anchor="middle" font-family="JetBrains Mono,monospace" font-size="22" font-weight="800" fill="#0F172A" id="out-cal">2100</text><text x="70" y="84" text-anchor="middle" font-family="Inter,sans-serif" font-size="10" font-weight="700" fill="#57534E">KCAL / DAY</text></svg>',
      '<div class="mono" style="font-size:0.82rem;color:var(--muted)" id="out-tdee">BMR 0 &middot; TDEE 0 kcal</div>',
      '<div class="macro-cards">',
      '<div class="m-box"><div class="grams" style="color:var(--coral)" id="out-p">0g</div><div class="sub">Protein</div><div class="sub mono" id="out-p-meal">0g/meal</div></div>',
      '<div class="m-box"><div class="grams" style="color:var(--amber)" id="out-c">0g</div><div class="sub">Carbs</div><div class="sub mono" id="out-c-meal">0g/meal</div></div>',
      '<div class="m-box"><div class="grams" style="color:var(--sky)" id="out-f">0g</div><div class="sub">Fat</div><div class="sub mono" id="out-f-meal">0g/meal</div></div>',
      '</div></aside></div></section>'
    ].join("");
  }
  if (p.widget === "protein-calc") {
    return [
      '<section class="lab-card" id="protein-calc"><div class="input-grid">',
      '<div><label class="flbl" for="pc-wt">Body Weight</label><input type="number" id="pc-wt" value="78" min="35" max="450"></div>',
      '<div><label class="flbl" for="pc-unit">Unit</label><select id="pc-unit"><option value="kg">Kilograms (kg)</option><option value="lb">Pounds (lb)</option></select></div>',
      '<div><label class="flbl" for="pc-goal">Primary Goal</label><select id="pc-goal"><option value="fatloss" selected>Fat Loss / Cutting</option><option value="muscle">Muscle Gain / Lifting</option><option value="general">General Fitness</option><option value="endurance">Endurance Sports</option><option value="sedentary">Sedentary Maintenance</option></select></div>',
      '</div><div class="macro-cards" style="grid-template-columns:repeat(auto-fit,minmax(160px,1fr))">',
      '<div class="m-box"><div class="grams" style="color:var(--coral)" id="pc-range">0 g/day</div><div class="sub">Recommended Range</div></div>',
      '<div class="m-box"><div class="grams" id="pc-mid">0 g/day</div><div class="sub">Daily Sweet Spot</div></div>',
      '<div class="m-box"><div class="grams" style="color:var(--amber)" id="pc-meal">0 g</div><div class="sub">Per-Meal Target</div></div>',
      '<div class="m-box"><div class="grams" style="color:var(--sky)" id="pc-cal">0 kcal</div><div class="sub">Protein Calories</div></div>',
      '</div></section>'
    ].join("");
  }
  return "";
}

function renderPage(p) {
  const canonical = p.slug ? "https://" + SITE.domain + "/" + p.slug : "https://" + SITE.domain + "/";
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": p.slug === "" ? "WebApplication" : "Article",
    name: p.title,
    headline: p.h1,
    description: p.meta,
    url: canonical,
    applicationCategory: p.slug === "" ? "HealthApplication" : undefined,
    operatingSystem: p.slug === "" ? "Any" : undefined,
    publisher: { "@type": "Organization", name: SITE.brand, url: "https://" + SITE.domain + "/" }
  };
  const faqLd = p.faq ? {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: p.faq.map(f => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } }))
  } : null;

  return [
    "<!doctype html>",
    '<html lang="en"><head>',
    '<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light only">',
    "<title>" + p.title + "</title>",
    '<meta name="description" content="' + p.meta.replace(/"/g, "&quot;") + '">',
    '<link rel="canonical" href="' + canonical + '">',
    '<link rel="icon" href="/favicon.ico" sizes="48x48">',
    '<link rel="icon" href="/favicon.svg" type="image/svg+xml">',
    '<link rel="icon" href="/favicon-48x48.png" type="image/png" sizes="48x48">',
    '<link rel="apple-touch-icon" href="/apple-touch-icon.png" sizes="180x180">',
    '<meta property="og:type" content="website"><meta property="og:title" content="' + p.title.replace(/"/g, "&quot;") + '"><meta property="og:description" content="' + p.meta.replace(/"/g, "&quot;") + '"><meta property="og:url" content="' + canonical + '">',
    '<meta name="twitter:card" content="summary"><meta name="twitter:title" content="' + p.title.replace(/"/g, "&quot;") + '"><meta name="twitter:description" content="' + p.meta.replace(/"/g, "&quot;") + '">',
    '<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>',
    '<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@500;700;800&family=Outfit:wght@700;800&display=swap" rel="stylesheet">',
    '<link rel="stylesheet" href="/styles.css">',
    '<script type="application/ld+json">' + JSON.stringify(jsonLd) + "</script>",
    faqLd ? '<script type="application/ld+json">' + JSON.stringify(faqLd) + "</script>" : "",
    "</head><body>",
    '<header class="site-header"><div class="wrap nav-row"><a class="brand" href="/">' + INLINE_LOGO + '<span>Macro Counter</span></a><nav class="top-nav" aria-label="Primary"><a href="/cutting-macros">Cutting</a><a href="/bulking-macros">Bulking</a><a href="/keto-macros">Keto</a><a href="/protein-calculator">Protein Calc</a><a href="/macro-ratio-chart">Ratio Chart</a></nav></div></header>',
    '<div class="hero"><div class="wrap"><div class="tag">' + p.eyebrow + "</div><h1>" + p.h1 + '</h1><p class="lead">' + p.lead + "</p></div></div>",
    '<main class="wrap">',
    p.widget ? renderWidget(p) : "",
    p.sections.map(s => '<section class="section-card"><h2>' + s.h2 + "</h2>" + s.body + "</section>").join(""),
    p.faq ? '<section class="section-card"><h2>Frequently Asked Questions</h2>' + p.faq.map(f => '<div style="border-top:1px solid var(--border);padding:12px 0"><h3 style="margin:0 0 6px">' + f.q + "</h3><p style=\"margin:0\">" + f.a + "</p></div>").join("") + "</section>" : "",
    "</main>",
    '<footer class="site-footer"><div class="wrap footer-grid"><div><h4>Macro Counter</h4><p style="margin:0">Athletic nutrition lab for daily protein, carb, and fat targets. 100% free, zero accounts, local browser tracking.</p></div><div><h4>Calculators</h4><ul><li><a href="/">Macro Counter</a></li><li><a href="/cutting-macros">Cutting Macros</a></li><li><a href="/bulking-macros">Bulking Macros</a></li><li><a href="/keto-macros">Keto Macros</a></li><li><a href="/high-protein-macros">High-Protein Macros</a></li></ul></div><div><h4>More Presets</h4><ul><li><a href="/weight-loss-macros">Weight Loss Macros</a></li><li><a href="/maintenance-macros">Maintenance Macros</a></li><li><a href="/body-recomposition-macros">Body Recomp Macros</a></li><li><a href="/protein-calculator">Protein Calculator</a></li><li><a href="/macro-ratio-chart">Macro Ratio Chart</a></li></ul></div><div><h4>Guides</h4><ul><li><a href="/guides/how-to-calculate-macros">Calculate Macros</a></li><li><a href="/guides/protein-per-pound-guide">Protein Per Pound</a></li><li><a href="/guides/iifym-flexible-dieting">IIFYM Guide</a></li><li><a href="/guides/carb-cycling-macros">Carb Cycling</a></li><li><a href="/about">About</a> &middot; <a href="/privacy">Privacy</a></li></ul></div></div></footer>',
    '<script src="/app.js" defer></script></body></html>'
  ].join("\n");
}

fs.writeFileSync(path.join(DIST, "styles.css"), stylesCss);
fs.writeFileSync(path.join(DIST, "app.js"), clientBody);
fs.writeFileSync(path.join(DIST, "favicon.svg"), faviconSvg);
fs.writeFileSync(path.join(DIST, indexNowKey + ".txt"), indexNowKey);

for (const p of PAGES) {
  const html = renderPage(p);
  const outPath = p.slug === "" ? path.join(DIST, "index.html") : path.join(DIST, p.slug + ".html");
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, html);
}

fs.writeFileSync(path.join(DIST, "404.html"), renderPage({
  slug: "404",
  title: "Page Not Found | Macro Counter",
  meta: "The page you requested could not be found on macrocounter.app.",
  h1: "Page Not Found",
  eyebrow: "404",
  lead: "That page does not exist. Jump back to the Macro Counter calculator below.",
  sections: [{ h2: "Popular Calculators", body: '<p><a href="/">Macro Counter</a> &middot; <a href="/cutting-macros">Cutting Macros</a> &middot; <a href="/protein-calculator">Protein Calculator</a></p>' }]
}));

fs.writeFileSync(path.join(DIST, "robots.txt"), "User-agent: *\nAllow: /\nSitemap: https://" + SITE.domain + "/sitemap.xml\n");
const today = "2026-12-21";
const urls = PAGES.map(p => "  <url><loc>https://" + SITE.domain + (p.slug ? "/" + p.slug : "/") + "</loc><lastmod>" + today + "</lastmod></url>").join("\n");
fs.writeFileSync(path.join(DIST, "sitemap.xml"), '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + urls + "\n</urlset>\n");
console.log("Built " + PAGES.length + " pages for " + SITE.domain);
