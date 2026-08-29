const fs = require('fs');
let content = fs.readFileSync('src/App.tsx', 'utf8');

const targetStr = `                  const itemY = currentY + (row * 60); // Dynamic row spacing
                  
                  pdf.setFontSize(14); // Bigger size name
                  pdf.setFont("helvetica", "bold");
                  pdf.setTextColor(255, 255, 255);
                  const sizeName = v.tamaño || "";
                  pdf.text(sizeName.toUpperCase(), itemX, itemY);
                  
                  pdf.setFontSize(11); // Bigger SKU
                  pdf.setFont("helvetica", "normal");
                  pdf.setTextColor(200, 200, 200);
                  pdf.text(v.sku || "", itemX, itemY + 16);
                  
                  if (printIncludePrices) {
                      pdf.setFontSize(14); // Bigger price
                      pdf.setFont("helvetica", "bold");
                      pdf.setTextColor(212, 175, 55);
                      pdf.text(\`\${Number(v.precio_actual || 0).toFixed(2)}\`, itemX, itemY + 32);
                  }`;

const replacement = `                  const itemY = currentY + (row * 68); // Dynamic row spacing increased for bigger fonts
                  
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
                  }`;

// We also need to increase box height slightly to accommodate the 68 row spacing
const targetStrBoxHeight = `              boxHeight = 110 + (numRows * 60); // Dynamic height based on rows`;
const replacementBoxHeight = `              boxHeight = 120 + (numRows * 68); // Dynamic height based on rows`;

content = content.replace(targetStr, replacement);
content = content.replace(targetStrBoxHeight, replacementBoxHeight);

fs.writeFileSync('src/App.tsx', content);
console.log('Successfully patched PDF font sizes');
