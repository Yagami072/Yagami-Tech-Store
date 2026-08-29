const fs = require('fs');

// Fix TopNavigation
let topNav = fs.readFileSync('src/components/TopNavigation.tsx', 'utf-8');
const topNavPropsRegex = /onToggleTheme,\s*onOpenSemanticSearch,?\s*(isDark|searchQuery)/g;
// Clean up destructuring:
topNav = topNav.replace(/onToggleTheme,[\s\n]*onOpenSemanticSearch,/g, 'onToggleTheme,');
topNav = topNav.replace(
  'onToggleTheme,',
  'onToggleTheme,\n  onOpenSemanticSearch,'
);

// If Sparkles is missing from lucide-react import
if (!topNav.includes('Sparkles,')) {
    topNav = topNav.replace('import { Search, X', 'import { Sparkles, Search, X');
    topNav = topNav.replace('import { ShoppingBag', 'import { Sparkles, ShoppingBag');
}
fs.writeFileSync('src/components/TopNavigation.tsx', topNav);

// Fix App.tsx
let app = fs.readFileSync('src/App.tsx', 'utf-8');
// Remove duplicate isSemanticSearchOpen
app = app.replace(/const \[isSemanticSearchOpen, setIsSemanticSearchOpen\] = useState\(false\);\s*const \[isSemanticSearchOpen, setIsSemanticSearchOpen\] = useState\(false\);/g, 'const [isSemanticSearchOpen, setIsSemanticSearchOpen] = useState(false);');

fs.writeFileSync('src/App.tsx', app);

// Fix server.ts
let server = fs.readFileSync('server.ts', 'utf-8');
server = server.replace(/class ShopifyMCPClient \{\n  domain: string;\n  domain;/g, 'class ShopifyMCPClient {\n  domain: string;');
server = server.replace(/catch \(err\) \{/g, 'catch (err: any) {');
server = server.replace(/if \(\(result\.result as any\)\.structuredContent\)\n*.*\n*.*\n*.*else mcpData/g, `
      if ((result.result as any).structuredContent) mcpData = (result.result as any).structuredContent;
      else if ((result.result as any).content && (result.result as any).content[0]) mcpData = (result.result as any).content[0].structuredContent;
      else mcpData = result.result;
`);

fs.writeFileSync('server.ts', server);
