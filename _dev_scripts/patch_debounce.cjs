const fs = require('fs');

let appCode = fs.readFileSync('src/App.tsx', 'utf-8');

// Add import
appCode = appCode.replace(
  'import { ToastNotification } from "./components/ToastNotification";',
  'import { ToastNotification } from "./components/ToastNotification";\nimport { useDebounce } from "./hooks/useDebounce";'
);

// Apply useDebounce hook
appCode = appCode.replace(
  'const [mobileSearchQuery, setMobileSearchQuery] = useState("");',
  'const [mobileSearchQuery, setMobileSearchQuery] = useState("");\n  const debouncedSearchQuery = useDebounce(searchQuery, 300);\n  const debouncedMobileSearchQuery = useDebounce(mobileSearchQuery, 300);'
);

// Update filteredProducts
appCode = appCode.replace(
  /const queryLower = searchQuery.toLowerCase\(\);/g,
  'const queryLower = debouncedSearchQuery.toLowerCase();'
);
appCode = appCode.replace(
  /}, \[products, searchQuery, selectedCategory, selectedMarca, sortBy\]\);/g,
  '}, [products, debouncedSearchQuery, selectedCategory, selectedMarca, sortBy]);'
);

// Update mobileFilteredProducts
appCode = appCode.replace(
  /if \(\!mobileSearchQuery\) return \[\];/g,
  'if (!debouncedMobileSearchQuery) return [];'
);
appCode = appCode.replace(
  /const queryLower = mobileSearchQuery.toLowerCase\(\);/g,
  'const queryLower = debouncedMobileSearchQuery.toLowerCase();'
);
appCode = appCode.replace(
  /}, \[products, mobileSearchQuery\]\);/g,
  '}, [products, debouncedMobileSearchQuery]);'
);

fs.writeFileSync('src/App.tsx', appCode);
console.log("PATCHED");
