const fs = require('fs');
let content = fs.readFileSync('src/App.tsx', 'utf-8');

// 1. Add isNavCollapsed state
if (!content.includes('const [isNavCollapsed, setIsNavCollapsed] = useState(false);')) {
  content = content.replace(
    'const [showScrollTop, setShowScrollTop] = useState(false);',
    'const [showScrollTop, setShowScrollTop] = useState(false);\n  const [isNavCollapsed, setIsNavCollapsed] = useState(false);'
  );
}

// 2. Update useMotionValueEvent to toggle isNavCollapsed
const scrollUpdateOld = `    if (diff > 15) {
      if (latest > lastScrollYRef.current && latest > 100) {
        scrollDirectionRef.current = 'down';
        if (!autoHideTimeoutRef.current) { 
           controls.start({ y: 100, opacity: 0 });
        }
      } else if (latest < lastScrollYRef.current) {
        scrollDirectionRef.current = 'up';
        controls.start({ y: 0, opacity: 1 });
      }
      lastScrollYRef.current = latest;
    }`;

const scrollUpdateNew = `    if (diff > 15) {
      if (latest > lastScrollYRef.current && latest > 100) {
        scrollDirectionRef.current = 'down';
        setIsNavCollapsed(true);
        if (!autoHideTimeoutRef.current) { 
           controls.start({ y: 100, opacity: 0 });
        }
      } else if (latest < lastScrollYRef.current) {
        scrollDirectionRef.current = 'up';
        setIsNavCollapsed(false);
        controls.start({ y: 0, opacity: 1 });
      }
      lastScrollYRef.current = latest;
    }`;
content = content.replace(scrollUpdateOld, scrollUpdateNew);

// 3. Replace Nav
const startStr = '      <nav className="bg-white dark:bg-[#0a0a0a]';
const endStr = '      </nav>\n\n      {/* Main Content */}';

const startIndex = content.indexOf(startStr);
const endIndex = content.indexOf(endStr);

const newNav = `      <nav className="bg-white dark:bg-[#0a0a0a] border-b border-zinc-200 dark:border-zinc-800 sticky top-0 z-30 transition-colors duration-300">
        {/* Top Section - Collapsible */}
        <motion.div 
          initial={false}
          animate={{ height: isNavCollapsed ? 0 : 'auto', opacity: isNavCollapsed ? 0 : 1 }}
          className="overflow-hidden"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-8 py-3 sm:py-4 flex justify-between items-center gap-4">
            {/* Logo */}
            <div className="flex items-center gap-3">
              <ShoppingBag className="w-6 h-6 text-black dark:text-white" strokeWidth={1} />
              <div className="flex flex-col">
                <span className="font-serif text-2xl tracking-[0.2em] uppercase text-black dark:text-white leading-none">
                  YAGAMI
                </span>
                <span className="text-[9px] tracking-[0.3em] text-zinc-500 uppercase mt-1">
                  TECH
                </span>
              </div>
            </div>

            {/* Actions Container */}
            <div className="flex items-center gap-3">
              {/* Quote Button */}
              <button
                onClick={() => setIsQuoteOpen(true)}
                className="relative p-2 text-black dark:text-white border border-zinc-200 dark:border-zinc-800 rounded-sm hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
                title="Ver Cotización"
              >
                <FileText className="w-4 h-4 sm:w-5 sm:h-5" strokeWidth={1.5} />
                {quoteTotalCount > 0 && (
                  <span className="absolute -top-2 -right-2 bg-black dark:bg-white text-white dark:text-black text-[9px] font-bold px-1.5 py-0.5 rounded-full">
                    {quoteTotalCount}
                  </span>
                )}
              </button>

              {/* View Toggles */}
              <div className="flex items-center gap-1 border border-zinc-200 dark:border-zinc-800 p-1 rounded-sm">
                <button 
                  onClick={() => setMobileCols(1)} 
                  className={\`p-1 transition-colors rounded-sm \${mobileCols === 1 ? 'bg-zinc-200 dark:bg-zinc-700 text-black dark:text-white' : 'text-zinc-500 hover:text-black dark:hover:text-white'}\`}
                  title="Vista 1 columna"
                >
                  <LayoutGrid strokeWidth={1.5} className="w-4 h-4 sm:w-5 sm:h-5"/>
                </button>
                <button 
                  onClick={() => setMobileCols(2)} 
                  className={\`p-1 transition-colors rounded-sm \${mobileCols === 2 ? 'bg-zinc-200 dark:bg-zinc-700 text-black dark:text-white' : 'text-zinc-500 hover:text-black dark:hover:text-white'}\`}
                  title="Vista 2 columnas"
                >
                  <Grid2X2 strokeWidth={1.5} className="w-4 h-4 sm:w-5 sm:h-5"/>
                </button>
              </div>

              <div className="w-px h-5 bg-zinc-300 dark:bg-zinc-700 hidden sm:block mx-1"></div>

              {/* Admin Button */}
              <button 
                onClick={() => isAdminLoggedIn ? setShowAdminPanel(true) : setShowAdminLogin(true)} 
                className={\`hidden sm:flex p-2 border border-zinc-200 dark:border-zinc-800 rounded-sm transition-colors \${isAdminLoggedIn ? 'text-indigo-500 border-indigo-200 dark:border-indigo-800' : 'text-black dark:text-white hover:bg-zinc-100 dark:hover:bg-zinc-800'}\`}
                title="Panel de Administración"
              >
                <Shield strokeWidth={1.5} className="w-4 h-4 sm:w-5 sm:h-5"/>
              </button>

              {/* Dark Mode Toggle */}
              <button 
                onClick={toggleDarkMode} 
                className="hidden sm:flex p-2 border border-zinc-200 dark:border-zinc-800 rounded-sm hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors text-black dark:text-white"
                title="Cambiar tema"
              >
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={isDarkMode ? 'dark' : 'light'}
                    initial={{ y: -10, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: 10, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    {isDarkMode ? <Sun strokeWidth={1.5} className="w-4 h-4 sm:w-5 sm:h-5" /> : <Moon strokeWidth={1.5} className="w-4 h-4 sm:w-5 sm:h-5" />}
                  </motion.div>
                </AnimatePresence>
              </button>
            </div>
          </div>
        </motion.div>

        {/* Bottom Section - Sticky Search & Filters */}
        <div className="bg-white dark:bg-[#0a0a0a] border-t border-zinc-200 dark:border-zinc-800 shadow-sm z-40 relative pb-1">
          <div className="max-w-7xl mx-auto px-4 sm:px-8 pt-3 pb-2 flex flex-col gap-3">
            
            {/* Search and Mobile Admin/Theme */}
            <div className="flex gap-2">
              <div className="relative flex-grow">
                <input
                  type="text"
                  className="w-full bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 py-2.5 pl-10 pr-8 text-xs sm:text-sm font-medium tracking-widest uppercase focus:outline-none focus:border-black dark:focus:border-white transition-colors text-black dark:text-white placeholder-zinc-400 rounded-sm"
                  placeholder="BUSCAR PRODUCTO..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" strokeWidth={1.5} />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery("")}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-black dark:hover:text-white"
                  >
                    <X className="w-4 h-4" strokeWidth={1.5} />
                  </button>
                )}
              </div>
              
              {/* Mobile Admin Button */}
              <button 
                onClick={() => isAdminLoggedIn ? setShowAdminPanel(true) : setShowAdminLogin(true)} 
                className={\`sm:hidden p-2.5 border border-zinc-200 dark:border-zinc-800 rounded-sm transition-colors shrink-0 \${isAdminLoggedIn ? 'text-indigo-500 bg-indigo-50/50 dark:bg-indigo-900/20 dark:border-indigo-800' : 'text-black dark:text-white bg-zinc-50 dark:bg-zinc-900'}\`}
                title="Panel de Administración"
              >
                <Shield strokeWidth={1.5} className="w-4 h-4"/>
              </button>

              {/* Mobile Dark Mode Toggle */}
              <button 
                onClick={toggleDarkMode} 
                className="sm:hidden p-2.5 border border-zinc-200 dark:border-zinc-800 rounded-sm text-black dark:text-white bg-zinc-50 dark:bg-zinc-900 shrink-0"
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
            </div>

            {/* Filter Bar (Editorial Style) */}
            <div className="flex items-center justify-between overflow-x-auto no-scrollbar gap-6 pb-1">
              <div className="flex items-center gap-6 sm:gap-8 shrink-0">
                {categories.map((cat) => {
                  const isActive = selectedCategory === cat;
                  return (
                    <button
                      key={cat}
                      onClick={() => setSelectedCategory(cat)}
                      className={\`text-[10px] sm:text-xs uppercase tracking-widest whitespace-nowrap transition-all \${
                        isActive 
                          ? 'text-black dark:text-white font-bold border-b-2 border-black dark:border-white pb-1 -mb-[5px]' 
                          : 'text-zinc-500 hover:text-black dark:hover:text-white pb-1 border-b-2 border-transparent -mb-[5px]'
                      }\`}
                    >
                      {cat}
                    </button>
                  );
                })}
              </div>
              
              <div className="flex items-center gap-6 shrink-0 ml-auto">
                {/* Marcas */}
                {marcas.length > 1 && (
                  <div className="flex items-center gap-4 border-l border-zinc-300 dark:border-zinc-700 pl-6">
                    {marcas.map((marca) => {
                      const isActive = selectedMarca === marca;
                      return (
                        <button
                          key={marca}
                          onClick={() => setSelectedMarca(marca)}
                          className={\`text-[10px] uppercase tracking-widest whitespace-nowrap transition-colors \${
                            isActive ? 'text-black dark:text-white font-bold' : 'text-zinc-500 hover:text-black dark:hover:text-white'
                          }\`}
                        >
                          {marca}
                        </button>
                      );
                    })}
                  </div>
                )}

                {/* Sort Dropdown */}
                <div className="flex items-center gap-2 border-l border-zinc-300 dark:border-zinc-700 pl-6">
                  <span className="text-[9px] uppercase tracking-widest text-zinc-400 hidden sm:block">Ordenar:</span>
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="bg-transparent text-[10px] uppercase tracking-widest text-black dark:text-white font-semibold outline-none cursor-pointer"
                  >
                    <option value="default">Relevancia</option>
                    <option value="price-asc">Menor precio</option>
                    <option value="price-desc">Mayor precio</option>
                    <option value="name-asc">A-Z</option>
                    <option value="name-desc">Z-A</option>
                  </select>
                </div>
              </div>
            </div>

          </div>
        </div>
      </nav>`;

content = content.substring(0, startIndex) + newNav + content.substring(endIndex);
fs.writeFileSync('src/App.tsx', content);
console.log("LAYOUT PATCHED");
