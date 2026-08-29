const fs = require('fs');

let topNavCode = fs.readFileSync('src/components/TopNavigation.tsx', 'utf-8');
// Fix missing categories
topNavCode = topNavCode.replace(
  `  marcas: string[];
  categories: {categoria: string; thumbnail: string;}[];
  sortBy: string;`,
  `  marcas: string[];
  categories: string[];
  sortBy: string;`
);

fs.writeFileSync('src/components/TopNavigation.tsx', topNavCode);
console.log("FIXED TYPE");
