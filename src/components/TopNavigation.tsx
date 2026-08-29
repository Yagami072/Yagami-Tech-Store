import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, ShoppingBag, FileText, Moon, Sun, Shield, LayoutGrid, Grid2X2, Search, X, BookOpen } from 'lucide-react';
import { getOptimizedImageUrl } from '../utils/image';
import { Product } from '../types';
import { useQuote } from '../context/QuoteContext';

interface TopNavigationProps {
  debouncedSearchQuery?: string;
  isNavCollapsed: boolean;
  setIsQuoteOpen: (isOpen: boolean) => void;
  isDarkMode: boolean;
  toggleDarkMode: () => void;
  onOpenSemanticSearch?: () => void;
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
  categories: string[];
  sortBy: string;
  setSortBy: (sort: string) => void;
  currentView?: 'store' | 'catalogs';
  setCurrentView?: (view: 'store' | 'catalogs') => void;
}

export function TopNavigation({
  debouncedSearchQuery = "",
  isNavCollapsed,
  setIsQuoteOpen,
  isDarkMode,
  toggleDarkMode,
  onOpenSemanticSearch,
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
  categories,
  sortBy,
  setSortBy,
  currentView = 'store',
  setCurrentView
}: TopNavigationProps) {
  const { quoteTotalCount } = useQuote();
  
  return (
    <nav className="bg-white md:bg-white/90 dark:bg-[#0a0a0a] md:bg-[#0a0a0a]/90 md:backdrop-blur-xl border-b  border-zinc-200 dark:border-zinc-800 sticky top-0 z-50 transition-all duration-300">
        
        {/* Top Section - Collapsible */}
        <div 
          className={`grid transition-all duration-300 ease-in-out ${isNavCollapsed ? 'grid-rows-[0fr] opacity-0' : 'grid-rows-[1fr] opacity-100'}`}
        >
          <div className="overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-8 pt-4 pb-2 flex justify-between items-center gap-4">
            {/* Logo */}
            <div className="flex items-center gap-3">
              <div className="border border-zinc-200 dark:border-zinc-700 p-2 rounded-xl">
                <ShoppingBag className="w-5 h-5 sm:w-6 sm:h-6 text-zinc-900 dark:text-white" strokeWidth={1.5} />
              </div>
              <div className="flex flex-col">
                <span className="font-serif text-xl sm:text-2xl tracking-[0.2em] uppercase text-zinc-900 dark:text-white leading-none">
                  YAGAMI
                </span>
                <span className="text-[9px] tracking-[0.3em] text-zinc-500 dark:text-zinc-400 uppercase mt-1">
                  TECH
                </span>
              </div>
            </div>

            {/* Actions Container */}
            <div className="flex items-center gap-3">
              
              {/* Quote Button */}
              <button
                onClick={() => setIsQuoteOpen(true)}
                className="hidden md:block relative p-2.5 text-zinc-900 dark:text-white border border-zinc-200 dark:border-zinc-700 rounded-xl hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
                title="Ver Cotización"
              >
                <FileText className="w-4 h-4 sm:w-5 sm:h-5" strokeWidth={1.5} />
                {quoteTotalCount > 0 && (
                  <span className="absolute -top-2 -right-2 bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 text-[9px] font-bold px-1.5 py-0.5 rounded-full">
                    {quoteTotalCount}
                  </span>
                )}
              </button>
              
              {/* Theme Toggle (Mobile) */}
              <button 
                onClick={toggleDarkMode} 
                className="md:hidden p-2.5 border border-zinc-200 dark:border-zinc-700 rounded-xl text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 shrink-0 transition-colors"
                title="Cambiar tema"
              >
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={isDarkMode ? 'dark' : 'light'}
                    initial={{ y: -5, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: 5, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    {isDarkMode ? <Sun strokeWidth={1.5} className="w-4 h-4" /> : <Moon strokeWidth={1.5} className="w-4 h-4" />}
                  </motion.div>
                </AnimatePresence>
              </button>
              
              {/* View Toggles */}
              <div className="flex items-center gap-1 border border-zinc-200 dark:border-zinc-700 p-1.5 rounded-xl">
                <button 
                  onClick={() => setMobileCols(1)} 
                  className={`p-1 sm:p-1.5 transition-colors rounded-lg ${mobileCols === 1 ? 'bg-zinc-200 dark:bg-zinc-700 text-zinc-900 dark:text-white' : 'text-zinc-500 hover:text-zinc-900 dark:hover:text-white'}`}
                  title="Vista Ampliada"
                >
                  <LayoutGrid strokeWidth={1.5} className="w-4 h-4"/>
                </button>
                <button 
                  onClick={() => setMobileCols(2)} 
                  className={`p-1 sm:p-1.5 transition-colors rounded-lg ${mobileCols === 2 ? 'bg-zinc-200 dark:bg-zinc-700 text-zinc-900 dark:text-white' : 'text-zinc-500 hover:text-zinc-900 dark:hover:text-white'}`}
                  title="Vista Compacta"
                >
                  <Grid2X2 strokeWidth={1.5} className="w-4 h-4"/>
                </button>
              </div>

            </div>
            </div>
          </div>
        </div>

        {/* Bottom Section - Sticky Search & Filters */}
        <div className="relative pb-1">
          <div className="max-w-7xl mx-auto px-4 sm:px-8 pt-2 pb-2 flex flex-col gap-4">
            
            {/* Search and Admin/Theme */}
            <div className="hidden md:flex gap-3">
              <div className="relative flex-grow flex items-center gap-2" onFocus={() => setIsSearchFocused(true)} onBlur={(e) => {
                if (!e.currentTarget.contains(e.relatedTarget as Node)) {
                  setIsSearchFocused(false);
                }
              }}>
                {(onOpenSemanticSearch && (selectedMarca === "TODAS" || selectedMarca.toUpperCase() === "VIANNEY")) && (
                  <button
                    onClick={onOpenSemanticSearch}
                    className="flex-shrink-0 bg-indigo-50 dark:bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 p-3 sm:p-3.5 rounded-xl border border-indigo-100 dark:border-indigo-800/30 hover:bg-indigo-100 dark:hover:bg-indigo-500/20 transition-colors group relative overflow-hidden"
                    title="Búsqueda Inteligente"
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-indigo-400/0 via-indigo-400/20 to-indigo-400/0 -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]" />
                    <Sparkles className="w-4 h-4 sm:w-5 sm:h-5" strokeWidth={2} />
                  </button>
                )}
                <div className="relative flex-grow">
                <input
                  id="mobile-search-input"
                  type="text"
                  className="w-full bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 py-3 sm:py-3.5 pl-11 pr-8 text-xs sm:text-sm font-medium tracking-widest uppercase focus:outline-none focus:border-zinc-400 dark:focus:border-zinc-500 transition-colors text-zinc-900 dark:text-white placeholder-zinc-400 dark:placeholder-zinc-500 rounded-xl"
                  placeholder="BUSCAR PRODUCTO..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 sm:w-5 sm:h-5 text-zinc-400 dark:text-zinc-500" strokeWidth={1.5} />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery("")}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-900 dark:hover:text-white"
                  >
                    <X className="w-4 h-4" strokeWidth={1.5} />
                  </button>
                )}
                
                </div>
                {/* Autocomplete Dropdown */}
                {isSearchFocused && debouncedSearchQuery.length > 0 && (
                  <div className="absolute top-full left-0 right-0 mt-2 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 rounded-xl shadow-xl z-50 max-h-[60vh] overflow-y-auto">
                    {filteredProducts.length > 0 ? (
                      <div className="p-2">
                        <div className="text-xs font-semibold text-zinc-500 dark:text-zinc-400 mb-2 px-2 pt-2 uppercase tracking-wider">
                          Resultados ({filteredProducts.length})
                        </div>
                        {filteredProducts.slice(0, 6).map((product) => (
                          <button
                            key={product.id}
                            onMouseDown={() => {
                              setSelectedProduct(product);
                              
                              setIsSearchFocused(false);
                            }}
                            className="w-full flex items-center gap-4 p-2 hover:bg-zinc-100 dark:hover:bg-zinc-800/50 rounded-lg transition-colors text-left"
                          >
                            <div className="w-12 h-12 rounded bg-zinc-100 dark:bg-zinc-800 shrink-0 overflow-hidden">
                              {product.images && product.images.length > 0 ? (
                                <img
                                  src={getOptimizedImageUrl(product.images[0], 100)}
                                  alt={product.title}
                                  className="w-full h-full object-cover"
                                />
                              ) : (
                                <div className="w-full h-full flex items-center justify-center">
                                  <ShoppingBag className="w-5 h-5 text-zinc-300 dark:text-zinc-600" />
                                </div>
                              )}
                            </div>
                            <div className="min-w-0 flex-grow">
                              <div className="text-sm font-medium text-zinc-900 dark:text-white truncate">
                                {product.title}
                              </div>
                              <div className="text-xs text-zinc-500 dark:text-zinc-400 truncate flex items-center gap-1.5 mt-0.5">
                                <span className="font-semibold text-zinc-700 dark:text-zinc-300">${Number(product.price || 0).toFixed(2)}</span>
                                {product.sku && (
                                  <>
                                    <span className="w-1 h-1 rounded-full bg-zinc-300 dark:bg-zinc-600 inline-block"></span>
                                    <span>{product.sku}</span>
                                  </>
                                )}
                              </div>
                            </div>
                          </button>
                        ))}
                        {filteredProducts.length > 6 && (
                          <div className="p-2 pt-3 border-t border-zinc-100 dark:border-zinc-800 text-center">
                            <button
                              onMouseDown={() => setIsSearchFocused(false)}
                              className="text-sm font-medium text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300"
                            >
                              Ver todos los resultados &rarr;
                            </button>
                          </div>
                        )}
                      </div>
                    ) : (
                      <div className="p-6 text-center text-zinc-500 dark:text-zinc-400">
                        <ShoppingBag className="w-8 h-8 mx-auto mb-2 opacity-20" />
                        <p className="text-sm">No se encontraron productos para "{searchQuery}"</p>
                      </div>
                    )}
                  </div>
                )}
              </div>
              
              {/* Admin Button */}
              <button 
                onClick={() => setCurrentView && setCurrentView('catalogs')} 
                className={`p-3 sm:p-3.5 border rounded-xl transition-colors shrink-0 ${currentView === 'catalogs' ? 'text-indigo-500 bg-indigo-50/50 dark:bg-indigo-900/20 border-indigo-200 dark:border-indigo-800' : 'border-zinc-200 dark:border-zinc-700 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800'}`}
                title="Catálogos Digitales"
              >
                <BookOpen strokeWidth={1.5} className="w-4 h-4 sm:w-5 sm:h-5"/>
              </button>
              
              <button 
                onClick={() => isAdminLoggedIn ? setShowAdminPanel(true) : setShowAdminLogin(true)} 
                className={`p-3 sm:p-3.5 border border-zinc-200 dark:border-zinc-700 rounded-xl transition-colors shrink-0 ${isAdminLoggedIn ? 'text-indigo-500 bg-indigo-50/50 dark:bg-indigo-900/20 dark:border-indigo-800' : 'text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800'}`}
                title="Panel de Administración"
              >
                <Shield strokeWidth={1.5} className="w-4 h-4 sm:w-5 sm:h-5"/>
              </button>

              {/* Dark Mode Toggle */}
              <button 
                onClick={toggleDarkMode} 
                className="p-3 sm:p-3.5 border border-zinc-200 dark:border-zinc-700 rounded-xl text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 shrink-0 transition-colors"
                title="Cambiar tema"
              >
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={isDarkMode ? 'dark' : 'light'}
                    initial={{ y: -5, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: 5, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    {isDarkMode ? <Sun strokeWidth={1.5} className="w-4 h-4 sm:w-5 sm:h-5" /> : <Moon strokeWidth={1.5} className="w-4 h-4 sm:w-5 sm:h-5" />}
                  </motion.div>
                </AnimatePresence>
              </button>
            </div>

            {/* Filter Bar (Editorial Style) - Only visible in store view */}
            {currentView === 'store' && (
              <div className="flex items-center justify-between overflow-x-auto no-scrollbar gap-6 pb-2 border-b border-zinc-200 dark:border-zinc-800">
                <div className="flex items-center gap-6 sm:gap-8 shrink-0">
                  {/* TODOS Tab */}
                <button
                  onClick={() => {
                    setSelectedCategory("TODOS");
                    setSelectedMarca("TODAS");
                  }}
                  className={`text-[10px] sm:text-[11px] uppercase tracking-widest whitespace-nowrap transition-all ${
                    selectedCategory === "TODOS" && selectedMarca === "TODAS"
                      ? 'text-zinc-900 dark:text-white font-bold border-b-2 border-zinc-900 dark:border-white pb-2 -mb-[9px]' 
                      : 'text-zinc-500 hover:text-zinc-900 dark:hover:text-white pb-2 border-b-2 border-transparent -mb-[9px]'
                  }`}
                >
                  TODOS
                </button>

                {/* Marcas (excluding TODAS) */}
                {marcas.filter(m => m !== "TODAS").map((marca) => {
                  const isActive = selectedMarca === marca;
                  return (
                    <button
                      key={marca}
                      onClick={() => setSelectedMarca(marca)}
                      className={`text-[10px] sm:text-[11px] uppercase tracking-widest whitespace-nowrap transition-all ${
                        isActive 
                          ? 'text-zinc-900 dark:text-white font-bold border-b-2 border-zinc-900 dark:border-white pb-2 -mb-[9px]' 
                          : 'text-zinc-500 hover:text-zinc-900 dark:hover:text-white pb-2 border-b-2 border-transparent -mb-[9px]'
                      }`}
                    >
                      {marca}
                    </button>
                  );
                })}

                {/* Visual Separator if there are both brands and categories */}
                {marcas.length > 1 && categories.length > 1 && (
                  <div className="w-px h-3.5 bg-zinc-200 dark:bg-zinc-800 shrink-0 mx-1" />
                )}

                {/* Categories (excluding TODOS) */}
                {categories.filter(c => c !== "TODOS").map((cat) => {
                  const isActive = selectedCategory === cat;
                  return (
                    <button
                      key={cat}
                      onClick={() => setSelectedCategory(cat)}
                      className={`text-[10px] sm:text-[11px] uppercase tracking-widest whitespace-nowrap transition-all ${
                        isActive 
                          ? 'text-zinc-900 dark:text-white font-bold border-b-2 border-zinc-900 dark:border-white pb-2 -mb-[9px]' 
                          : 'text-zinc-500 hover:text-zinc-900 dark:hover:text-white pb-2 border-b-2 border-transparent -mb-[9px]'
                      }`}
                    >
                      {cat}
                    </button>
                  );
                })}
              </div>
              
              <div className="flex items-center gap-6 shrink-0 ml-auto">
                {/* Sort Dropdown */}
                <div className="flex items-center gap-2">
                  <span className="text-[9px] uppercase tracking-widest text-zinc-400 hidden sm:block">Ordenar:</span>
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="bg-transparent text-[10px] sm:text-[11px] uppercase tracking-widest text-zinc-900 dark:text-white font-semibold outline-none cursor-pointer"
                  >
                    <option value="default">Más recientes</option>
                    <option value="price-asc">Menor precio</option>
                    <option value="price-desc">Mayor precio</option>
                    <option value="name-asc">A-Z</option>
                    <option value="name-desc">Z-A</option>
                  </select>
                </div>
              </div>
            </div>
            )}
          </div>
        </div>
      </nav>
  );
}
