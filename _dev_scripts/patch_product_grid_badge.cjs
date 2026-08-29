const fs = require('fs');

let code = fs.readFileSync('src/components/ProductGrid.tsx', 'utf-8');

// Replace the badge logic
code = code.replace(
  '// Generar etiqueta de manera condicional basándonos en si es cama/edredon para dar variedad visual, o si tiene variante única\n                const hasBadge = product.categoria?.toLowerCase().includes("edredon") || product.variantes?.length === 1;',
  `// Check if product is new (created within the last 90 days)
                let hasBadge = false;
                if (product.created_at) {
                  const createdDate = new Date(product.created_at);
                  const now = new Date();
                  const diffTime = Math.abs(now.getTime() - createdDate.getTime());
                  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
                  hasBadge = diffDays <= 90;
                }`
);

fs.writeFileSync('src/components/ProductGrid.tsx', code);
console.log("PATCHED badge logic");
