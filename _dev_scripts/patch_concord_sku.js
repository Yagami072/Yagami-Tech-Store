const fs = require('fs');
let content = fs.readFileSync('scrape_concord.ts', 'utf8');

content = content.replace(
  /const sku_var = item.itemId;/,
  "const sku_var = (item.referenceId && item.referenceId.length > 0) ? item.referenceId[0].Value : item.itemId;"
);

// We should also change the main product SKU to be the first variant's referenceId, if available, or keep it as productReference split
content = content.replace(
  /sku: String\(p.productReference \|\| ''\)\.split\('-'\)\[0\],/,
  "sku: String((p.items && p.items[0] && p.items[0].referenceId && p.items[0].referenceId.length > 0) ? p.items[0].referenceId[0].Value.split('.')[0] : p.productReference || '').split('-')[0],"
);

fs.writeFileSync('scrape_concord.ts', content);
