const fs = require('fs');
let content = fs.readFileSync('src/App.tsx', 'utf-8');

const startStr = '          {/* Header Stats Bar */}';
const endStr = '          {/* Loading State */}';

const startIndex = content.indexOf(startStr);
const endIndex = content.indexOf(endStr);

if (startIndex === -1 || endIndex === -1) {
  console.log("NOT FOUND", startIndex, endIndex);
  process.exit(1);
}

content = content.substring(0, startIndex) + content.substring(endIndex);
fs.writeFileSync('src/App.tsx', content);
console.log("PATCHED");
