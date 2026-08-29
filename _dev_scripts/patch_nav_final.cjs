const fs = require('fs');
let content = fs.readFileSync('src/App.tsx', 'utf-8');

const startStr = '      {/* Sticky Header */}';
const endStr = '      {/* Main Content */}';

const startIndex = content.indexOf(startStr);
const endIndex = content.indexOf(endStr);

if (startIndex === -1 || endIndex === -1) {
  console.log("NOT FOUND", startIndex, endIndex);
  process.exit(1);
}

const newNav = `      {/* Sticky Header */}
      <nav className="bg-white/90 dark:bg-gray-900/90 backdrop-blur-xl border-b border-gray-200 dark:border-gray-800 sticky top-0 z-50 transition-all duration-300">
        
        {/* Top Section - Collapsible */}
        <motion.div 
          initial={false}
          animate={{ 
            height: isNavCollapsed ? 0 : 'auto', 
            opacity: isNavCollapsed ? 0 : 1 
          }}
          transition={{ duration: 0.3, ease: "easeInOut" }}
          className="overflow-hidden"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-8 pt-4 pb-2 flex justify-between items-center gap-4">
            {/* Logo */}
            <div className="flex items-center gap-3">
              <div className="border border-gray-200 dark:border-gray-700 p-2 rounded-xl">
                <ShoppingBag className="w-5 h-5 sm:w-6 sm:h-6 text-gray-900 dark:text-white" strokeWidth={1.5} />
              </div>
              <div className="flex flex-col">
                <span className="font-serif text-xl sm:text-2xl tracking-[0.2em] uppercase text-gray-900 dark:text-white leading-none">
                  YAGAMI
                </span>
                <span className="text-[9px] tracking-[0.3em] text-gray-500 dark:text-gray-400 uppercase mt-1">
                  TECH
                </span>
              </div>
            </div>

            {/* Actions Container */}
            <div className="flex items-center gap-3">
              
              {/* Quote Button */}
              <button
                onClick={() => setIsQuoteOpen(true)}
                className="relative p-2.5 text-gray-900 dark:text-white border border-gray-200 dark:border-gray-700 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                title="Ver Cotización"
              >
                <FileText className="w-4 h-4 sm:w-5 sm:h-5" strokeWidth={1.5} />
                {quoteTotalCount > 0 && (
                  <span className="absolute -top-2 -right-2 bg-gray-900 dark:bg-white text-white dark:text-gray-900 text-[9px] font-bold px-1.5 py-0.5 rounded-full">
                    {quoteTotalCount}
                  </span>
                )}
              </button>
              
              {/* View Toggles */}
              <div className="flex items-center gap-1 border border-gray-200 dark:border-gray-700 p-1.5 rounded-xl">
                <button 
                  onClick={() => setMobileCols(1)} 
                  className={\`p-1 sm:p-1.5 transition-colors rounded-lg \${mobileCols === 1 ? 'bg-gray-200 dark:bg-gray-700 text-gray-900 dark:text-white' : 'text-gray-500 hover:text-gray-900 dark:hover:text-white'}\`}
                  title="Vista 1 columna"
                >
                  <LayoutGrid strokeWidth={1.5} className="w-4 h-4"/>
                </button>
                <button 
                  onClick={() => setMobileCols(2)} 
                  className={\`p-1 sm:p-1.5 transition-colors rounded-lg \${mobileCols === 2 ? 'bg-gray-200 dark:bg-gray-700 text-gray-900 dark:text-white' : 'text-gray-500 hover:text-gray-900 dark:hover:text-white'}\`}
                  title="Vista 2 columnas"
                >
                  <Grid2X2 strokeWidth={1.5} className="w-4 h-4"/>
                </button>
              </div>

            </div>
          </div>
        </motion.div>

        {/* Bottom Section - Sticky Search & Filters */}
        <div className="relative pb-1">
          <div className="max-w-7xl mx-auto px-4 sm:px-8 pt-2 pb-2 flex flex-col gap-4">
            
            {/* Search and Admin/Theme */}
            <div className="flex gap-3">
              <div className="relative flex-grow">
                <input
                  type="text"
                  className="w-full bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 py-3 sm:py-3.5 pl-11 pr-8 text-xs sm:text-sm font-medium tracking-widest uppercase focus:outline-none focus:border-gray-400 dark:focus:border-gray-500 transition-colors text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 rounded-xl"
                  placeholder="BUSCAR PRODUCTO..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 sm:w-5 sm:h-5 text-gray-400 dark:text-gray-500" strokeWidth={1.5} />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery("")}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-900 dark:hover:text-white"
                  >
                    <X className="w-4 h-4" strokeWidth={1.5} />
                  </button>
                )}
              </div>
              
              {/* Admin Button */}
              <button 
                onClick={() => isAdminLoggedIn ? setShowAdminPanel(true) : setShowAdminLogin(true)} 
                className={\`p-3 sm:p-3.5 border border-gray-200 dark:border-gray-700 rounded-xl transition-colors shrink-0 \${isAdminLoggedIn ? 'text-indigo-500 bg-indigo-50/50 dark:bg-indigo-900/20 dark:border-indigo-800' : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800'}\`}
                title="Panel de Administración"
              >
                <Shield strokeWidth={1.5} className="w-4 h-4 sm:w-5 sm:h-5"/>
              </button>

              {/* Dark Mode Toggle */}
              <button 
                onClick={toggleDarkMode} 
                className="p-3 sm:p-3.5 border border-gray-200 dark:border-gray-700 rounded-xl text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 shrink-0 transition-colors"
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

            {/* Filter Bar (Editorial Style) */}
            <div className="flex items-center justify-between overflow-x-auto no-scrollbar gap-6 pb-2 border-b border-gray-200 dark:border-gray-800">
              <div className="flex items-center gap-6 sm:gap-8 shrink-0">
                {categories.map((cat) => {
                  const isActive = selectedCategory === cat;
                  return (
                    <button
                      key={cat}
                      onClick={() => setSelectedCategory(cat)}
                      className={\`text-[10px] sm:text-[11px] uppercase tracking-widest whitespace-nowrap transition-all \${
                        isActive 
                          ? 'text-gray-900 dark:text-white font-bold border-b-2 border-gray-900 dark:border-white pb-2 -mb-[9px]' 
                          : 'text-gray-500 hover:text-gray-900 dark:hover:text-white pb-2 border-b-2 border-transparent -mb-[9px]'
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
                  <div className="flex items-center gap-4 border-l border-gray-200 dark:border-gray-700 pl-6">
                    {marcas.map((marca) => {
                      const isActive = selectedMarca === marca;
                      return (
                        <button
                          key={marca}
                          onClick={() => setSelectedMarca(marca)}
                          className={\`text-[10px] sm:text-[11px] uppercase tracking-widest whitespace-nowrap transition-colors \${
                            isActive ? 'text-gray-900 dark:text-white font-bold' : 'text-gray-500 hover:text-gray-900 dark:hover:text-white'
                          }\`}
                        >
                          {marca}
                        </button>
                      );
                    })}
                  </div>
                )}

                {/* Sort Dropdown */}
                <div className="flex items-center gap-2 border-l border-gray-200 dark:border-gray-700 pl-6">
                  <span className="text-[9px] uppercase tracking-widest text-gray-400 hidden sm:block">Ordenar:</span>
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="bg-transparent text-[10px] sm:text-[11px] uppercase tracking-widest text-gray-900 dark:text-white font-semibold outline-none cursor-pointer"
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
      </nav>
`;

content = content.substring(0, startIndex) + newNav + content.substring(endIndex);
fs.writeFileSync('src/App.tsx', content);
console.log("NAV PATCHED");
