const fs = require('fs');
let appCode = fs.readFileSync('src/App.tsx', 'utf-8');
appCode = appCode.replace(/ShoppingBag, /, "");
appCode = appCode.replace(/X, /, "");
appCode = appCode.replace(/Search, /, "");
appCode = appCode.replace(/ChevronLeft, /, "");
appCode = appCode.replace(/RefreshCw, /, "");
fs.writeFileSync('src/App.tsx', appCode);

let searchCode = fs.readFileSync('src/components/MobileSearchModal.tsx', 'utf-8');
searchCode = searchCode.replace(`  activeAppTab: string;
  setActiveAppTab: (tab: string) => void;`, 
  `  activeAppTab: 'home' | 'search' | 'quote' | 'profile';
  setActiveAppTab: (tab: 'home' | 'search' | 'quote' | 'profile') => void;`);
fs.writeFileSync('src/components/MobileSearchModal.tsx', searchCode);
console.log("FIXED LINT");
