const fs = require('fs');

let code = fs.readFileSync('src/App.tsx', 'utf-8');

const target = `      <SemanticSearchModal 
        isOpen={isSemanticSearchOpen}
        onClose={() => setIsSemanticSearchOpen(false)}
        onSelectProduct={(p: any) => {
          setIsSemanticSearchOpen(false);`;

const replacement = `      <SemanticSearchModal 
        isOpen={isSemanticSearchOpen}
        onClose={() => setIsSemanticSearchOpen(false)}
        onSelectProduct={(p: any) => {
          setIsSemanticSearchOpen(false);
          setActiveAppTab('home');`;

if (code.includes(target)) {
  code = code.replace(target, replacement);
  fs.writeFileSync('src/App.tsx', code);
  console.log("Patched SemanticSearchModal handler in App.tsx (2)");
} else {
  console.log("Could not find SemanticSearchModal target in App.tsx (2)");
}
