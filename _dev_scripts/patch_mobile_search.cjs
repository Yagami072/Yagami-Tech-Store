const fs = require('fs');

let code = fs.readFileSync('src/components/MobileSearchModal.tsx', 'utf-8');

code = code.replace(
  "import { ShoppingBag, Search, ChevronLeft, X } from 'lucide-react';",
  "import { ShoppingBag, Search, ChevronLeft, X, Sparkles } from 'lucide-react';"
);

const propsTarget = `interface MobileSearchModalProps {
  activeAppTab: 'home' | 'search' | 'quote' | 'profile';
  setActiveAppTab: (tab: 'home' | 'search' | 'quote' | 'profile') => void;
  mobileSearchQuery: string;
  setMobileSearchQuery: (query: string) => void;
  mobileFilteredProducts: Product[];
  setSelectedProduct: (product: Product | null) => void;
}`;

const propsReplacement = `interface MobileSearchModalProps {
  activeAppTab: 'home' | 'search' | 'quote' | 'profile';
  setActiveAppTab: (tab: 'home' | 'search' | 'quote' | 'profile') => void;
  mobileSearchQuery: string;
  setMobileSearchQuery: (query: string) => void;
  mobileFilteredProducts: Product[];
  setSelectedProduct: (product: Product | null) => void;
  selectedMarca?: string;
  onOpenSemanticSearch?: () => void;
}`;

code = code.replace(propsTarget, propsReplacement);

const argsTarget = `export function MobileSearchModal({
  activeAppTab,
  setActiveAppTab,
  mobileSearchQuery,
  setMobileSearchQuery,
  mobileFilteredProducts,
  setSelectedProduct
}: MobileSearchModalProps) {`;

const argsReplacement = `export function MobileSearchModal({
  activeAppTab,
  setActiveAppTab,
  mobileSearchQuery,
  setMobileSearchQuery,
  mobileFilteredProducts,
  setSelectedProduct,
  selectedMarca,
  onOpenSemanticSearch
}: MobileSearchModalProps) {`;

code = code.replace(argsTarget, argsReplacement);

const inputTarget = `                <input
                  id="mobile-search-modal-input"
                  type="text"
                  className="w-full bg-zinc-100 dark:bg-zinc-900 border-none py-3 pl-10 pr-10 text-sm font-medium tracking-widest uppercase focus:outline-none focus:ring-2 focus:ring-zinc-200 dark:focus:ring-zinc-800 transition-shadow text-zinc-900 dark:text-white placeholder-zinc-400 dark:placeholder-zinc-500 rounded-xl"
                  placeholder="BUSCAR PRODUCTO..."
                  value={mobileSearchQuery}
                  onChange={(e) => setMobileSearchQuery(e.target.value)}
                />`;

const inputReplacement = `                <input
                  id="mobile-search-modal-input"
                  type="text"
                  className={\`w-full bg-zinc-100 dark:bg-zinc-900 border-none py-3 pl-10 \${selectedMarca === "Vianney" && onOpenSemanticSearch ? "pr-20" : "pr-10"} text-sm font-medium tracking-widest uppercase focus:outline-none focus:ring-2 focus:ring-zinc-200 dark:focus:ring-zinc-800 transition-shadow text-zinc-900 dark:text-white placeholder-zinc-400 dark:placeholder-zinc-500 rounded-xl\`}
                  placeholder="BUSCAR PRODUCTO..."
                  value={mobileSearchQuery}
                  onChange={(e) => setMobileSearchQuery(e.target.value)}
                />`;

code = code.replace(inputTarget, inputReplacement);

const clearBtnTarget = `                {mobileSearchQuery && (
                  <button
                    onClick={() => setMobileSearchQuery("")}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-900 dark:hover:text-white"
                  >
                    <X className="w-4 h-4" strokeWidth={2} />
                  </button>
                )}`;

const clearBtnReplacement = `                {mobileSearchQuery && (
                  <button
                    onClick={() => setMobileSearchQuery("")}
                    className={\`absolute \${selectedMarca === "Vianney" && onOpenSemanticSearch ? "right-12" : "right-3"} top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-900 dark:hover:text-white\`}
                  >
                    <X className="w-4 h-4" strokeWidth={2} />
                  </button>
                )}
                {selectedMarca === "Vianney" && onOpenSemanticSearch && (
                  <button
                    onClick={onOpenSemanticSearch}
                    className="absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-gradient-to-r from-blue-500 to-indigo-600 text-white rounded-lg shadow-sm hover:shadow-md transition-all group"
                    title="Búsqueda Inteligente"
                  >
                    <Sparkles className="w-4 h-4 text-white group-hover:scale-110 transition-transform" />
                  </button>
                )}`;

code = code.replace(clearBtnTarget, clearBtnReplacement);

fs.writeFileSync('src/components/MobileSearchModal.tsx', code);
console.log("Patched MobileSearchModal.tsx");
