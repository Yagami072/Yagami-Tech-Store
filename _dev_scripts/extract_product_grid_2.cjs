const fs = require('fs');

let appCode = fs.readFileSync('src/App.tsx', 'utf-8');

// Find the grid boundaries
const gridStartMarker = `          ) : (
            /* Products Grid */`;
const gridEndMarker = `              </div>
            </div>
          )}`;

const startIndex = appCode.indexOf("/* Products Grid */") - 13;
const endIndex = appCode.indexOf(gridEndMarker) + gridEndMarker.length - 1; // excluding the closing brace of the JSX block if we just replace the JSX.

// Wait, let's just replace the <motion.div> block and the <div className="mt-8 flex justify-center items-center gap-4 pb-8"> block.
const motionDivStart = appCode.indexOf("<motion.div\n              key={`${selectedCategory}");
const paginationDivEnd = appCode.indexOf("Siguiente\n                </button>\n              </div>\n            </div>");
const absoluteEnd = paginationDivEnd + "Siguiente\n                </button>\n              </div>\n            </div>".length;

if (motionDivStart === -1 || paginationDivEnd === -1) {
  console.log("NOT FOUND");
  process.exit(1);
}

const gridContent = appCode.substring(motionDivStart, absoluteEnd);

const componentCode = `import React from 'react';
import { motion } from 'motion/react';
import { ShoppingBag, Share2, Plus, Check } from 'lucide-react';
import { TiltCard } from './TiltCard';
import { ImageWithSkeleton } from './ImageWithSkeleton';
import { getOptimizedImageUrl } from '../utils/image';
import { formatVariantSize } from '../utils/formatters';
import { Product, ProductVariant } from '../types';

interface ProductGridProps {
  paginatedProducts: Product[];
  addedAnimationId: string | null;
  selectedCategory: string;
  selectedMarca: string;
  searchQuery: string;
  currentPage: number;
  mobileCols: 1 | 2;
  totalPages: number;
  openModal: (product: Product) => void;
  setQuickAddProduct: (product: Product | null) => void;
  setCurrentPage: (updater: (prev: number) => number) => void;
  shareProductWhatsApp: (product: Product, variant?: ProductVariant, e?: React.MouseEvent) => void;
}

export function ProductGrid({
  paginatedProducts,
  addedAnimationId,
  selectedCategory,
  selectedMarca,
  searchQuery,
  currentPage,
  mobileCols,
  totalPages,
  openModal,
  setQuickAddProduct,
  setCurrentPage,
  shareProductWhatsApp
}: ProductGridProps) {
  return (
    <>
      ${gridContent}
    </>
  );
}
`;

fs.writeFileSync('src/components/ProductGrid.tsx', componentCode);

// Update App.tsx
const newAppCode = appCode.substring(0, motionDivStart) + 
  `<ProductGrid
              paginatedProducts={paginatedProducts}
              addedAnimationId={addedAnimationId}
              selectedCategory={selectedCategory}
              selectedMarca={selectedMarca}
              searchQuery={searchQuery}
              currentPage={currentPage}
              mobileCols={mobileCols}
              totalPages={totalPages}
              openModal={openModal}
              setQuickAddProduct={setQuickAddProduct}
              setCurrentPage={setCurrentPage}
              shareProductWhatsApp={shareProductWhatsApp}
            />` + 
  appCode.substring(absoluteEnd);

fs.writeFileSync('src/App.tsx', newAppCode);

// Ensure import in App.tsx
let finalAppCode = fs.readFileSync('src/App.tsx', 'utf-8');
if (!finalAppCode.includes("import { ProductGrid }")) {
  const importStatement = `import { ProductGrid } from "./components/ProductGrid";\n`;
  const lastImportIndex = finalAppCode.lastIndexOf("import ");
  const endOfLastImport = finalAppCode.indexOf("\n", lastImportIndex) + 1;
  finalAppCode = finalAppCode.substring(0, endOfLastImport) + importStatement + finalAppCode.substring(endOfLastImport);
  fs.writeFileSync('src/App.tsx', finalAppCode);
}

console.log("EXTRACTED");
