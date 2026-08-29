const fs = require('fs');
let content = fs.readFileSync('src/App.tsx', 'utf8');

// Replace formatVariantSize definition
const replacement = `export function formatVariantSize(tamaño: string | undefined, product: Product, sku: string): string {
  if (!tamaño) return "ESTÁNDAR";
  
  const removeAccents = (str: string) => str.normalize("NFD").replace(/[\\u0300-\\u036f]/g, "").toUpperCase();
  
  let sizeName = tamaño.toUpperCase();
  const normSizeName = removeAccents(sizeName);
  const normTitle = removeAccents(product.title);
  
  // Clean product title (remove 'JUEGO DE' and 'JUEGO')
  const cleanTitle = normTitle.replace(/JUEGO DE /g, '').replace(/JUEGO /g, '').trim();
  
  // Try to remove full clean title
  if (cleanTitle && normSizeName.includes(cleanTitle)) {
      const idx = normSizeName.indexOf(cleanTitle);
      sizeName = sizeName.substring(0, idx) + sizeName.substring(idx + cleanTitle.length);
  } else {
      // Try word by word if full title doesn't match
      const titleWords = cleanTitle.split(' ').filter(w => w.length > 3);
      let tempSize = sizeName;
      let tempNorm = normSizeName;
      
      for (const word of titleWords) {
          if (tempNorm.includes(word)) {
              const idx = tempNorm.indexOf(word);
              tempSize = tempSize.substring(0, idx) + tempSize.substring(idx + word.length);
              tempNorm = removeAccents(tempSize);
          }
      }
      sizeName = tempSize;
  }
  
  sizeName = sizeName
      .replace(/C\\/F/g, '')
      .replace(/KING SIZE/g, 'KS')
      .replace(/MATRIMONIAL/g, 'MAT')
      .replace(/INDIVIDUAL/g, 'IND')
      .replace(/QUEEN SIZE/g, 'QS')
      .replace(/JUMBO/g, 'JUMBO')
      .replace(/-/g, '')
      .replace(/\\s+/g, ' ')
      .trim();
      
  if (!sizeName || sizeName === "") {
      // Try to extract sizes from body_html
      let htmlSizes = [];
      const html = product.body_html || "";
      if (html.toLowerCase().includes("tallas disponibles")) {
          const m = html.match(/<li>(.*?)<\\/li>/g);
          if (m) {
              htmlSizes = m.map(x => x.replace(/<\\/?li>/g, '').trim().toUpperCase());
          } else {
              const m2 = html.match(/✔️\\s*(.*?)<br/g);
              if (m2) {
                  htmlSizes = m2.map(x => x.replace(/✔️\\s*/, '').replace(/<br/, '').trim().toUpperCase());
              }
          }
      }
      
      if (htmlSizes.length > 0 && product.variantes) {
          // Sort variants by price to guess size
          const sortedVariants = [...product.variantes].sort((a,b) => Number(a.precio_actual) - Number(b.precio_actual));
          const idx = sortedVariants.findIndex(v => v.sku === sku);
          if (idx !== -1 && idx < htmlSizes.length) {
              let extracted = htmlSizes[idx];
              extracted = extracted.replace(/KING SIZE/g, 'KS')
                                  .replace(/MATRIMONIAL/g, 'MAT')
                                  .replace(/INDIVIDUAL/g, 'IND')
                                  .replace(/QUEEN SIZE/g, 'QS');
              return extracted;
          }
      }
      
      return \`SKU: \${sku}\`;
  }
      
  return sizeName;
}`;

content = content.replace(/export function formatVariantSize[\s\S]*?return sizeName;\n}/, replacement);

// Also need to update the calls:
// 1. variantTitle = variant ? formatVariantSize(variant.tamaño, product.title, variant.sku || "") : undefined;
content = content.replace(/formatVariantSize\(variant\.tamaño, (?:item\.)?product\.title, variant\.sku \|\| ""\)/g, 'formatVariantSize(variant.tamaño, product, variant.sku || "")');

// 2. formatVariantSize(variant.tamaño, product.title, variant.sku || "") (in getWhatsAppMessage)
// wait, the regex above handles most of them.

// 3. formatVariantSize(v.tamaño, product.title, v.sku || "") (in PDF)
content = content.replace(/formatVariantSize\(v\.tamaño, product\.title, v\.sku \|\| ""\)/g, 'formatVariantSize(v.tamaño, product, v.sku || "")');

// 4. formatVariantSize(variant.tamaño, quickAddProduct.title, variant.sku || "")
content = content.replace(/formatVariantSize\(variant\.tamaño, quickAddProduct\.title, variant\.sku \|\| ""\)/g, 'formatVariantSize(variant.tamaño, quickAddProduct, variant.sku || "")');

// 5. formatVariantSize(v.tamaño, selectedProduct.title, v.sku || "")
content = content.replace(/formatVariantSize\(v\.tamaño, selectedProduct\.title, v\.sku \|\| ""\)/g, 'formatVariantSize(v.tamaño, selectedProduct, v.sku || "")');

fs.writeFileSync('src/App.tsx', content);
console.log('Successfully updated formatVariantSize with body_html parsing');
