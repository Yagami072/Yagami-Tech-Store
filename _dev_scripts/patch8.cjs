const fs = require('fs');
let content = fs.readFileSync('src/App.tsx', 'utf-8');

const startStr = '          {/* Bottom Pagination Bar */}';
const endStr = '        </div>\n      </main>\n\n      {/* Floating Quote Action Bar';

const startIndex = content.indexOf(startStr);
const endIndex = content.indexOf(endStr);

if (startIndex === -1 || endIndex === -1) {
  console.log("NOT FOUND", startIndex, endIndex);
  process.exit(1);
}

content = content.substring(0, startIndex) + content.substring(endIndex);
fs.writeFileSync('src/App.tsx', content);
console.log("PATCHED BOTTOM PAGINATION");
