const fs = require('fs');
let content = fs.readFileSync('src/App.tsx', 'utf8');

const targetStrHeight = `          const boxWidth = pageWidth - 60; // 595 - 60 = 535. Much wider, taking bottom space
          let boxHeight = 120;
          
          if (product.variantes && product.variantes.length > 0) {`;

const replacementHeight = `          const boxWidth = pageWidth - 60; // 595 - 60 = 535. Much wider, taking bottom space
          let boxHeight = 120;
          
          if (product.variantes && product.variantes.length > 0) {`;

const targetStrRender = `          if (!product.variantes || product.variantes.length === 0) {
              if (printIncludePrices) {
                  pdf.setFontSize(22);
                  pdf.setFont("helvetica", "bold");
                  pdf.setTextColor(212, 175, 55); // Gold
                  const priceStr = \`\${Number(product.price || 0).toFixed(2)}\`;
                  pdf.text(priceStr, boxX + boxWidth - 20, boxY + 44, { align: 'right' });
              }
              
              pdf.setFontSize(10);
              pdf.setFont("helvetica", "normal");
              pdf.setTextColor(220, 220, 220);
              pdf.text(\`SKU: \${product.sku}\`, boxX + 32, boxY + 58 + (splitTitle.length > 1 ? (splitTitle.length - 1) * 16 : 0));
          } else {
          }`;

const replacementRender = `          if (!product.variantes || product.variantes.length === 0) {
              let singleY = boxY + 65 + (splitTitle.length > 1 ? (splitTitle.length - 1) * 10 : 0);
              
              pdf.setFontSize(11);
              pdf.setFont("helvetica", "normal");
              pdf.setTextColor(200, 200, 200);
              pdf.text(\`SKU: \${product.sku || ""}\`, boxX + 40, singleY + 14);
              
              if (printIncludePrices) {
                  pdf.setFontSize(16);
                  pdf.setFont("helvetica", "bold");
                  pdf.setTextColor(212, 175, 55); // Gold
                  const priceStr = \`\${Number(product.price || 0).toFixed(2)}\`;
                  pdf.text(priceStr, boxX + 40, singleY + 30);
              }
          } else {
          }`;

content = content.replace(targetStrRender, replacementRender);

// Also fix boxHeight to be consistent when there are no variants
content = content.replace(
  "let boxHeight = 120;",
  "let boxHeight = 130; // Better height for single items"
);

fs.writeFileSync('src/App.tsx', content);
console.log('Successfully patched no-variants layout');
