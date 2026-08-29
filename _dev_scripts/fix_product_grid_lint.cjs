const fs = require('fs');

// Fix ProductGrid.tsx
let gridCode = fs.readFileSync('src/components/ProductGrid.tsx', 'utf-8');
// Remove unused imports
gridCode = gridCode.replace(`import { ShoppingBag, Share2, Plus, Check } from 'lucide-react';`, `import { Share2, Plus, Check, Tag } from 'lucide-react';`);
gridCode = gridCode.replace(`import { formatVariantSize } from '../utils/formatters';\n`, ``);
// Add useQuote import
gridCode = gridCode.replace(`import { getOptimizedImageUrl } from '../utils/image';`, `import { getOptimizedImageUrl } from '../utils/image';\nimport { useQuote } from '../context/QuoteContext';`);

// Add addToQuote to the function
gridCode = gridCode.replace(`  return (\n    <>`, `  const { addToQuote } = useQuote();\n\n  return (\n    <>`);

fs.writeFileSync('src/components/ProductGrid.tsx', gridCode);

// Fix App.tsx
let appCode = fs.readFileSync('src/App.tsx', 'utf-8');
appCode = appCode.replace(`Tag, `, ``);
appCode = appCode.replace(`Share2, `, ``);
appCode = appCode.replace(`Plus, `, ``);
appCode = appCode.replace(`import { TiltCard } from "./components/TiltCard";\n`, ``);
appCode = appCode.replace(`import { ImageWithSkeleton } from "./components/ImageWithSkeleton";\n`, ``);

fs.writeFileSync('src/App.tsx', appCode);

console.log("FIXED LINT");
