const fs = require('fs');
let content = fs.readFileSync('src/App.tsx', 'utf8');

const targetStr = `    const variantTitle = variant ? formatVariantSize(variant.tamaño, item.product.title, variant.sku || "") : undefined;`;
const replacement = `    const variantTitle = variant ? formatVariantSize(variant.tamaño, product.title, variant.sku || "") : undefined;`;

content = content.replace(targetStr, replacement);
fs.writeFileSync('src/App.tsx', content);
console.log('Successfully fixed line 344');
