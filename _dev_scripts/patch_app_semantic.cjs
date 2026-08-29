const fs = require('fs');
let code = fs.readFileSync('src/App.tsx', 'utf-8');

// Imports
code = code.replace(
  'import { ProductDetailsModal } from "./components/ProductDetailsModal";',
  'import { ProductDetailsModal } from "./components/ProductDetailsModal";\nimport { SemanticSearchModal } from "./components/SemanticSearchModal";'
);

// State
const stateTarget = `const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);`;
const stateReplacement = `const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isSemanticSearchOpen, setIsSemanticSearchOpen] = useState(false);`;

code = code.replace(stateTarget, stateReplacement);

// Pass to TopNavigation
const topNavTarget = `<TopNavigation
          isDark={isDark}
          onToggleTheme={() => setIsDark(!isDark)}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          debouncedSearchQuery={debouncedSearchQuery}
          isSearchFocused={isSearchFocused}
          setIsSearchFocused={setIsSearchFocused}
          filteredProducts={filteredProducts}
          setSelectedProduct={setSelectedProduct}
          categories={categories}
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
          marcas={marcas}
          selectedMarca={selectedMarca}
          setSelectedMarca={setSelectedMarca}
          sortBy={sortBy}
          setSortBy={setSortBy}
        />`;
const topNavReplacement = `<TopNavigation
          isDark={isDark}
          onToggleTheme={() => setIsDark(!isDark)}
          onOpenSemanticSearch={() => setIsSemanticSearchOpen(true)}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          debouncedSearchQuery={debouncedSearchQuery}
          isSearchFocused={isSearchFocused}
          setIsSearchFocused={setIsSearchFocused}
          filteredProducts={filteredProducts}
          setSelectedProduct={setSelectedProduct}
          categories={categories}
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
          marcas={marcas}
          selectedMarca={selectedMarca}
          setSelectedMarca={setSelectedMarca}
          sortBy={sortBy}
          setSortBy={setSortBy}
        />`;
        
code = code.replace(topNavTarget, topNavReplacement);

// Render modal at the bottom
const modalTarget = `      {/* Global Modals & Toasts */}`;
const modalReplacement = `      {/* Global Modals & Toasts */}
      <SemanticSearchModal 
        isOpen={isSemanticSearchOpen}
        onClose={() => setIsSemanticSearchOpen(false)}
        onSelectProduct={(p) => {
          setIsSemanticSearchOpen(false);
          // Adapt the basic product shape from semantic search to the full Product shape if needed
          const adaptedProduct = {
            id: p.ID_Producto || p.id || Math.random().toString(),
            title: p.Modelo || p.title,
            price: p.Precio_MXN?.toString() || p.price?.amount?.toString() || "0",
            sku: p.SKU || p.sku,
            images: [p.Imagen_URL || (p.media && p.media[0]?.url) || ""],
            url: p.URL_Producto || p.url,
            categoria: p.Tipo || p.product_type,
            marca: p.marca || "",
            etiquetas: [],
            variantes: []
          };
          setSelectedProduct(adaptedProduct as any);
        }}
        domain="catalogo-vianney.myshopify.com"
      />`;

code = code.replace(modalTarget, modalReplacement);

fs.writeFileSync('src/App.tsx', code);
console.log("PATCHED App.tsx for Semantic Search");
