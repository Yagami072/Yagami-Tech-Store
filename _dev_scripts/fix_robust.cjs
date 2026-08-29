const fs = require('fs');

// Fix TopNavigation.tsx
let topNav = fs.readFileSync('src/components/TopNavigation.tsx', 'utf-8');
if (!topNav.includes('onOpenSemanticSearch?:')) {
  topNav = topNav.replace(
    'toggleDarkMode: () => void;',
    'toggleDarkMode: () => void;\n  onOpenSemanticSearch?: () => void;'
  );
}
if (!topNav.includes('onOpenSemanticSearch,')) {
  topNav = topNav.replace(
    'toggleDarkMode,',
    'toggleDarkMode,\n  onOpenSemanticSearch,'
  );
}
if (!topNav.includes('Sparkles')) {
  topNav = topNav.replace('import { ShoppingBag', 'import { Sparkles, ShoppingBag');
}
fs.writeFileSync('src/components/TopNavigation.tsx', topNav);

// Fix App.tsx
let app = fs.readFileSync('src/App.tsx', 'utf-8');
// Deduplicate isSemanticSearchOpen
if (app.match(/const \[isSemanticSearchOpen/g)?.length > 1) {
  app = app.replace('const [isSemanticSearchOpen, setIsSemanticSearchOpen] = useState(false);', '');
}

if (!app.includes('onOpenSemanticSearch={() => setIsSemanticSearchOpen(true)}')) {
  app = app.replace(
    'toggleDarkMode={toggleDarkMode}',
    'toggleDarkMode={toggleDarkMode}\n        onOpenSemanticSearch={() => setIsSemanticSearchOpen(true)}'
  );
}

// Ensure SemanticSearchModal is at the bottom
if (!app.includes('<SemanticSearchModal')) {
  app = app.replace(
    '{/* Global Modals & Toasts */}',
    `{/* Global Modals & Toasts */}\n      <SemanticSearchModal \n        isOpen={isSemanticSearchOpen}\n        onClose={() => setIsSemanticSearchOpen(false)}\n        onSelectProduct={(p) => {\n          setIsSemanticSearchOpen(false);\n          const adaptedProduct = {\n            id: p.ID_Producto || p.id || Math.random().toString(),\n            title: p.Modelo || p.title,\n            price: p.Precio_MXN?.toString() || p.price?.amount?.toString() || "0",\n            sku: p.SKU || p.sku,\n            images: [p.Imagen_URL || (p.media && p.media[0]?.url) || ""],\n            url: p.URL_Producto || p.url,\n            categoria: p.Tipo || p.product_type,\n            marca: p.marca || "",\n            etiquetas: [],\n            variantes: []\n          };\n          setSelectedProduct(adaptedProduct as any);\n        }}\n        domain="catalogo-vianney.myshopify.com"\n      />`
  );
}

fs.writeFileSync('src/App.tsx', app);

// Fix server.ts typescript errors (domain duplicate, unused shopId, structuredContent etc)
let server = fs.readFileSync('server.ts', 'utf-8');
server = server.replace(/class ShopifyMCPClient \{\n  domain: string;\n  domain;/g, 'class ShopifyMCPClient {\n  domain: string;');
// fix structuredContent accesses
server = server.replace(/if \(\(result\.result as any\)\.structuredContent\) mcpData \= \(\(result\.result as any\)\.structuredContent\);/g, ''); // cleanup previous
server = server.replace(/else if \(\(result\.result as any\)\.content \&\& \(\(result\.result as any\)\.content\[0\]\)\) mcpData \= \(\(result\.result as any\)\.content\[0\]\.structuredContent\);/g, '');
server = server.replace(/else mcpData \= result\.result;/g, '');

const rightReplacement = `
      if (result && result.result) {
        const res = result.result as any;
        if (res.structuredContent) mcpData = res.structuredContent;
        else if (res.content && res.content[0]) mcpData = res.content[0].structuredContent;
        else mcpData = res;
      }
`;
server = server.replace(/if \(\(result\.result as any\)\.structuredContent\)[\s\S]*?else mcpData = result\.result;/g, rightReplacement);

fs.writeFileSync('server.ts', server);

