// Kept so older notes still work. All Amazon access now lives in tools-amazon.js
// (amazonscraperapi + Scrape.do free plugin endpoint at 1 credit a page; super=true only as last resort).
// Usage: node tools-scrapedo.js <search words>   (same as: node tools-amazon.js search <words>)
const amazon = require('./tools-amazon.js');
module.exports = amazon;
if (require.main === module) {
  (async () => {
    (await amazon.search(process.argv.slice(2).join(' '))).forEach(i => console.log(i.asin, '|', i.title, '|', i.rating, '(' + i.cnt + ') |', i.badge || '-', i.sponsored ? '| sponsored' : ''));
    console.log(amazon.report());
  })();
}
