const fs = require('fs');

// Patch App.tsx
let appCode = fs.readFileSync('src/App.tsx', 'utf-8');

const desktopTarget = `      const queryLower = debouncedSearchQuery.toLowerCase();
      const matchesSearch =
        product.title.toLowerCase().includes(queryLower) ||
        (product.sku && product.sku.toLowerCase().includes(queryLower)) ||
        (product.etiquetas && product.etiquetas.some((t) => t.toLowerCase().includes(queryLower))) ||
        (product.variantes && product.variantes.some((v: any) => v.sku && String(v.sku).toLowerCase().includes(queryLower)));`;

const desktopReplacement = `      const queryLower = debouncedSearchQuery.toLowerCase();
      const terms = queryLower.split(/\\s+/).filter(Boolean);
      const matchesSearch = terms.every(term => 
        (product.title && product.title.toLowerCase().includes(term)) ||
        (product.sku && product.sku.toLowerCase().includes(term)) ||
        (product.etiquetas && product.etiquetas.some((t) => t.toLowerCase().includes(term))) ||
        (product.categoria && product.categoria.toLowerCase().includes(term)) ||
        (product.variantes && product.variantes.some((v: any) => v.sku && String(v.sku).toLowerCase().includes(term)))
      );`;

if(appCode.includes(desktopTarget)) {
  appCode = appCode.replace(desktopTarget, desktopReplacement);
  console.log("Patched App.tsx (desktop search)");
}

const mobileTarget = `    const queryLower = debouncedMobileSearchQuery.toLowerCase();
    return products.filter((product) => {
      return (
        product.title.toLowerCase().includes(queryLower) ||
        (product.sku && product.sku.toLowerCase().includes(queryLower)) ||
        (product.etiquetas && product.etiquetas.some((t) => t.toLowerCase().includes(queryLower))) ||
        (product.variantes && product.variantes.some((v: any) => v.sku && String(v.sku).toLowerCase().includes(queryLower)))
      );
    });`;

const mobileReplacement = `    const queryLower = debouncedMobileSearchQuery.toLowerCase();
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

if(appCode.includes(mobileTarget)) {
  appCode = appCode.replace(mobileTarget, mobileReplacement);
  console.log("Patched App.tsx (mobile search)");
}

fs.writeFileSync('src/App.tsx', appCode);

// Patch MobileSearchModal.tsx
let modalCode = fs.readFileSync('src/components/MobileSearchModal.tsx', 'utf-8');

const inputTarget = `className={\`w-full bg-zinc-100 dark:bg-zinc-900 border-none py-3 pl-10 \${selectedMarca === "Vianney" && onOpenSemanticSearch ? "pr-20" : "pr-10"} text-sm font-medium tracking-widest uppercase focus:outline-none focus:ring-2 focus:ring-zinc-200 dark:focus:ring-zinc-800 transition-shadow text-zinc-900 dark:text-white placeholder-zinc-400 dark:placeholder-zinc-500 rounded-xl\`}`;

const inputReplacement = `className={\`w-full bg-zinc-100 dark:bg-zinc-900 border-none py-3 pl-10 \${(selectedMarca === "TODAS" || selectedMarca?.toUpperCase() === "VIANNEY") && onOpenSemanticSearch ? "pr-20" : "pr-10"} text-sm font-medium tracking-widest uppercase focus:outline-none focus:ring-2 focus:ring-zinc-200 dark:focus:ring-zinc-800 transition-shadow text-zinc-900 dark:text-white placeholder-zinc-400 dark:placeholder-zinc-500 rounded-xl\`}`;

modalCode = modalCode.replace(inputTarget, inputReplacement);

const clearBtnTarget = `className={\`absolute \${selectedMarca === "Vianney" && onOpenSemanticSearch ? "right-12" : "right-3"} top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-900 dark:hover:text-white\`}`;

const clearBtnReplacement = `className={\`absolute \${(selectedMarca === "TODAS" || selectedMarca?.toUpperCase() === "VIANNEY") && onOpenSemanticSearch ? "right-12" : "right-3"} top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-900 dark:hover:text-white\`}`;

modalCode = modalCode.replace(clearBtnTarget, clearBtnReplacement);

const semanticBtnTarget = `{selectedMarca === "Vianney" && onOpenSemanticSearch && (`

const semanticBtnReplacement = `{(selectedMarca === "TODAS" || selectedMarca?.toUpperCase() === "VIANNEY") && onOpenSemanticSearch && (`

modalCode = modalCode.replace(semanticBtnTarget, semanticBtnReplacement);

fs.writeFileSync('src/components/MobileSearchModal.tsx', modalCode);
console.log("Patched MobileSearchModal.tsx");
