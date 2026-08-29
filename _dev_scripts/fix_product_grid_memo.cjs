const fs = require('fs');

let code = fs.readFileSync('src/components/ProductGrid.tsx', 'utf-8');

// Change export function ProductGrid({ to export const ProductGrid = React.memo(function ProductGrid({
code = code.replace(
  'export function ProductGrid({',
  'export const ProductGrid = React.memo(function ProductGrid({'
);

// Close the React.memo at the end of the file
code = code.replace(
  '    </>\n  );\n}',
  '    </>\n  );\n});'
);

fs.writeFileSync('src/components/ProductGrid.tsx', code);
console.log("PATCHED ProductGrid with React.memo");
