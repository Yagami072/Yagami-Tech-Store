const fs = require('fs');
let content = fs.readFileSync('src/App.tsx', 'utf8');

const targetStr = `                  let sizeName = (v.tamaño || "").toUpperCase();
                  const prodTitle = product.title.toUpperCase();
                  
                  // Clean up long size names (very common in other brands)
                  if (sizeName.startsWith(prodTitle) && sizeName.length > prodTitle.length) {
                      sizeName = sizeName.substring(prodTitle.length).trim();
                  }
                  
                  // Common replacements for better display
                  sizeName = sizeName
                      .replace(/KING SIZE/g, 'KS')
                      .replace(/MATRIMONIAL/g, 'MAT')
                      .replace(/INDIVIDUAL/g, 'IND')
                      .replace(/QUEEN SIZE/g, 'QS')
                      .replace(/JUMBO/g, 'JUMBO');
                      
                  if (sizeName === prodTitle || sizeName === "") {
                      sizeName = "ESTÁNDAR"; // Fallback if size is identical to title
                  }
                  
                  // Ensure it doesn't overflow by splitting
                  const maxTextWidth = colWidth - 10;
                  let splitSize = pdf.splitTextToSize(sizeName, maxTextWidth);
                  if (splitSize.length > 2) splitSize = splitSize.slice(0, 2); // Max 2 lines
                  
                  pdf.text(splitSize, itemX, itemY);`;

const replacement = `                  let sizeName = (v.tamaño || "").toUpperCase();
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

content = content.replace(targetStr, replacement);

fs.writeFileSync('src/App.tsx', content);
console.log('Successfully patched PDF size names to truncate');
