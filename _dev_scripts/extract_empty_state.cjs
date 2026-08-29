const fs = require('fs');

let appCode = fs.readFileSync('src/App.tsx', 'utf-8');

const emptyStartMarker = `          ) : filteredProducts.length === 0 ? (`;
const emptyEndMarker = `          ) : selectedCategory !== "TODOS" && selectedMarca === "TODAS" && !searchQuery ? (`;

const startIndex = appCode.indexOf(emptyStartMarker);
const endIndex = appCode.indexOf(emptyEndMarker);

if (startIndex === -1 || endIndex === -1) {
  console.log("NOT FOUND");
  process.exit(1);
}

const emptyContent = appCode.substring(startIndex + emptyStartMarker.length, endIndex);

const componentCode = `import { ShoppingBag } from 'lucide-react';

interface EmptyStateProps {
  searchQuery: string;
  selectedCategory: string;
  selectedMarca: string;
  onClearFilters: () => void;
}

export function EmptyState({ searchQuery, selectedCategory, selectedMarca, onClearFilters }: EmptyStateProps) {
  return (
    ${emptyContent.trim()}
  );
}
`;

fs.writeFileSync('src/components/EmptyState.tsx', componentCode);

const newAppCode = appCode.substring(0, startIndex) + 
  `          ) : filteredProducts.length === 0 ? (
            <EmptyState 
              searchQuery={searchQuery}
              selectedCategory={selectedCategory}
              selectedMarca={selectedMarca}
              onClearFilters={() => {
                setSearchQuery("");
                setSelectedCategory("TODOS");
                setSelectedMarca("TODAS");
              }}
            />\n` + 
  appCode.substring(endIndex);

fs.writeFileSync('src/App.tsx', newAppCode);

let finalAppCode = fs.readFileSync('src/App.tsx', 'utf-8');
if (!finalAppCode.includes("import { EmptyState }")) {
  const importStatement = `import { EmptyState } from "./components/EmptyState";\n`;
  const lastImportIndex = finalAppCode.lastIndexOf("import ");
  const endOfLastImport = finalAppCode.indexOf("\n", lastImportIndex) + 1;
  finalAppCode = finalAppCode.substring(0, endOfLastImport) + importStatement + finalAppCode.substring(endOfLastImport);
  fs.writeFileSync('src/App.tsx', finalAppCode);
}

console.log("EXTRACTED");
