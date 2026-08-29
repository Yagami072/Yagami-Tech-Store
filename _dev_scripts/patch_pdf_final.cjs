const fs = require('fs');
let content = fs.readFileSync('src/App.tsx', 'utf8');

const targetStr1 = `          const boxWidth = pageWidth - 60; // 595 - 60 = 535. Much wider, taking bottom space
          let boxHeight = 120;
          
          if (product.variantes && product.variantes.length > 0) {
              const displayCount = Math.min(product.variantes.length, 6);
              boxHeight = 100 + (Math.ceil(displayCount / 3) * 35);
          }`;

const replacement1 = `          const boxWidth = pageWidth - 60; // 595 - 60 = 535. Much wider, taking bottom space
          let boxHeight = 120;
          
          if (product.variantes && product.variantes.length > 0) {
              const displayCount = Math.min(product.variantes.length, 6);
              const isMany = displayCount > 4;
              const cols = isMany ? 3 : 2;
              const numRows = Math.ceil(displayCount / cols);
              boxHeight = 110 + (numRows * 60); // Dynamic height based on rows
          }`;

const targetStr2 = `              if (printIncludePrices) {
                  pdf.setFontSize(16);
                  pdf.setFont("helvetica", "bold");
                  pdf.setTextColor(212, 175, 55);
                  const minPrice = Math.min(...product.variantes.map(v => Number(v.precio_actual || 0)));
                  const priceStr = \`\${minPrice.toFixed(2)}\`;
                  pdf.text(priceStr, boxX + boxWidth - 20, boxY + 40, { align: 'right' });
              }
          }`;

const replacement2 = `              // Removed top-right price display as requested
          }`;

const targetStr3 = `              for (let vIdx = 0; vIdx < displayVariants.length; vIdx++) {
                  const v = displayVariants[vIdx];
                  const col = vIdx % cols;
                  const row = Math.floor(vIdx / cols);
                  
                  // Calculate dynamic X spacing to utilize the full width better
                  // For 2 columns: col 0 is at 32, col 1 is at center
                  // For 3 columns: spread evenly
                  let itemX = boxX + 32;
                  if (cols === 2 && col === 1) {
                      itemX = boxX + (boxWidth / 2);
                  } else if (cols === 3) {
                      itemX = boxX + 32 + (col * ((boxWidth - 64) / 3));
                  }
                  
                  const itemY = currentY + (row * 60); // Increased row height`;

const replacement3 = `              for (let vIdx = 0; vIdx < displayVariants.length; vIdx++) {
                  const v = displayVariants[vIdx];
                  const col = vIdx % cols;
                  const row = Math.floor(vIdx / cols);
                  
                  // Spreading across the entire width properly
                  const colWidth = (boxWidth - 60) / cols;
                  const itemX = boxX + 40 + (col * colWidth);
                  
                  const itemY = currentY + (row * 60); // Dynamic row spacing`;

content = content.replace(targetStr1, replacement1);
content = content.replace(targetStr2, replacement2);
content = content.replace(targetStr3, replacement3);

fs.writeFileSync('src/App.tsx', content);
console.log('Successfully patched final PDF layout');
