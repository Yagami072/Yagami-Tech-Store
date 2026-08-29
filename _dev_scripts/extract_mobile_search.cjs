const fs = require('fs');

let appCode = fs.readFileSync('src/App.tsx', 'utf-8');

const searchStartMarker = `{/* Mobile Search Modal */}`;
const searchEndMarker = `        )}
      </AnimatePresence>`; // This matches the end of the modal. Let's find exactly.

const startIndex = appCode.indexOf(searchStartMarker);

// Find the corresponding closing AnimatePresence tag for this block
let searchIndex = startIndex;
let blockCount = 0;
let foundStart = false;
let endIndex = -1;

// This is tricky. Let's just find the next `{/* Mobile Bottom Navigation Bar */}` 
const nextMarker = `{/* Mobile Bottom Navigation Bar */}`;
const bottomNavIndex = appCode.indexOf(nextMarker);
if (startIndex !== -1 && bottomNavIndex !== -1) {
  // It ends right before bottomNavIndex
  endIndex = bottomNavIndex;
}

if (startIndex === -1 || endIndex === -1) {
  console.log("NOT FOUND");
  process.exit(1);
}

const searchContent = appCode.substring(startIndex + searchStartMarker.length, endIndex);

const componentCode = `import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShoppingBag, Search, ChevronLeft, X } from 'lucide-react';
import { Product } from '../types';
import { getOptimizedImageUrl } from '../utils/image';

interface MobileSearchModalProps {
  activeAppTab: string;
  setActiveAppTab: (tab: string) => void;
  mobileSearchQuery: string;
  setMobileSearchQuery: (query: string) => void;
  mobileFilteredProducts: Product[];
  setSelectedProduct: (product: Product | null) => void;
}

export function MobileSearchModal({
  activeAppTab,
  setActiveAppTab,
  mobileSearchQuery,
  setMobileSearchQuery,
  mobileFilteredProducts,
  setSelectedProduct
}: MobileSearchModalProps) {
  return (
    <AnimatePresence>
      ${searchContent.replace(/^[\s\S]*?<AnimatePresence>/, "").replace(/<\/AnimatePresence>[\s\S]*$/, "")}
    </AnimatePresence>
  );
}
`;

fs.writeFileSync('src/components/MobileSearchModal.tsx', componentCode);

const propsString = `<MobileSearchModal 
        activeAppTab={activeAppTab}
        setActiveAppTab={setActiveAppTab}
        mobileSearchQuery={mobileSearchQuery}
        setMobileSearchQuery={setMobileSearchQuery}
        mobileFilteredProducts={mobileFilteredProducts}
        setSelectedProduct={setSelectedProduct}
      />\n\n      `;

const newAppCode = appCode.substring(0, startIndex) + propsString + appCode.substring(endIndex);

fs.writeFileSync('src/App.tsx', newAppCode);

let finalAppCode = fs.readFileSync('src/App.tsx', 'utf-8');
if (!finalAppCode.includes("import { MobileSearchModal }")) {
  const importStatement = `import { MobileSearchModal } from "./components/MobileSearchModal";\n`;
  const lastImportIndex = finalAppCode.lastIndexOf("import ");
  const endOfLastImport = finalAppCode.indexOf("\n", lastImportIndex) + 1;
  finalAppCode = finalAppCode.substring(0, endOfLastImport) + importStatement + finalAppCode.substring(endOfLastImport);
  fs.writeFileSync('src/App.tsx', finalAppCode);
}

console.log("EXTRACTED");
