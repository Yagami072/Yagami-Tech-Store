const fs = require('fs');
let code = fs.readFileSync('src/components/HomeCategoryGrid.tsx', 'utf-8');
code = code.replace(
  'displayedCategories.map((cat, idx) => {',
  'displayedCategories.map((cat) => {'
);
fs.writeFileSync('src/components/HomeCategoryGrid.tsx', code);
console.log("Fixed unused var");
