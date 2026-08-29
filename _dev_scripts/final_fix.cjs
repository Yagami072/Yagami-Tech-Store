const fs = require('fs');

let app = fs.readFileSync('src/App.tsx', 'utf-8');
if (!app.includes('import { SemanticSearchModal }')) {
  app = app.replace(
    'import { ProductModal } from "./components/ProductModal";',
    'import { ProductModal } from "./components/ProductModal";\nimport { SemanticSearchModal } from "./components/SemanticSearchModal";'
  );
}

app = app.replace(
  'onSelectProduct={(p) => {',
  'onSelectProduct={(p: any) => {'
);
fs.writeFileSync('src/App.tsx', app);

let server = fs.readFileSync('server.ts', 'utf-8');
server = server.replace(
  'async searchCatalog(query: string, shopId?: string) {',
  'async searchCatalog(query: string, _shopId?: string) {'
);
fs.writeFileSync('server.ts', server);

