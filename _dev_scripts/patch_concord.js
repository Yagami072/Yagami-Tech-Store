const fs = require('fs');
let content = fs.readFileSync('scrape_concord.ts', 'utf8');

content = content.replace(
  /sku: String\(p.productReference \|\| ''\)/,
  "sku: String(p.productReference || '').split('-')[0]"
);

fs.writeFileSync('scrape_concord.ts', content);
