const fs = require('fs');
let content = fs.readFileSync('src/App.tsx', 'utf8');

// Replace in PDF
const targetStr1 = `                  let sizeName = (v.tamaño || "").toUpperCase();
                  const prodTitle = product.title.toUpperCase();
                  
                  // Clean up long size names (very common in other brands)
                  if (sizeName.startsWith(prodTitle) && sizeName.length > prodTitle.length) {
                      sizeName = sizeName.substring(prodTitle.length).trim();
                  } else if (sizeName.includes(prodTitle)) {
                      sizeName = sizeName.replace(prodTitle, '').trim();
                  }
                  
                  // Common replacements for better display
                  sizeName = sizeName
                      .replace(/KING SIZE/g, 'KS')
                      .replace(/MATRIMONIAL/g, 'MAT')
                      .replace(/INDIVIDUAL/g, 'IND')
                      .replace(/QUEEN SIZE/g, 'QS')
                      .replace(/JUMBO/g, 'JUMBO')
                      .replace(/-/g, '')
                      .trim();
                      
                  if (sizeName === prodTitle || sizeName === "") {
                      // Fallback to SKU if size is empty or identical to title
                      sizeName = v.sku ? \`VAR \${v.sku}\` : "ESTÁNDAR"; 
                  }
                  
                  // Ensure it doesn't overflow by truncating instead of splitting
                  let formattedSizeName = sizeName;
                  if (formattedSizeName.length > 15) {
                      formattedSizeName = formattedSizeName.substring(0, 15) + '...';
                  }
                  
                  pdf.text(formattedSizeName, itemX, itemY);`;

const replacement1 = `                  const formattedSizeName = formatVariantSize(v.tamaño, product.title, v.sku || "");
                  pdf.text(formattedSizeName, itemX, itemY);`;

content = content.replace(targetStr1, replacement1);

// Replace in UI buttons
const targetStr2 = `{v.tamaño}`;
const replacement2 = `{formatVariantSize(v.tamaño, selectedProduct.title, v.sku || "")}`;
content = content.replace(targetStr2, replacement2);

fs.writeFileSync('src/App.tsx', content);
console.log('Successfully replaced size usage');
