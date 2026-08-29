const fs = require('fs');

let appCode = fs.readFileSync('src/App.tsx', 'utf-8');

// Find the grid boundaries
const gridStartMarker = `{/* Products Grid */}`;
const gridEndMarker = `          )}

        </div>
      </main>`;

const startIndex = appCode.indexOf(gridStartMarker);
const endIndex = appCode.indexOf(gridEndMarker);

if (startIndex === -1 || endIndex === -1) {
  console.log("NOT FOUND");
  process.exit(1);
}

const gridContent = appCode.substring(startIndex, endIndex);

// We need to create ProductGrid.tsx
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
const newAppCode = appCode.substring(0, startIndex) + 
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
            />\n` + 
  appCode.substring(endIndex);

fs.writeFileSync('src/App.tsx', newAppCode);

// Ensure import in App.tsx
if (!newAppCode.includes("ProductGrid")) {
  let finalAppCode = fs.readFileSync('src/App.tsx', 'utf-8');
  const importStatement = `import { ProductGrid } from "./components/ProductGrid";\n`;
  const lastImportIndex = finalAppCode.lastIndexOf("import ");
  const endOfLastImport = finalAppCode.indexOf("\n", lastImportIndex) + 1;
  finalAppCode = finalAppCode.substring(0, endOfLastImport) + importStatement + finalAppCode.substring(endOfLastImport);
  fs.writeFileSync('src/App.tsx', finalAppCode);
}

console.log("EXTRACTED");
