const fs = require('fs');
let code = fs.readFileSync('src/App.tsx', 'utf-8');

code = code.replace(
  /pdf\.setFontSize\(26\);\s*pdf\.setFont\("helvetica", "bold"\);\s*const firstWord = product\.title\.split\(' '\)\[0\] \|\| "";\s*pdf\.text\(firstWord, boxX \+ 38, boxY \+ 50\);\s*pdf\.setFontSize\(13\);\s*pdf\.setFont\("helvetica", "normal"\);\s*pdf\.setTextColor\(209, 213, 219\); \/\/ Light Gray\s*const splitTitle = pdf\.splitTextToSize\(product\.title, boxWidth - 60\);\s*pdf\.text\(splitTitle, boxX \+ 38, boxY \+ 70\);/,
  "pdf.setFontSize(16);\n          pdf.setFont(\"helvetica\", \"bold\");\n          pdf.setTextColor(255, 255, 255);\n          const splitTitle = pdf.splitTextToSize(product.title, boxWidth - 60);\n          pdf.text(splitTitle, boxX + 38, boxY + 50);"
);

code = code.replace(
  /const sizeName = v\.tamaño\.split\(' '\)\[0\] \|\| v\.tamaño;\s*pdf\.text\(sizeName\.toUpperCase\(\), boxX \+ 38, currentY\);/,
  "const sizeName = v.tamaño;\n                  pdf.text(sizeName.toUpperCase(), boxX + 38, currentY);"
);

fs.writeFileSync('src/App.tsx', code);
