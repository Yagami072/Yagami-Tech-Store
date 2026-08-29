const fs = require('fs');

let code = fs.readFileSync('src/App.tsx', 'utf-8');

// 1. Add imports
code = code.replace(
  'import { useEffect, useState, useMemo, useRef } from "react";',
  'import { useEffect, useState, useMemo, useRef } from "react";\nimport { useNavigate, useLocation } from "react-router-dom";'
);

// 2. Inject hooks inside App component
code = code.replace(
  'export default function App() {\n  const {',
  'export default function App() {\n  const navigate = useNavigate();\n  const location = useLocation();\n  const {'
);

// 3. Add useEffect for syncing routing with selectedProduct
const syncEffect = `
  // Sync URL with selected product
  useEffect(() => {
    if (products.length === 0) return;

    const match = location.pathname.match(/^\\/producto\\/(.+)$/);
    if (match) {
      const idOrHandle = decodeURIComponent(match[1]);
      const product = products.find(p => p.id === idOrHandle || p.handle === idOrHandle);
      
      if (product) {
        if (!selectedProduct || selectedProduct.id !== product.id) {
          setSelectedProduct(product);
        }
      } else {
        navigate('/', { replace: true });
      }
    } else {
      if (selectedProduct) {
        setSelectedProduct(null);
      }
    }
  }, [location.pathname, products]);
`;

// Insert the syncEffect before the openModal function
code = code.replace(
  'const openModal = (product: Product) => {',
  `${syncEffect}\n  const openModal = (product: Product) => {`
);

// 4. Update openModal and closeModal to use navigate
code = code.replace(
  '    setSelectedProduct(product);',
  '    navigate(`/producto/${encodeURIComponent(product.handle || product.id)}`);\n    setSelectedProduct(product); // Optimistic UI update'
);

code = code.replace(
  '  const closeModal = () => {\n    setSelectedProduct(null);\n  };',
  '  const closeModal = () => {\n    navigate(\'/\');\n    setSelectedProduct(null);\n  };'
);

// 5. Update props in App.tsx to pass openModal instead of setSelectedProduct directly where needed
code = code.replace(
  'setSelectedProduct={setSelectedProduct}',
  'setSelectedProduct={openModal}'
); // Replaces first occurrence (TopNavigation)

code = code.replace(
  'setSelectedProduct={setSelectedProduct}',
  'setSelectedProduct={openModal}'
); // Replaces second occurrence (MobileSearchModal)

fs.writeFileSync('src/App.tsx', code);
console.log("PATCHED App.tsx routing");
