const fs = require('fs');
let code = fs.readFileSync('src/App.tsx', 'utf-8');

code = code.replace(
  'const activeVariant = hasVariants ? (selectedProduct.variantes[selectedVariantIndex] || selectedProduct.variantes[0]) : null;',
  'const activeVariant = hasVariants ? (selectedProduct.variantes![selectedVariantIndex] || selectedProduct.variantes![0]) : null;'
);

code = code.replace(
  '{selectedProduct.variantes.map((v, i) => {',
  '{selectedProduct.variantes!.map((v, i) => {'
);

code = code.replace(
  'openModal(product);',
  'if (product) openModal(product);'
);

code = code.replace(
  '{item.product.images && item.product.images.length > 0 ? (',
  '{item.product?.images && item.product.images.length > 0 ? ('
);

code = code.replace(
  'src={getOptimizedImageUrl(item.product.images[0], 200)}',
  'src={getOptimizedImageUrl(item.product!.images[0], 200)}'
);

code = code.replace(
  'alt={item.product.title}',
  'alt={item.product?.title || ""}'
);

code = code.replace(
  '{item.product.title}',
  '{item.product?.title}'
);

code = code.replace(
  '{item.product.variantes && item.product.variantes.length > 1',
  '{item.product?.variantes && item.product.variantes.length > 1'
);

code = code.replace(
  'item.product.variantes && item.product.variantes.length === 1 ? item.product.variantes[0].precio_actual : (item.product.price || 0)',
  'item.product?.variantes && item.product.variantes.length === 1 ? item.product.variantes[0].precio_actual : (item.product?.price || 0)'
);

fs.writeFileSync('src/App.tsx', code);
