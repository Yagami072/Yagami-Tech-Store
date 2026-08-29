const fs = require('fs');

let appCode = fs.readFileSync('src/App.tsx', 'utf-8');

const desktopTarget = `      const queryLower = debouncedSearchQuery.toLowerCase();
      const terms = queryLower.split(/\\s+/).filter(Boolean);
      const matchesSearch = terms.every(term => 
        (product.title && product.title.toLowerCase().includes(term)) ||
        (product.sku && product.sku.toLowerCase().includes(term)) ||
        (product.etiquetas && product.etiquetas.some((t) => t.toLowerCase().includes(term))) ||
        (product.categoria && product.categoria.toLowerCase().includes(term)) ||
        (product.variantes && product.variantes.some((v: any) => v.sku && String(v.sku).toLowerCase().includes(term)))
      );`;

const desktopReplacement = `      const queryLower = debouncedSearchQuery.normalize("NFD").replace(/[\\u0300-\\u036f]/g, "").toLowerCase();
      const terms = queryLower.split(/\\s+/).filter(Boolean);
      const matchesSearch = terms.every(term => 
        (product.title && product.title.normalize("NFD").replace(/[\\u0300-\\u036f]/g, "").toLowerCase().includes(term)) ||
        (product.sku && String(product.sku).toLowerCase().includes(term)) ||
        (product.etiquetas && product.etiquetas.some((t) => t.normalize("NFD").replace(/[\\u0300-\\u036f]/g, "").toLowerCase().includes(term))) ||
        (product.categoria && product.categoria.normalize("NFD").replace(/[\\u0300-\\u036f]/g, "").toLowerCase().includes(term)) ||
        (product.variantes && product.variantes.some((v: any) => v.sku && String(v.sku).toLowerCase().includes(term)))
      );`;

appCode = appCode.replace(desktopTarget, desktopReplacement);

const mobileTarget = `    const queryLower = debouncedMobileSearchQuery.toLowerCase();
    const terms = queryLower.split(/\\s+/).filter(Boolean);
    return products.filter((product) => {
      const matchesMarca = selectedMarca === "TODAS" || (product.marca && product.marca.toUpperCase() === selectedMarca);
      
      const isMatch = terms.every(term => 
        (product.title && product.title.toLowerCase().includes(term)) ||
        (product.sku && product.sku.toLowerCase().includes(term)) ||
        (product.etiquetas && product.etiquetas.some((t) => t.toLowerCase().includes(term))) ||
        (product.categoria && product.categoria.toLowerCase().includes(term)) ||
        (product.variantes && product.variantes.some((v: any) => v.sku && String(v.sku).toLowerCase().includes(term)))
      );
      return matchesMarca && isMatch;
    });`;

const mobileReplacement = `    const queryLower = debouncedMobileSearchQuery.normalize("NFD").replace(/[\\u0300-\\u036f]/g, "").toLowerCase();
    const terms = queryLower.split(/\\s+/).filter(Boolean);
    return products.filter((product) => {
      const matchesMarca = selectedMarca === "TODAS" || (product.marca && product.marca.toUpperCase() === selectedMarca);
      
      const isMatch = terms.every(term => 
        (product.title && product.title.normalize("NFD").replace(/[\\u0300-\\u036f]/g, "").toLowerCase().includes(term)) ||
        (product.sku && String(product.sku).toLowerCase().includes(term)) ||
        (product.etiquetas && product.etiquetas.some((t) => t.normalize("NFD").replace(/[\\u0300-\\u036f]/g, "").toLowerCase().includes(term))) ||
        (product.categoria && product.categoria.normalize("NFD").replace(/[\\u0300-\\u036f]/g, "").toLowerCase().includes(term)) ||
        (product.variantes && product.variantes.some((v: any) => v.sku && String(v.sku).toLowerCase().includes(term)))
      );
      return matchesMarca && isMatch;
    });`;

appCode = appCode.replace(mobileTarget, mobileReplacement);

fs.writeFileSync('src/App.tsx', appCode);
console.log("Patched accents handling in App.tsx");
