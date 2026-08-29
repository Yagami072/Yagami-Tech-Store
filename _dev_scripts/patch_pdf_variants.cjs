const fs = require('fs');
let content = fs.readFileSync('src/App.tsx', 'utf8');

const targetStr = `              if (printIncludePrices) {
                  pdf.setFontSize(14);
                  pdf.setFont("helvetica", "bold");
                  pdf.setTextColor(212, 175, 55);
                  const minPrice = Math.min(...product.variantes.map(v => Number(v.precio_actual || 0)));
                  const priceStr = \`Desde \${minPrice.toFixed(2)}\`;
                  pdf.text(priceStr, boxX + boxWidth - 20, boxY + 40, { align: 'right' });
              }
          }
          
          let currentY = boxY + 70 + (splitTitle.length > 1 ? (splitTitle.length - 1) * 10 : 0);
          
          if (product.variantes && product.variantes.length > 0) {
              const displayVariants = product.variantes.slice(0, 6);
              const colWidth = (boxWidth - 64) / 3;
              
              for (let vIdx = 0; vIdx < displayVariants.length; vIdx++) {
                  const v = displayVariants[vIdx];
                  const col = vIdx % 3;
                  const row = Math.floor(vIdx / 3);
                  
                  const itemX = boxX + 32 + (col * colWidth);
                  const itemY = currentY + (row * 35);
                  
                  pdf.setFontSize(10);
                  pdf.setFont("helvetica", "bold");
                  pdf.setTextColor(255, 255, 255);
                  const sizeName = v.tamaño || "";
                  pdf.text(sizeName.toUpperCase(), itemX, itemY);
                  
                  pdf.setFontSize(8);
                  pdf.setFont("helvetica", "normal");
                  pdf.setTextColor(200, 200, 200);
                  pdf.text(v.sku || "", itemX, itemY + 10);
                  
                  if (printIncludePrices) {
                      pdf.setFontSize(10);
                      pdf.setFont("helvetica", "bold");
                      pdf.setTextColor(212, 175, 55);
                      pdf.text(\`\${Number(v.precio_actual || 0).toFixed(2)}\`, itemX, itemY + 22);
                  }
              }
          }`;

const replacement = `              if (printIncludePrices) {
                  pdf.setFontSize(16);
                  pdf.setFont("helvetica", "bold");
                  pdf.setTextColor(212, 175, 55);
                  const minPrice = Math.min(...product.variantes.map(v => Number(v.precio_actual || 0)));
                  const priceStr = \`\${minPrice.toFixed(2)}\`;
                  pdf.text(priceStr, boxX + boxWidth - 20, boxY + 40, { align: 'right' });
              }
          }
          
          let currentY = boxY + 70 + (splitTitle.length > 1 ? (splitTitle.length - 1) * 10 : 0);
          
          if (product.variantes && product.variantes.length > 0) {
              const displayVariants = product.variantes.slice(0, 6);
              // Calculate width based on 2 columns for better readability if they are large, 
              // or 3 columns but more spaced out. Let's use 2 columns to give them plenty of space.
              const isMany = displayVariants.length > 4;
              const cols = isMany ? 3 : 2;
              const colWidth = (boxWidth - 64) / cols;
              
              for (let vIdx = 0; vIdx < displayVariants.length; vIdx++) {
                  const v = displayVariants[vIdx];
                  const col = vIdx % cols;
                  const row = Math.floor(vIdx / cols);
                  
                  const itemX = boxX + 32 + (col * colWidth);
                  const itemY = currentY + (row * 50); // Increased row height
                  
                  pdf.setFontSize(12); // Bigger size name
                  pdf.setFont("helvetica", "bold");
                  pdf.setTextColor(255, 255, 255);
                  const sizeName = v.tamaño || "";
                  pdf.text(sizeName.toUpperCase(), itemX, itemY);
                  
                  pdf.setFontSize(10); // Bigger SKU
                  pdf.setFont("helvetica", "normal");
                  pdf.setTextColor(200, 200, 200);
                  pdf.text(v.sku || "", itemX, itemY + 14);
                  
                  if (printIncludePrices) {
                      pdf.setFontSize(12); // Bigger price
                      pdf.setFont("helvetica", "bold");
                      pdf.setTextColor(212, 175, 55);
                      pdf.text(\`\${Number(v.precio_actual || 0).toFixed(2)}\`, itemX, itemY + 28);
                  }
              }
          }`;

if (content.includes(targetStr)) {
  fs.writeFileSync('src/App.tsx', content.replace(targetStr, replacement));
  console.log('Successfully patched PDF variants rendering in src/App.tsx');
} else {
  console.log('Target string for PDF variants rendering not found!');
}
