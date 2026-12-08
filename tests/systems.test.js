/* sistemas.lucksrei.com showcase: generated files are fresh, 4 plans x 1 product (Beard; StockPort was withdrawn on 2026-11-13) with the right prices and Hotmart offers,
 * links/assets resolve, nothing forbidden is promised, and tracking stays silent without consent.
 * Run: node tests/systems.test.js */
"use strict";
var fs = require("fs"), path = require("path"), assert = require("assert"), vm = require("vm"), cp = require("child_process");
var root = path.join(__dirname, "..");
var S = path.join(root, "systems");
var read = function (f) { return fs.readFileSync(path.join(S, f), "utf8"); };

// 1. The committed output equals the generator output.
cp.execFileSync(process.execPath, [path.join(root, "tools/systems/build.mjs"), "--check"], { stdio: "inherit" });

var plans = {
  beard: { base: "M108332227C", offs: { 30: "v3744m8m", 90: "266mk4ak", 180: "6swonc53", 365: "ohpz770b" } },
  tech: { base: "G108540478S", offs: { 30: "9sd1hisj", 90: "uw2vrhwa", 180: "26y1jwtc", 365: "tqbkw02l" } }
};
var prices = { 30: "R$ 29,90", 90: "R$ 79,90", 180: "R$ 149,90", 365: "R$ 269,90" };
var perDay = { 30: "R$ 1,00", 90: "R$ 0,89", 180: "R$ 0,83", 365: "R$ 0,74" };

Object.keys(plans).forEach(function (slug) {
  var html = read(slug + "/index.html");
  [30, 90, 180, 365].forEach(function (d) {
    var url = "https://pay.hotmart.com/" + plans[slug].base + "?off=" + plans[slug].offs[d];
    var m = html.match(new RegExp('<a href="' + url.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + '"[^>]*data-days="' + d + '"[^>]*>Comprar ' + d + " dias</a>"));
    assert(m, slug + " checkout " + d);
    assert(m[0].indexOf('data-track="checkout_link_click"') > -1 && m[0].indexOf('rel="noopener"') > -1, slug + " attrs " + d);
    assert(html.indexOf(prices[d]) > -1 && html.indexOf(perDay[d] + " por dia") > -1, slug + " price " + d);
  });
  assert.strictEqual((html.match(/pay\.hotmart\.com/g) || []).length, 8, slug + ": 4 links + 4 JSON-LD offers");
  assert(html.indexOf('rel="canonical" href="https://sistemas.lucksrei.com/' + slug + '/"') > -1, slug + " canonical");
  assert.strictEqual((html.match(/<h1>/g) || []).length, 1, slug + " one h1");
  assert(html.indexOf("Prefere comprar por outra plataforma?") > -1, slug + " alt platforms");
  assert(html.indexOf("renovação automática") > -1 && html.indexOf("ativação") > -1, slug + " payment rules");
  assert.strictEqual(html.indexOf('href="https://beard.lucksrei.com"') > -1, slug === "beard", slug + " app url only on its own page");
  assert.strictEqual(html.indexOf('href="https://tech.lucksrei.com"') > -1, slug === "tech", slug + " tech app url only on its own page");
});
// product rules must not leak between products
assert(read("beard/index.html").indexOf("7 dias por padrão") > -1, "beard grace period");
// Hotmart activation is automatic (invite by e-mail) in both products, with no promised delivery time; manual only on the other platforms.
["beard"].forEach(function (slug) {
  var h = read(slug + "/index.html");
  assert(h.indexOf("convite individual") > -1, slug + ": describes the e-mail invite");
  assert(h.indexOf("criada manualmente") === -1 && h.indexOf("cria manualmente") === -1, slug + ": no manual creation claim for Hotmart");
  assert(h.indexOf("não prometemos um prazo exato") > -1, slug + ": no delivery time promised");
});
// ad -> page message match: the ads say "R$ 29,90 por 30 dias", "sem mensalidade" and (Beard) "Comissão sem caderno"
["beard"].forEach(function (slug) {
  assert(/hero-note">30 dias por R\$ 29,90 · pagamento único, sem mensalidade/.test(read(slug + "/index.html")), slug + ": hero shows the 30-day price and no monthly fee");
});
assert(/class="lead">[^<]*comissões/.test(read("beard/index.html")), "beard: hero mentions commissions");

["index.html", "beard/index.html", "tech/index.html", "404.html"].forEach(function (f) {
  var html = read(f), low = html.toLowerCase();
  ["mais vendido", "mais popular", "autoagend", "portal do cliente", "24 horas", "garantia de resultado", "depoimento", "clientes satisfeitos"].forEach(function (t) {
    assert(low.indexOf(t) === -1, f + ": termo proibido " + t);
  });
  var noLd = html.replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/, "");
  assert(!/<script(?![^>]*src=)/.test(noLd), f + ": sem script inline");
  assert(!/\son[a-z]+=/.test(noLd), f + ": sem handlers inline");
  assert(!/\sstyle=/.test(noLd), f + ": sem style inline");
  JSON.parse((html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/) || [0, "{}"])[1]);
  (html.match(/<a [^>]*href="https?:\/\/[^"]*"[^>]*>/g) || []).forEach(function (a) {
    if (/href="https:\/\/lucksrei\.com/.test(a) || /href="mailto:/.test(a)) return;
    assert(a.indexOf("noopener") > -1, f + ": rel noopener ausente em " + a);
  });
  (html.match(/(?:src|href)="\/[^"#?]*"/g) || []).forEach(function (r) {
    var p = r.replace(/^[a-z]+="/, "").replace(/"$/, "");
    var file = p.slice(-1) === "/" ? p + "index.html" : p;
    assert(fs.existsSync(path.join(S, file)), f + ": falta " + p);
  });
  (html.match(/<img [^>]*>/g) || []).filter(function (i) { return i.indexOf("lightbox-img") === -1; }).forEach(function (i) {
    assert(/width="\d+"/.test(i) && /height="\d+"/.test(i) && /alt=/.test(i), f + ": img sem dimensões/alt " + i);
  });
});
["beard", "tech"].forEach(function (s) {
  var hero = read(s + "/index.html").split('<section class="hero">')[1].split("</section>")[0];
  assert(hero.indexOf('loading="lazy"') === -1 && hero.indexOf('fetchpriority="high"') > -1, s + " hero image eager");
});
assert.strictEqual(read("sitemap.xml").split("<loc>").length, 4, "sitemap has 3 urls");
assert(read("robots.txt").indexOf("Sitemap: https://sistemas.lucksrei.com/sitemap.xml") > -1, "robots");
assert(read("_headers").indexOf("script-src 'self' https://www.googletagmanager.com https://connect.facebook.net;") > -1 && read("_headers").indexOf("unsafe-inline") === -1, "strict CSP");
var cfgSrc = read("assets/js/tracking-config.js");
assert(/ga4: "G-629PGJE5CZ"/.test(cfgSrc) && /googleAds: ""/.test(cfgSrc) && /metaPixel: "(\d{15,16})?"/.test(cfgSrc), "GA4 id set; Ads stays empty; Meta Pixel is empty or a numeric id");
var hdr = read("_headers");
assert(hdr.indexOf("script-src 'self' https://www.googletagmanager.com https://connect.facebook.net;") > -1 && !/doubleclick|googleadservices/.test(hdr) && !/facebook\.net[^;]*unsafe/.test(hdr), "CSP opened only for GA4 and Meta Pixel domains");
assert(hdr.indexOf("connect-src 'self' https://www.google-analytics.com") > -1 && hdr.indexOf("unsafe-inline") === -1 && hdr.indexOf("unsafe-eval") === -1, "CSP connect for GA4, still no unsafe-*");
var priv = fs.readFileSync(path.join(root, "privacy/index.html"), "utf8");
["pt", "en", "es"].forEach(function (l) { assert(priv.indexOf('id="' + l + '-medicao"') > -1 && priv.indexOf('href="#' + l + '-medicao"') > -1, "privacy: GA4 section + TOC in " + l); });
assert(/_ga_*/.test(priv) && /Google Analytics/.test(priv), "privacy names the cookies and the tool");

// documentation referenced from the shipped config must exist
["docs/systems/PUBLISHING.md", "docs/systems/TRACKING.md", "docs/systems/README.md"].forEach(function (d) { assert(fs.existsSync(path.join(root, d)), "falta " + d); });
assert(read("_headers").indexOf("docs/systems/TRACKING.md") > -1 && fs.readFileSync(path.join(root, "wrangler.systems.jsonc"), "utf8").indexOf("docs/systems/PUBLISHING.md") > -1, "references point to existing docs");

// 2. The main Worker must not serve the showcase, and the showcase Worker is assets-only.
assert(/^systems$/m.test(fs.readFileSync(path.join(root, ".assetsignore"), "utf8")), "main worker ignores systems/");
var wj = JSON.parse(fs.readFileSync(path.join(root, "wrangler.systems.jsonc"), "utf8").replace(/^\s*\/\/.*$/gm, ""));
// The Worker is static for every page: the ONLY path that runs code is POST /m (aggregated, cookie-less counter, systems-worker/measure.mjs).
assert(wj.name === "lucksrei-systems" && wj.assets.directory === "./systems" && wj.main === "systems-worker/measure.mjs" && wj.workers_dev === false && wj.preview_urls === false, "systems worker: static assets + the /m counter only");
assert(JSON.stringify(wj.assets.run_worker_first) === '["/m"]', "only /m runs the Worker (pages and assets stay free and unlimited)");
assert(wj.d1_databases.length === 1 && wj.d1_databases[0].binding === "DB" && wj.d1_databases[0].database_name === "lucksrei-systems-hits" && wj.ratelimits.length === 1 && wj.ratelimits[0].name === "RL_MEASURE", "only the counter database and its rate limit are bound");
assert(!wj.vars && !wj.kv_namespaces && !wj.r2_buckets && !wj.services && !wj.ai && !wj.analytics_engine_datasets, "no other bindings (no paid or external service)");
assert(/^systems-worker$/m.test(fs.readFileSync(path.join(root, ".assetsignore"), "utf8")), "main worker does not ship systems-worker/");
assert(wj.routes.length === 1 && wj.routes[0].pattern === "sistemas.lucksrei.com" && wj.routes[0].custom_domain === true, "the only route is the sistemas.lucksrei.com Custom Domain");

// 3. Tracking with a stubbed browser: silent without consent; a checkout click is never a purchase.
var fetches = [];
function run(consent) {
  fetches.length = 0;
  var handlers = {}, store = consent ? { lx_consent: consent } : {};
  var anchor = { dataset: { product: "beard", days: "30", price: "29.90", track: "checkout_link_click" }, href: "https://pay.hotmart.com/M108332227C?off=v3744m8m" };
  anchor.closest = function () { return anchor; };
  var ctx = {
    window: { LX_TRACKING: {} }, location: { search: "?utm_source=google&utm_medium=cpc&utm_campaign=bd-search1&utm_content=comissao&gclid=TEST123", protocol: "https:" }, navigator: {}, fetch: function (u, o) { fetches.push({ u: u, o: o }); return Promise.resolve({}); },
    localStorage: { getItem: function (k) { return store[k] || null; }, setItem: function (k, v) { store[k] = v; } },
    document: {
      currentScript: { getAttribute: function () { return "beard"; } }, getElementById: function () { return null; }, querySelector: function () { return null; },
      querySelectorAll: function (sel) { return /checkout_link_click/.test(sel) ? [anchor] : []; }, addEventListener: function (t, f) { handlers[t] = f; }, head: { appendChild: function () {} }, createElement: function () { return {}; }
    },
    URL: URL, URLSearchParams: URLSearchParams, Date: Date
  };
  ctx.window.window = ctx.window;
  vm.createContext(ctx);
  vm.runInContext(fs.readFileSync(path.join(S, "assets/js/systems.js"), "utf8"), ctx);
  handlers.click({ target: anchor });
  return { events: ctx.window.lxEvents || [], href: anchor.href, fetches: fetches.slice() };
}
// the aggregated counter (/m) does not depend on the banner: page load + checkout click, no credentials, only allow-listable fields, never a click id
[run("denied"), run(null), run("granted")].forEach(function (r) {
  assert.deepStrictEqual(r.fetches.map(function (f) { return f.u; }), ["/m", "/m"], "counter: pv + checkout, regardless of consent");
  r.fetches.forEach(function (f) { assert.strictEqual(f.o.credentials, "omit"); assert(!/gclid|TEST123/.test(f.o.body), "no click id in the counter body"); });
  assert.deepStrictEqual(JSON.parse(r.fetches[1].o.body), { e: "checkout", p: "beard", s: "google", m: "cpc", c: "bd-search1", k: "comissao", r: "", d: 30 });
});
assert.strictEqual(run("denied").events.length, 0, "denied: nothing recorded");
assert.strictEqual(run(null).events.length, 0, "undecided: nothing recorded");
var granted = run("granted");
var names = granted.events.map(function (e) { return e.name; });
assert(names.indexOf("checkout_link_click") > -1, "granted: checkout link click recorded as an interaction");
["purchase", "begin_checkout", "InitiateCheckout", "Lead", "checkout_started"].forEach(function (n) { assert(names.indexOf(n) === -1, "never emits " + n); });
// outbound clicks must map to custom events, never Meta standard conversions
var js = fs.readFileSync(path.join(S, "assets/js/systems.js"), "utf8");
assert(!/fbq\("track", "(Lead|InitiateCheckout|Purchase|AddToCart|CompleteRegistration)"/.test(js) && js.indexOf('"trackCustom"') > -1, "meta: custom events only");
assert(!/gtag\("event", "(purchase|begin_checkout|generate_lead)"/.test(js), "ga4: no conversion event names");
assert(js.indexOf('page_view: [null, "PageView"]') > -1, "ga4: no manual page_view (gtag.js automatic one is the only one)");
var u = new URL(granted.href);
assert.strictEqual(u.searchParams.get("sck"), "b|google|bd-search1|comissao", "sck: product|source|campaign|content");
assert.strictEqual(u.searchParams.get("utm_content"), "comissao", "utm_content forwarded (ad angle)");
assert.strictEqual(u.searchParams.get("gclid"), null, "click ids are not forwarded to Hotmart");
assert(u.searchParams.get("sck").length <= 30 && u.searchParams.get("sck").indexOf("_") === -1, "sck within Hotmart limits (30 chars, no underscore)");
assert.strictEqual(u.searchParams.get("src"), null, "src is not used (affiliate parameter)");
assert.strictEqual(u.searchParams.get("utm_source"), "google", "utm forwarded");
assert.strictEqual(u.searchParams.get("off"), "v3744m8m", "offer preserved");
["beard"].forEach(function (slug) {
  var h = read(slug + "/index.html");
  assert(/id="sticky-cta"[^>]*href="#planos"|href="#planos"[^>]*id="sticky-cta"/.test(h) && /data-where="sticky"/.test(h), slug + ": sticky Ver planos CTA to #planos");
  assert(h.indexOf("Ver planos a partir de R$ 29,90") > -1, slug + ": hero CTA states the entry price");
  assert.strictEqual((h.match(/data-track="checkout_link_click"/g) || []).length, 4, slug + ": four checkout links preserved");
});
// StockPort withdrawn (2026-11-13): no page, no link, no sitemap entry.
assert(!fs.existsSync(path.join(S, "stockport/index.html")), "stockport page removed");
["index.html", "beard/index.html", "404.html", "sitemap.xml"].forEach(function (f) { assert(!/stockport|Y108188423I/i.test(read(f)), f + ": no StockPort reference"); });
// Pata System (pending, no Hotmart product yet): page exists but is noindex, has no purchase links, and stays out of catalog/sitemap/other pages.
var pata = read("pata/index.html");
assert(pata.indexOf('<meta name="robots" content="noindex">') > -1, "pata: noindex while pending");
assert(!/pay\.hotmart|checkout_link_click|"offers"/.test(pata), "pata: no purchase links or offers while pending");
assert.strictEqual((pata.match(/<h1>/g) || []).length, 1, "pata: one h1");
[30, 90, 180, 365].forEach(function (d) { assert(pata.indexOf(prices[d]) > -1, "pata price " + d); });
assert(pata.indexOf("pata@lucksrei.com") > -1 && pata.indexOf("Quero ser avisado") > -1, "pata: waitlist by e-mail");
assert(!/beard|barbear|tech system/i.test(pata.slice(0, pata.indexOf("<footer"))), "pata: no other product's name outside the footer links");
["pata/index.html"].forEach(function (f) { ["mais vendido", "mais popular", "depoimento", "clientes satisfeitos", "garantia de resultado"].forEach(function (t) { assert(read(f).toLowerCase().indexOf(t) === -1, f + ": termo proibido " + t); }); });
["index.html", "sitemap.xml", "beard/index.html", "tech/index.html"].forEach(function (f) { assert(read(f).indexOf("/pata/") === -1, f + ": pata not listed yet"); });
["logo.webp", "hero.webp", "hero-phone.webp", "og.png", "agenda.webp", "atendimentos.webp", "pets.webp", "vendas.webp", "estoque.webp", "financeiro.webp", "relatorios.webp", "equipe.webp"].forEach(function (n) {
  assert(fs.existsSync(path.join(root, "assets/img/pata", n)) && fs.existsSync(path.join(S, "assets/img/pata", n)), "pata asset " + n);
});
console.log("systems: ok");
