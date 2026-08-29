const fs = require('fs');

let appCode = fs.readFileSync('src/App.tsx', 'utf-8');

const navStartMarker = `      {/* Sticky Header */}
      <nav`;
const navEndMarker = `      </nav>`;

const startIndex = appCode.indexOf(navStartMarker);
const endIndex = appCode.indexOf(navEndMarker) + navEndMarker.length;

if (startIndex === -1 || endIndex === -1) {
  console.log("NOT FOUND");
  process.exit(1);
}

const navContent = appCode.substring(startIndex + `      {/* Sticky Header */}\n`.length, endIndex);

const componentCode = `import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShoppingBag, FileText, Moon, Sun, Shield, LayoutGrid, Grid2X2, Search, X } from 'lucide-react';
import { getOptimizedImageUrl } from '../utils/image';
import { Product } from '../types';
import { useQuote } from '../context/QuoteContext';

interface TopNavigationProps {
  isNavCollapsed: boolean;
  setIsQuoteOpen: (isOpen: boolean) => void;
  isDarkMode: boolean;
  toggleDarkMode: () => void;
  mobileCols: 1 | 2;
  setMobileCols: (cols: 1 | 2) => void;
  isAdminLoggedIn: boolean;
  setShowAdminPanel: (show: boolean) => void;
  setShowAdminLogin: (show: boolean) => void;
  isSearchFocused: boolean;
  setIsSearchFocused: (focused: boolean) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  filteredProducts: Product[];
  setSelectedProduct: (product: Product | null) => void;
  selectedCategory: string;
  setSelectedCategory: (category: string) => void;
  selectedMarca: string;
  setSelectedMarca: (marca: string) => void;
  marcas: string[];
  sortBy: string;
  setSortBy: (sort: string) => void;
}

export function TopNavigation({
  isNavCollapsed,
  setIsQuoteOpen,
  isDarkMode,
  toggleDarkMode,
  mobileCols,
  setMobileCols,
  isAdminLoggedIn,
  setShowAdminPanel,
  setShowAdminLogin,
  isSearchFocused,
  setIsSearchFocused,
  searchQuery,
  setSearchQuery,
  filteredProducts,
  setSelectedProduct,
  selectedCategory,
  setSelectedCategory,
  selectedMarca,
  setSelectedMarca,
  marcas,
  sortBy,
  setSortBy
}: TopNavigationProps) {
  const { quoteTotalCount } = useQuote();
  
  return (
    ${navContent.trim()}
  );
}
`;

fs.writeFileSync('src/components/TopNavigation.tsx', componentCode);

const propsString = `<TopNavigation
        isNavCollapsed={isNavCollapsed}
        setIsQuoteOpen={setIsQuoteOpen}
        isDarkMode={isDarkMode}
        toggleDarkMode={toggleDarkMode}
        mobileCols={mobileCols}
        setMobileCols={setMobileCols}
        isAdminLoggedIn={isAdminLoggedIn}
        setShowAdminPanel={setShowAdminPanel}
        setShowAdminLogin={setShowAdminLogin}
        isSearchFocused={isSearchFocused}
        setIsSearchFocused={setIsSearchFocused}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        filteredProducts={filteredProducts}
        setSelectedProduct={setSelectedProduct}
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
        selectedMarca={selectedMarca}
        setSelectedMarca={setSelectedMarca}
        marcas={marcas}
        sortBy={sortBy}
        setSortBy={setSortBy}
      />`;

const newAppCode = appCode.substring(0, startIndex) + 
  `      {/* Sticky Header */}\n      ` + propsString + 
  appCode.substring(endIndex);

fs.writeFileSync('src/App.tsx', newAppCode);

let finalAppCode = fs.readFileSync('src/App.tsx', 'utf-8');
if (!finalAppCode.includes("import { TopNavigation }")) {
  const importStatement = `import { TopNavigation } from "./components/TopNavigation";\n`;
  const lastImportIndex = finalAppCode.lastIndexOf("import ");
  const endOfLastImport = finalAppCode.indexOf("\n", lastImportIndex) + 1;
  finalAppCode = finalAppCode.substring(0, endOfLastImport) + importStatement + finalAppCode.substring(endOfLastImport);
  fs.writeFileSync('src/App.tsx', finalAppCode);
}

console.log("EXTRACTED");
