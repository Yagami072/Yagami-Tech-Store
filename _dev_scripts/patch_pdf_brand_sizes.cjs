const fs = require('fs');
let content = fs.readFileSync('src/App.tsx', 'utf8');

const targetStr = `                  const sizeName = v.tamaño || "";
                  pdf.text(sizeName.toUpperCase(), itemX, itemY);`;

const replacement = `                  let sizeName = (v.tamaño || "").toUpperCase();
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

content = content.replace(targetStr, replacement);

fs.writeFileSync('src/App.tsx', content);
console.log('Successfully patched PDF size names');
