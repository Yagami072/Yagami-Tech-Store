const fs = require('fs');
let content = fs.readFileSync('src/App.tsx', 'utf-8');

const startStr = '      <nav className="bg-white dark:bg-[#0a0a0a]';
const endStr = '      </nav>\n\n      {/* Main Content */}';

const startIndex = content.indexOf(startStr);
const endIndex = content.indexOf(endStr);

if (startIndex === -1 || endIndex === -1) {
  console.log("NOT FOUND", startIndex, endIndex);
  process.exit(1);
}

const newNav = `      <nav className="bg-white dark:bg-[#0a0a0a] border-b border-zinc-200 dark:border-zinc-800 sticky top-0 z-30 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="flex flex-col sm:flex-row justify-between items-center py-4 sm:py-5 gap-4 sm:gap-0">
            {/* Logo */}
            <div className="flex items-center justify-between w-full sm:w-auto">
              <div className="flex items-center gap-3">
                <ShoppingBag className="w-6 h-6 text-black dark:text-white" strokeWidth={1} />
                <div className="flex flex-col">
                  <span className="font-serif text-2xl tracking-[0.2em] uppercase text-black dark:text-white leading-none">
                    Vianney
                  </span>
                  <span className="text-[9px] tracking-[0.3em] text-zinc-500 uppercase mt-1">
                    Catálogo
                  </span>
                </div>
              </div>
              
              {/* Mobile Actions: Quote & View Switcher */}
              <div className="flex items-center gap-3 sm:hidden">
                <div className="flex items-center gap-1 border border-zinc-200 dark:border-zinc-800 p-1 rounded-sm">
                  <button 
                    onClick={() => setMobileCols(1)} 
                    className={\`p-1 transition-opacity \${mobileCols === 1 ? 'opacity-100 bg-zinc-100 dark:bg-zinc-800' : 'opacity-40 hover:opacity-80'}\`}
                    title="Vista 1 columna"
                  >
                    <LayoutGrid strokeWidth={1} className="w-4 h-4 text-black dark:text-white"/>
                  </button>
                  <button 
                    onClick={() => setMobileCols(2)} 
                    className={\`p-1 transition-opacity \${mobileCols === 2 ? 'opacity-100 bg-zinc-100 dark:bg-zinc-800' : 'opacity-40 hover:opacity-80'}\`}
                    title="Vista 2 columnas"
                  >
                    <Grid2X2 strokeWidth={1} className="w-4 h-4 text-black dark:text-white"/>
                  </button>
                </div>
                
                <button
                  onClick={() => setIsQuoteOpen(true)}
                  className="relative p-2 text-black dark:text-white border border-zinc-200 dark:border-zinc-800 rounded-sm"
                >
                  <FileText className="w-4 h-4" strokeWidth={1.5} />
                  {quoteTotalCount > 0 && (
                    <span className="absolute -top-2 -right-2 bg-black dark:bg-white text-white dark:text-black text-[9px] font-bold px-1.5 py-0.5 rounded-full">
                      {quoteTotalCount}
                    </span>
                  )}
                </button>
              </div>
            </div>

            {/* Search Input, Admin, Dark Mode & Desktop Quote */}
            <div className="flex items-center gap-4 w-full sm:w-auto flex-1 sm:max-w-xl sm:ml-8">
              <div className="relative flex-grow">
                <input
                  type="text"
                  className="w-full bg-transparent border-b border-zinc-300 dark:border-zinc-700 py-2 pl-8 pr-8 text-xs font-medium tracking-widest uppercase focus:outline-none focus:border-black dark:focus:border-white transition-colors text-black dark:text-white placeholder-zinc-400"
                  placeholder="BUSCAR PRODUCTO..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
                <Search className="absolute left-0 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" strokeWidth={1.5} />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery("")}
                    className="absolute right-0 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-black dark:hover:text-white"
                  >
                    <X className="w-4 h-4" strokeWidth={1.5} />
                  </button>
                )}
              </div>

              {/* Admin Button */}
              <button 
                onClick={() => isAdminLoggedIn ? setShowAdminPanel(true) : setShowAdminLogin(true)} 
                className={\`p-2 border border-zinc-200 dark:border-zinc-800 rounded-sm hover:opacity-60 transition-opacity shrink-0 \${isAdminLoggedIn ? 'text-indigo-500' : 'text-black dark:text-white'}\`}
                title="Panel de Administración"
              >
                <Shield strokeWidth={1.5} className="w-4 h-4 sm:w-5 sm:h-5"/>
              </button>

              {/* Dark Mode Toggle */}
              <button 
                onClick={toggleDarkMode} 
                className="p-2 border border-zinc-200 dark:border-zinc-800 rounded-sm hover:opacity-60 transition-opacity text-black dark:text-white shrink-0"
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
              
              {/* Desktop Actions */}
              <div className="hidden sm:flex items-center gap-4 shrink-0">
                <div className="w-px h-4 bg-zinc-300 dark:bg-zinc-700"></div>
                <div className="flex items-center gap-3">
                  <button 
                    onClick={() => setMobileCols(1)} 
                    className={\`transition-opacity \${mobileCols === 1 ? 'opacity-100' : 'opacity-30 hover:opacity-70'}\`}
                    title="Vista 1 columna"
                  >
                    <LayoutGrid strokeWidth={1} className="w-5 h-5 text-black dark:text-white"/>
                  </button>
                  <button 
                    onClick={() => setMobileCols(2)} 
                    className={\`transition-opacity \${mobileCols === 2 ? 'opacity-100' : 'opacity-30 hover:opacity-70'}\`}
                    title="Vista 2 columnas"
                  >
                    <Grid2X2 strokeWidth={1} className="w-5 h-5 text-black dark:text-white"/>
                  </button>
                </div>
                
                <button
                  id="desktop-quote-btn"
                  onClick={() => setIsQuoteOpen(true)}
                  className="flex items-center gap-2 border border-black dark:border-white px-5 py-2 hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-colors"
                >
                  <FileText className="w-4 h-4" strokeWidth={1.5} />
                  <span className="text-[10px] uppercase tracking-widest font-bold hidden md:block">Cotización</span>
                  {quoteTotalCount > 0 && (
                    <span className="text-[10px] font-bold tracking-widest">({quoteTotalCount})</span>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Filter Bar (Editorial Style) */}
        <div className="border-t border-zinc-200 dark:border-zinc-800 bg-white/50 dark:bg-[#0a0a0a]/50 backdrop-blur-md">
          <div className="max-w-7xl mx-auto px-4 sm:px-8 py-3 flex items-center justify-between overflow-x-auto no-scrollbar gap-6">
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
        </div>`;

content = content.substring(0, startIndex) + newNav + content.substring(endIndex);
fs.writeFileSync('src/App.tsx', content);
console.log("NAV PATCHED SUCCESSFULLY");
