const fs = require('fs');
let code = fs.readFileSync('src/App.tsx', 'utf-8');

const desktopSearchTarget = `      const matchesSearch =
        debouncedSearchQuery === "" ||
        (product.title && product.title.toLowerCase().includes(debouncedSearchQuery.toLowerCase())) ||
        (product.sku && product.sku.toLowerCase().includes(debouncedSearchQuery.toLowerCase())) ||
        (product.variantes?.some(v => v.sku?.toLowerCase().includes(debouncedSearchQuery.toLowerCase())));`;

const desktopSearchReplacement = `      const queryLower = debouncedSearchQuery.toLowerCase();
      const terms = queryLower.split(/\\s+/).filter(Boolean);
      const matchesSearch = debouncedSearchQuery === "" || terms.every(term => 
        (product.title && product.title.toLowerCase().includes(term)) ||
        (product.sku && product.sku.toLowerCase().includes(term)) ||
        (product.variantes?.some(v => v.sku?.toLowerCase().includes(term))) ||
        (product.categoria && product.categoria.toLowerCase().includes(term))
      );`;

if(code.includes(desktopSearchTarget)) {
  code = code.replace(desktopSearchTarget, desktopSearchReplacement);
  console.log("Patched desktop search");
} else {
  console.log("Could not find desktop search target");
}

const mobileSearchTarget = `      const skuMatch = product.sku && product.sku.toLowerCase() === queryLower;
      const variantSkuMatch = product.variantes?.some(v => v.sku?.toLowerCase() === queryLower);
      
      const titleMatch = product.title && product.title.toLowerCase().includes(queryLower);
      const handleMatch = product.handle && product.handle.toLowerCase().includes(queryLower);`;

const mobileSearchReplacement = `      const terms = queryLower.split(/\\s+/).filter(Boolean);
      
      const isMatch = terms.every(term => 
        (product.title && product.title.toLowerCase().includes(term)) ||
        (product.sku && product.sku.toLowerCase().includes(term)) ||
        (product.handle && product.handle.toLowerCase().includes(term)) ||
        (product.categoria && product.categoria.toLowerCase().includes(term)) ||
        (product.variantes?.some(v => v.sku?.toLowerCase().includes(term)))
      );`;

const returnTarget = `      return matchesMarca && (skuMatch || variantSkuMatch || titleMatch || handleMatch);`;
const returnReplacement = `      return matchesMarca && isMatch;`;

if(code.includes(mobileSearchTarget)) {
  code = code.replace(mobileSearchTarget, mobileSearchReplacement);
  code = code.replace(returnTarget, returnReplacement);
  console.log("Patched mobile search");
} else {
  console.log("Could not find mobile search target");
}

fs.writeFileSync('src/App.tsx', code);
