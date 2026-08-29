const fs = require('fs');

// server.ts
let serverCode = fs.readFileSync('server.ts', 'utf-8');
serverCode = serverCode.replace(
  'created_at: p.created_at || "",',
  'Fecha_Creacion: p.created_at || "",'
);
fs.writeFileSync('server.ts', serverCode);

// types.ts
let typesCode = fs.readFileSync('src/types.ts', 'utf-8');
typesCode = typesCode.replace(
  'created_at?: string;',
  'Fecha_Creacion?: string;'
);
fs.writeFileSync('src/types.ts', typesCode);

// ProductGrid.tsx
let gridCode = fs.readFileSync('src/components/ProductGrid.tsx', 'utf-8');
gridCode = gridCode.replace(
  'if (product.created_at) {',
  'if (product.Fecha_Creacion) {'
);
gridCode = gridCode.replace(
  'const createdDate = new Date(product.created_at);',
  'const createdDate = new Date(product.Fecha_Creacion);'
);
fs.writeFileSync('src/components/ProductGrid.tsx', gridCode);

console.log("RENAMED to Fecha_Creacion");
