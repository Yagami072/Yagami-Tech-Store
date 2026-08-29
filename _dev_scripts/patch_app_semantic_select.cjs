const fs = require('fs');

let code = fs.readFileSync('src/App.tsx', 'utf-8');

const target = `<SemanticSearchModal
        isOpen={isSemanticSearchOpen}
        onClose={() => setIsSemanticSearchOpen(false)}
        onSelectProduct={(p) => {
          setIsSemanticSearchOpen(false);
          openModal(p);
        }}
        domain={storeDomain}
      />`;

const replacement = `<SemanticSearchModal
        isOpen={isSemanticSearchOpen}
        onClose={() => setIsSemanticSearchOpen(false)}
        onSelectProduct={(p) => {
          setIsSemanticSearchOpen(false);
          setActiveAppTab('home');
          openModal(p);
        }}
        domain={storeDomain}
      />`;

if (code.includes(target)) {
  code = code.replace(target, replacement);
  fs.writeFileSync('src/App.tsx', code);
  console.log("Patched SemanticSearchModal handler in App.tsx");
} else {
  console.log("Could not find SemanticSearchModal target in App.tsx");
}
