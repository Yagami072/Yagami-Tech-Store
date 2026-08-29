const fs = require('fs');
let content = fs.readFileSync('src/App.tsx', 'utf-8');

// 1. Add idx to paginatedProducts.map
content = content.replace(
  '{paginatedProducts.map((product) => {',
  '{paginatedProducts.map((product, idx) => {'
);

// 2. Add loading and decoding to ImageWithSkeleton
content = content.replace(
  'loading="lazy"\n                          onError=',
  'loading={idx < 4 ? "eager" : "lazy"}\n                          fetchPriority={idx < 4 ? "high" : "auto"}\n                          decoding="async"\n                          onError='
);

fs.writeFileSync('src/App.tsx', content);
console.log("APP IMAGE PATCHED");
