const fs = require('fs');
let content = fs.readFileSync('scrape_concord.ts', 'utf8');

const target = `
        for (const item of (p.items || [])) {
          const nombre_var = item.name;
`;

const replacement = `
        for (const item of (p.items || [])) {
          let nombre_var = item.name;
          if (item.variations && item.variations.length > 0) {
              const variationValues = item.variations.map((varName) => {
                  if (item[varName] && item[varName].length > 0) {
                      return item[varName][0];
                  }
                  return null;
              }).filter(Boolean);
              if (variationValues.length > 0) {
                  nombre_var = variationValues.join(" - ");
              }
          }
`;

content = content.replace(target, replacement);
fs.writeFileSync('scrape_concord.ts', content);
console.log('Successfully patched scrape_concord.ts');
