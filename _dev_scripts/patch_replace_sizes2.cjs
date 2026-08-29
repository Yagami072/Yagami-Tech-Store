const fs = require('fs');
let content = fs.readFileSync('src/App.tsx', 'utf8');

// Quote title
const targetStr1 = `const variantTitle = variant ? variant.tamaño : undefined;`;
const replacement1 = `const variantTitle = variant ? formatVariantSize(variant.tamaño, item.product.title, variant.sku || "") : undefined;`;
content = content.replace(targetStr1, replacement1);

// WhatsApp message
const targetStr2 = `const variantInfo = variant ? \`\\n• Variante: \${variant.tamaño}\` : "";`;
const replacement2 = `const variantInfo = variant ? \`\\n• Variante: \${formatVariantSize(variant.tamaño, product.title, variant.sku || "")}\` : "";`;
content = content.replace(targetStr2, replacement2);

// Cart display
const targetStr3 = `                            <span className="text-zinc-500 dark:text-zinc-400">
                              {variant.tamaño}
                            </span>`;
const replacement3 = `                            <span className="text-zinc-500 dark:text-zinc-400">
                              {formatVariantSize(variant.tamaño, item.product.title, variant.sku || "")}
                            </span>`;
content = content.replace(targetStr3, replacement3);

fs.writeFileSync('src/App.tsx', content);
console.log('Successfully replaced remaining sizes');
