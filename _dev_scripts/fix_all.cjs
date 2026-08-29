const fs = require('fs');

// Fix TopNavigation
let topNav = fs.readFileSync('src/components/TopNavigation.tsx', 'utf-8');
if (!topNav.includes('onOpenSemanticSearch?:')) {
  topNav = topNav.replace('onToggleTheme: () => void;', 'onToggleTheme: () => void;\n  onOpenSemanticSearch?: () => void;');
}
if (!topNav.includes('Sparkles')) {
  topNav = topNav.replace('import { ShoppingBag', 'import { Sparkles, ShoppingBag');
}
// Add onOpenSemanticSearch to destructured props!
topNav = topNav.replace(
  'onToggleTheme,',
  'onToggleTheme,\n  onOpenSemanticSearch,'
);
fs.writeFileSync('src/components/TopNavigation.tsx', topNav);

// Fix App.tsx
let app = fs.readFileSync('src/App.tsx', 'utf-8');
app = app.replace(
  'const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);',
  'const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);\n  const [isSemanticSearchOpen, setIsSemanticSearchOpen] = useState(false);'
);
fs.writeFileSync('src/App.tsx', app);

// Fix server.ts (Add 'any' annotations and handle interaction.text)
let server = fs.readFileSync('server.ts', 'utf-8');

server = server.replace(
  'class ShopifyMCPClient {',
  'class ShopifyMCPClient {\n  domain: string;'
);
server = server.replace(
  'constructor(domain) {',
  'constructor(domain: string) {'
);
server = server.replace(
  'async searchCatalog(query, shopId) {',
  'async searchCatalog(query: string, shopId?: string) {'
);
server = server.replace(
  'keywords.every(kw => text.includes(kw));',
  'keywords.every((kw: string) => text.includes(kw));'
);
server = server.replace(
  'variants: p.variantes.map(v => ({',
  'variants: p.variantes.map((v: any) => ({'
);

server = server.replace(
  'const outputText = interaction.text() ||',
  'const outputText = (interaction as any).text ||'
);
server = server.replace(
  'catch (err) {',
  'catch (err: any) {'
);
server = server.replace(
  'mcpProducts.forEach(prod => {',
  'mcpProducts.forEach((prod: any) => {'
);
server = server.replace(
  'prod.variants.forEach(v => {',
  'prod.variants.forEach((v: any) => {'
);
server = server.replace(
  'v.options?.map(o => o.label)',
  'v.options?.map((o: any) => o.label)'
);
server = server.replace(
  'const transformedItems = [];',
  'const transformedItems: any[] = [];'
);
server = server.replace(
  'if (result.result.structuredContent)',
  'if ((result.result as any).structuredContent)'
);
server = server.replace(
  'if (result.result.content &&',
  'if ((result.result as any).content &&'
);
server = server.replace(
  'mcpData = result.result.content[0]',
  'mcpData = (result.result as any).content[0]'
);


fs.writeFileSync('server.ts', server);

