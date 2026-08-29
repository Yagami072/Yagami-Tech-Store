const fs = require('fs');
let content = fs.readFileSync('src/App.tsx', 'utf8');

const targetStr = `                          {variant.tamaño}`;
const replacement = `                          {formatVariantSize(variant.tamaño, product.title, variant.sku || "")}`;

content = content.replace(targetStr, replacement);
fs.writeFileSync('src/App.tsx', content);
console.log('Successfully fixed line 1635');
