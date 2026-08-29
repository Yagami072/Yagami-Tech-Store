const fs = require('fs');

let code = fs.readFileSync('src/App.tsx', 'utf-8');

const target = `<MobileSearchModal 
        activeAppTab={activeAppTab}
        setActiveAppTab={setActiveAppTab}
        mobileSearchQuery={mobileSearchQuery}
        setMobileSearchQuery={setMobileSearchQuery}
        mobileFilteredProducts={mobileFilteredProducts}
        setSelectedProduct={openModal}
      />`;

const replacement = `<MobileSearchModal 
        activeAppTab={activeAppTab}
        setActiveAppTab={setActiveAppTab}
        mobileSearchQuery={mobileSearchQuery}
        setMobileSearchQuery={setMobileSearchQuery}
        mobileFilteredProducts={mobileFilteredProducts}
        setSelectedProduct={openModal}
        selectedMarca={selectedMarca}
        onOpenSemanticSearch={() => setIsSemanticSearchOpen(true)}
      />`;

if (code.includes(target)) {
  code = code.replace(target, replacement);
  fs.writeFileSync('src/App.tsx', code);
  console.log("Patched App.tsx");
} else {
  console.log("Could not find target in App.tsx");
}
