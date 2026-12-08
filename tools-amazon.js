// FoxPicks Amazon fetcher (2026-12-08, from user): never open amazon.com directly. Two cheap APIs only:
//   1. Amazon Scraper API (amazonscraperapi.com) - structured product + search JSON. Key: F:/FoxPicks-Project/amazonscrapperapi.txt
//      Free 1,000 requests once, then pay-as-you-go ($0.90 per 1,000). Gives bullets, specs, buy box, BSR, "bought in past month".
//   2. Scrape.do FREE plan (1,000 credits a month) through its Amazon plugin endpoint = 1 credit per page, any Amazon URL
//      (browse nodes, bestsellers, /dp pages). Keys: scrapedo_key.txt files (one token per line; dead tokens are skipped).
//   super=true (10 credits a page) is the LAST resort only, when both of the above fail.
// Keys are never printed. Usage:
//   node tools-amazon.js search <words>      node tools-amazon.js product <ASIN>      node tools-amazon.js page <amazon url>
//   node tools-amazon.js status               (credits left on every Scrape.do token; free)
const fs = require('fs');
const ROOT = __dirname + '/..';
const lines = f => fs.existsSync(f) ? fs.readFileSync(f, 'utf8').replace(/^\uFEFF/, '').split(/\r?\n/).map(s => s.trim()).filter(s => s && !s.startsWith('#')) : [];
const ASA_KEYS = [...new Set([ROOT + '/amazonscrapperapi.txt', ROOT + '/amazonscraperapi.txt', 'F:/VideoFactory/keys/amazonscraperapi_key.txt'].flatMap(lines))];
const SDO_KEYS = [...new Set([ROOT + '/scrapedo_key.txt', 'F:/VideoFactory/keys/scrapedo_key.txt'].flatMap(lines))];
const ZIP = '10001';
const dead = new Set();                       // tokens that answered 401/402 this run
const stats = { asa: 0, sdoPages: 0, sdoCredits: 0, superPages: 0 };
const log = (...a) => console.error('  [amazon]', ...a);

async function asa(path, params) {
  for (const key of ASA_KEYS) {
    if (dead.has(key)) continue;
    for (let attempt = 0; attempt < 2; attempt++) {
      const r = await fetch('https://api.amazonscraperapi.com/api/v1/amazon/' + path + '?' + new URLSearchParams({ domain: 'com', ...params, api_key: key }));
      const body = await r.text();
      if (r.ok) { stats.asa++; return JSON.parse(body); }
      if (r.status === 401 || r.status === 402) { dead.add(key); log('amazonscraperapi key ...' + key.slice(-4) + ': HTTP ' + r.status + ' (no credit / invalid)'); break; }
      if (r.status === 404) return null;                          // product_not_found: terminal
      log('amazonscraperapi ' + path + ' HTTP ' + r.status + ' ' + body.slice(0, 120));
      await new Promise(res => setTimeout(res, r.status === 429 ? 5000 : 3000));
    }
  }
  return null;
}

const blocked = h => /validateCaptcha|enter the characters you see below|api-services-support@amazon\.com/i.test(h);

async function sdo(url, superMode = false) {
  for (const tok of SDO_KEYS) {
    if (dead.has(tok)) continue;
    const q = superMode
      ? 'https://api.scrape.do/?' + new URLSearchParams({ token: tok, url, super: 'true', geoCode: 'us' })
      : 'https://api.scrape.do/plugin/amazon/?' + new URLSearchParams({ token: tok, url, geocode: 'us', zipcode: ZIP });
    const r = await fetch(q);
    const html = await r.text();
    if (r.status === 401 || r.status === 402) { dead.add(tok); continue; }
    if (!r.ok || html.length < 5000 || blocked(html)) { log('scrape.do ' + (superMode ? 'super ' : '') + 'HTTP ' + r.status + ' len ' + html.length); return null; }
    const cost = Number(r.headers.get('scrape.do-request-cost') || (superMode ? 10 : 1));
    stats.sdoPages++; stats.sdoCredits += cost; if (superMode) stats.superPages++;
    log('scrape.do page ' + cost + ' credit(s), ' + r.headers.get('scrape.do-remaining-credits') + ' left');
    return html;
  }
  return null;
}

const asinOf = url => (url.match(/\/(?:dp|gp\/product)\/([A-Z0-9]{10})/) || [])[1];

// Raw HTML of any Amazon URL. /dp pages: Scrape.do (1 credit) -> amazonscraperapi product (add_html) -> super.
// Other pages (browse node, bestsellers, search): Scrape.do (1 credit) -> super.
async function get(url) {
  let html = await sdo(url);
  if (!html && asinOf(url)) { const p = await asa('product', { query: asinOf(url), add_html: 'true' }); html = p && p.html; }
  if (!html) { log('falling back to super=true (10 credits)'); html = await sdo(url, true); }
  return { status: html ? 200 : 502, html: html || '' };
}

// Structured product: amazonscraperapi first; else parse the minimum from Scrape.do HTML.
async function product(asin, { html = false } = {}) {
  const p = await asa('product', { query: asin, ...(html ? { add_html: 'true' } : {}) });
  if (p) return { source: 'amazonscraperapi', ...p };
  const r = await get('https://www.amazon.com/dp/' + asin);
  return r.html ? { source: 'scrape.do-html', asin, html: r.html } : null;
}

// Search results: amazonscraperapi (rating, reviews_count, sales_volume, is_sponsored) -> Scrape.do search page + parseSearch.
async function search(query, page = 1) {
  const j = await asa('search', { query, start_page: String(page) });
  if (j && j.products) return j.products.map(p => ({ asin: p.asin, title: (p.title || '').slice(0, 110), rating: p.rating, cnt: p.reviews_count, badge: p.sales_volume, sponsored: !!p.is_sponsored, source: 'amazonscraperapi' }));
  const r = await get('https://www.amazon.com/s?' + new URLSearchParams({ k: query, page: String(page) }));
  return parseSearch(r.html);
}

const txt = s => s.replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/&#39;/g, "'").replace(/&quot;/g, '"').replace(/\s+/g, ' ').trim();
function parseSearch(html) {
  const out = [];
  const re = /<div[^>]*data-asin="([A-Z0-9]{10})"[^>]*data-component-type="s-search-result"[^>]*>/g;
  const idx = []; let m;
  while ((m = re.exec(html))) idx.push([m.index, m[1]]);
  idx.forEach(([st, asin], k) => {
    const p = html.slice(st, k + 1 < idx.length ? idx[k + 1][0] : st + 30000);
    const h2 = (p.match(/<h2[^>]*>([\s\S]*?)<\/h2>/) || [])[1];
    const rating = (p.match(/([\d.]+) out of 5 stars/) || [])[1];
    const cnt = (p.match(/aria-label="([\d,.KM]+) ratings?"/) || [])[1];
    const badge = (p.match(/([\d.,K+]+ bought in past month)/) || [])[1];
    out.push({ asin, title: h2 ? txt(h2).slice(0, 110) : '', rating, cnt, badge, sponsored: /AdHolder|Sponsored/.test(p.slice(0, 3000)), source: 'scrape.do-html' });
  });
  return out;
}

// Best Sellers / browse-node page (/gp/bestsellers/... or /zgbs/...): rank, ASIN, title, rating, ratings count.
// The past-month badge is not on these cards: take it from search() or the product page.
function parseBestsellers(html) {
  const out = [];
  const re = /<div data-asin="([A-Z0-9]{10})"[^>]*>\s*<div class="a-section zg-bdg-ctr">/g;
  const idx = []; let m;
  while ((m = re.exec(html))) idx.push([m.index, m[1]]);
  idx.forEach(([st, asin], k) => {
    const p = html.slice(st, k + 1 < idx.length ? idx[k + 1][0] : st + 20000);
    const rank = (p.match(/zg-bdg-text">#(\d+)</) || [])[1];
    const title = (p.match(/line-clamp-\d_[^"]*">([\s\S]*?)<\/div>/) || [])[1];
    const rc = p.match(/aria-label="([\d.]+) out of 5 stars, ([\d,]+) ratings?"/) || [];
    out.push({ rank: Number(rank), asin, title: title ? txt(title).slice(0, 110) : '', rating: rc[1], cnt: rc[2] });
  });
  return out;
}

async function status() {
  for (const tok of SDO_KEYS) {
    const j = await (await fetch('https://api.scrape.do/info?token=' + encodeURIComponent(tok))).json().catch(() => ({}));
    console.log('scrape.do ...' + tok.slice(-4), j.IsActive ? 'active' : 'inactive', 'left', j.RemainingMonthlyRequest, '/', j.MaxMonthlyRequest);
  }
  console.log('amazonscraperapi keys:', ASA_KEYS.length, '(balance: dashboard amazonscraperapi.com/app/usage)');
}

// The line every dossier ends with.
const report = () => `Amazon data for this research: amazonscraperapi ${stats.asa} request(s); Scrape.do ${stats.sdoPages} page(s), ${stats.sdoCredits} credit(s)` + (stats.superPages ? ` (${stats.superPages} super fallback)` : '') + ` (US geo, zip ${ZIP}).`;

module.exports = { get, product, search, parseSearch, parseBestsellers, txt, status, report, stats: () => ({ ...stats, pages: stats.sdoPages, credits: stats.sdoCredits }) };

if (require.main === module) {
  (async () => {
    const [cmd, ...rest] = process.argv.slice(2);
    const arg = rest.join(' ');
    if (cmd === 'status') return status();
    if (cmd === 'product') {
      const p = await product(arg);
      if (!p) return console.log('not found');
      const dir = require('os').tmpdir() + '/foxpicks-amazon'; fs.mkdirSync(dir, { recursive: true });
      const out = dir + '/' + arg + '.json'; fs.writeFileSync(out, JSON.stringify(p, null, 1));
      console.log(p.source, '|', p.brand, '|', (p.title || '').slice(0, 90), '|', p.rating, '(' + p.reviews_count + ') |', p.stock, '| saved', out);
    } else if (cmd === 'page') {
      const r = await get(arg); console.log('status', r.status, 'len', r.html.length);
      const list = /bestsellers|zgbs/.test(arg) ? parseBestsellers(r.html) : parseSearch(r.html);
      list.forEach(i => console.log(i.rank ? '#' + i.rank : '', i.asin, '|', i.title, '|', i.rating, '(' + i.cnt + ')', i.badge ? '| ' + i.badge : ''));
    } else {
      const q = cmd === 'search' ? arg : [cmd, ...rest].join(' ');
      (await search(q)).forEach(i => console.log(i.asin, '|', i.title, '|', i.rating, '(' + i.cnt + ') |', i.badge || '-', i.sponsored ? '| sponsored' : ''));
    }
    console.log(report());
  })();
}
