const fs = require('fs');
let content = fs.readFileSync('src/App.tsx', 'utf8');

const targetStr1 = `          if (product.variantes && product.variantes.length > 0) {
              const displayCount = Math.min(product.variantes.length, 6);
              const isMany = displayCount > 4;
              const cols = isMany ? 3 : 2;
              const numRows = Math.ceil(displayCount / cols);
              boxHeight = 120 + (numRows * 68); // Dynamic height based on rows
          }`;

const replacement1 = `          if (product.variantes && product.variantes.length > 0) {
              const displayCount = Math.min(product.variantes.length, 6);
              const isMany = displayCount > 4;
              const cols = isMany ? 3 : 2;
              const numRows = Math.ceil(displayCount / cols);
              boxHeight = 90 + (numRows * 54); // Tighter dynamic height
          }`;

const targetStr2 = `          let currentY = boxY + 70 + (splitTitle.length > 1 ? (splitTitle.length - 1) * 10 : 0);
          
          if (product.variantes && product.variantes.length > 0) {
              const displayVariants = product.variantes.slice(0, 6);
              const isMany = displayVariants.length > 4;
              const cols = isMany ? 3 : 2;
              
              for (let vIdx = 0; vIdx < displayVariants.length; vIdx++) {
                  const v = displayVariants[vIdx];
                  const col = vIdx % cols;
                  const row = Math.floor(vIdx / cols);
                  
                  // Spreading across the entire width properly
                  const colWidth = (boxWidth - 60) / cols;
                  const itemX = boxX + 40 + (col * colWidth);
                  
                  const itemY = currentY + (row * 68); // Dynamic row spacing increased for bigger fonts
                  
                  pdf.setFontSize(18); // Even bigger size name
                  pdf.setFont("helvetica", "bold");
                  pdf.setTextColor(255, 255, 255);
                  const sizeName = v.tamaño || "";
                  pdf.text(sizeName.toUpperCase(), itemX, itemY);
                  
                  pdf.setFontSize(12); // Slightly bigger SKU
                  pdf.setFont("helvetica", "normal");
                  pdf.setTextColor(200, 200, 200);
                  pdf.text(v.sku || "", itemX, itemY + 18);
                  
                  if (printIncludePrices) {
                      pdf.setFontSize(18); // Even bigger price
                      pdf.setFont("helvetica", "bold");
                      pdf.setTextColor(212, 175, 55);
                      pdf.text(\`\${Number(v.precio_actual || 0).toFixed(2)}\`, itemX, itemY + 38);
                  }
              }`;

const replacement2 = `          let currentY = boxY + 65 + (splitTitle.length > 1 ? (splitTitle.length - 1) * 10 : 0);
          
          if (product.variantes && product.variantes.length > 0) {
              const displayVariants = product.variantes.slice(0, 6);
              const isMany = displayVariants.length > 4;
              const cols = isMany ? 3 : 2;
              
              for (let vIdx = 0; vIdx < displayVariants.length; vIdx++) {
                  const v = displayVariants[vIdx];
                  const col = vIdx % cols;
                  const row = Math.floor(vIdx / cols);
                  
                  // Spreading across the entire width properly
                  const colWidth = (boxWidth - 60) / cols;
                  const itemX = boxX + 40 + (col * colWidth);
                  
                  const itemY = currentY + (row * 54); // Tighter dynamic row spacing
                  
                  pdf.setFontSize(16); // Balanced size name
                  pdf.setFont("helvetica", "bold");
                  pdf.setTextColor(255, 255, 255);
                  const sizeName = v.tamaño || "";
                  pdf.text(sizeName.toUpperCase(), itemX, itemY);
                  
                  pdf.setFontSize(11); // Balanced SKU
                  pdf.setFont("helvetica", "normal");
                  pdf.setTextColor(200, 200, 200);
                  pdf.text(v.sku || "", itemX, itemY + 14);
                  
                  if (printIncludePrices) {
                      pdf.setFontSize(16); // Balanced price
                      pdf.setFont("helvetica", "bold");
                      pdf.setTextColor(212, 175, 55);
                      pdf.text(\`\${Number(v.precio_actual || 0).toFixed(2)}\`, itemX, itemY + 30);
                  }
              }`;

content = content.replace(targetStr1, replacement1);
content = content.replace(targetStr2, replacement2);

fs.writeFileSync('src/App.tsx', content);
console.log('Successfully patched PDF tighten layout');
