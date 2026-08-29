const fs = require('fs');

function removeLine(filePath, textToRemove) {
  let code = fs.readFileSync(filePath, 'utf-8');
  if (code.split(textToRemove).length > 2) {
      code = code.replace(textToRemove + '\n', '');
      fs.writeFileSync(filePath, code);
  } else if (code.includes(textToRemove)) {
      code = code.replace(textToRemove + '\n', '');
      fs.writeFileSync(filePath, code);
  }
}

let code = fs.readFileSync('src/components/BrandCategoryGroup.tsx', 'utf-8');
code = code.replace("\nimport React from 'react';\n", "");
fs.writeFileSync('src/components/BrandCategoryGroup.tsx', code);
console.log("Fixed BrandCategoryGroup");

