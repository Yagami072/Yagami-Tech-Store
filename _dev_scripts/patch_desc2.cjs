const fs = require('fs');
let content = fs.readFileSync('src/App.tsx', 'utf-8');

content = content.replace(
  'const maxLines = Math.floor((descBoxHeight - 110 - titleOffset) / 18);',
  'const maxLines = Math.floor((descBoxHeight - 115 - titleOffset) / 19);'
);

content = content.replace(
  'pdf.text(linesToPrint, descBoxX + 40, descBoxY + 100 + titleOffset, { lineHeightFactor: 1.5 });',
  'pdf.text(linesToPrint, descBoxX + 40, descBoxY + 105 + titleOffset, { lineHeightFactor: 1.6 });'
);

fs.writeFileSync('src/App.tsx', content, 'utf-8');
console.log("Patched desc text maxLines");
