const fs = require('fs');
let code = fs.readFileSync('src/App.tsx', 'utf-8');

const oldBanner = \`          {/* Hero Banner Section (Editorial Design) */}
          <div className="mb-6 sm:mb-8 relative overflow-hidden bg-[#0a0a0a] text-white sm:rounded-2xl shadow-xl">
            <div className="absolute inset-0 z-0">
               <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&q=80')] bg-cover bg-center opacity-30 mix-blend-luminosity"></div>
               <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/60 to-transparent"></div>
            </div>
            
            <div className="relative z-10 px-6 py-12 sm:px-16 sm:py-24 md:w-3/4 lg:w-2/3">
              <div className="flex items-center gap-4 mb-6">
                <div className="h-px w-8 bg-zinc-500"></div>
                <span className="text-[10px] sm:text-xs tracking-[0.2em] font-medium text-zinc-300 uppercase">
                  Colección 2026
                </span>
              </div>
              
              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-light mb-5 leading-[1.1] tracking-tight">
                Renueva tus espacios <br className="hidden sm:block" /> 
                <span className="font-serif italic text-zinc-400">con YAGAMI TECH</span>
              </h1>
              
              <p className="text-sm sm:text-base text-zinc-400 mb-10 max-w-md font-light leading-relaxed">
                Descubre nuestra nueva línea de edredones, sábanas y decoración. Sofisticación y confort para cada rincón de tu hogar.
              </p>
              
              <button
                onClick={() => window.scrollTo({ top: 300, behavior: "smooth" })}
                className="group flex w-max items-center gap-4 bg-white text-black px-8 py-4 text-xs font-semibold uppercase tracking-widest hover:bg-zinc-200 transition-colors"
              >
                Explorar Catálogo
                <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>\`;

const newBanner = \`          {/* Hero Banner Section (Editorial Design) */}
          {!searchQuery && selectedCategory === "Todos" && (
            <HeroBanner products={products} />
          )}\`;

code = code.replace(oldBanner, newBanner);
fs.writeFileSync('src/App.tsx', code);
