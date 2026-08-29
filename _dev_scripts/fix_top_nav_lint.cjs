const fs = require('fs');

let topNavCode = fs.readFileSync('src/components/TopNavigation.tsx', 'utf-8');
// Fix unused React
topNavCode = topNavCode.replace(`import React from 'react';\n`, ``);
// Fix missing categories
topNavCode = topNavCode.replace(
  `  marcas: string[];
  sortBy: string;`,
  `  marcas: string[];
  categories: {categoria: string; thumbnail: string;}[];
  sortBy: string;`
);

topNavCode = topNavCode.replace(
  `  marcas,
  sortBy,`,
  `  marcas,
  categories,
  sortBy,`
);

fs.writeFileSync('src/components/TopNavigation.tsx', topNavCode);

let appCode = fs.readFileSync('src/App.tsx', 'utf-8');

appCode = appCode.replace(`        marcas={marcas}\n        sortBy={sortBy}`, `        marcas={marcas}\n        categories={categories}\n        sortBy={sortBy}`);

appCode = appCode.replace(`LayoutGrid, `, ``);
appCode = appCode.replace(`Grid2X2, `, ``);
appCode = appCode.replace(`Moon, `, ``);
appCode = appCode.replace(`Sun, `, ``);
appCode = appCode.replace(`Shield, `, ``);

fs.writeFileSync('src/App.tsx', appCode);

console.log("FIXED LINT");
