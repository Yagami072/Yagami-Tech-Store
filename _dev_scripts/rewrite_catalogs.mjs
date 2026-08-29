import fs from 'fs';

const code = `import React, { useState, useEffect } from 'react';
import { BookOpen, ExternalLink, AlertCircle, ChevronRight, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const BRANDS_CATALOGS: Record<string, any[]> = {
  "Vianney": [
    {
      id: 'vianney-hogar',
      title: 'Catálogo Vianney',
      description: 'Ropa de cama y decoración para el hogar.',
      embedUrl: 'https://e.issuu.com/embed.html?d=vianney_26_27&u=vianney56',
      color: 'bg-rose-50 dark:bg-rose-900/20 text-rose-700 dark:text-rose-400 border-rose-200 dark:border-rose-800'
    },
    {
      id: 'vianney-invierno',
      title: 'Catálogo Invierno',
      description: 'Cobertores, frazadas y especiales de temporada.',
      embedUrl: 'https://e.issuu.com/embed.html?d=vianney_invierno_26-27&u=vianney56',
      color: 'bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-400 border-blue-200 dark:border-blue-800'
    },
    {
      id: 'vianney-chavos',
      title: 'Catálogo Chavos',
      description: 'Estilos únicos para jóvenes y adolescentes.',
      embedUrl: 'https://e.issuu.com/embed.html?d=vianney_chavos_26&u=vianney56',
      color: 'bg-violet-50 dark:bg-violet-900/20 text-violet-700 dark:text-violet-400 border-violet-200 dark:border-violet-800'
    },
    {
      id: 'vianney-bebe',
      title: 'Catálogo Bebé',
      description: 'Ternura y confort para los más pequeños.',
      embedUrl: 'https://e.issuu.com/embed.html?d=beb_vianney_26-27_&u=vianney56',
      color: 'bg-teal-50 dark:bg-teal-900/20 text-teal-700 dark:text-teal-400 border-teal-200 dark:border-teal-800'
    }
  ],
  "Concord": [
    {
      id: 'concord-home',
      title: 'Catálogo Colchas Concord',
      description: 'Explora la última colección de blancos, edredones y más.',
      embedUrl: '',
      color: 'bg-orange-50 dark:bg-orange-900/20 text-orange-700 dark:text-orange-400 border-orange-200 dark:border-orange-800'
    }
  ],
  "Intima": [
    {
      id: 'intima-hogar',
      title: 'Catálogo Intima Hogar',
      description: 'Descubre la mejor calidad y diseño en blancos para el hogar.',
      embedUrl: '',
      color: 'bg-pink-50 dark:bg-pink-900/20 text-pink-700 dark:text-pink-400 border-pink-200 dark:border-pink-800'
    }
  ],
  "Esquimal": [
    {
      id: 'esquimal',
      title: 'Catálogo Esquimal',
      description: 'Innovación, calidez y diseño en ropa de cama.',
      embedUrl: '',
      color: 'bg-sky-50 dark:bg-sky-900/20 text-sky-700 dark:text-sky-400 border-sky-200 dark:border-sky-800'
    }
  ]
};

export function DigitalCatalogs() {
  const [activeBrand, setActiveBrand] = useState<string>("Vianney");
  const [selectedCatalog, setSelectedCatalog] = useState<any | null>(null);

  const currentCatalogs = BRANDS_CATALOGS[activeBrand] || [];

  // Evitar scroll del fondo cuando el modal (sheet) está abierto
  useEffect(() => {
    if (selectedCatalog) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [selectedCatalog]);

  return (
    <div className="w-full max-w-5xl mx-auto py-8 px-4 sm:px-6">
      <div className="text-center mb-10">
        <h2 className="text-3xl font-serif text-zinc-900 dark:text-white mb-3">Catálogos Digitales</h2>
        <p className="text-zinc-500 dark:text-zinc-400 max-w-xl mx-auto">
          Explora las últimas colecciones interactivas de nuestras mejores marcas.
        </p>
      </div>

      {/* Selector de Marcas estilo Pill (iOS) */}
      <div className="flex items-center justify-start sm:justify-center gap-2 sm:gap-4 mb-10 overflow-x-auto no-scrollbar pb-2">
        {Object.keys(BRANDS_CATALOGS).map(brand => (
          <button
            key={brand}
            onClick={() => {
              setActiveBrand(brand);
            }}
            className={\`px-5 py-2.5 rounded-full text-[13px] sm:text-sm font-bold transition-all whitespace-nowrap \${
              activeBrand === brand 
                ? 'bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 shadow-md' 
                : 'bg-white dark:bg-zinc-900/50 border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-50 dark:hover:bg-zinc-800/50'
            }\`}
          >
            {brand}
          </button>
        ))}
      </div>

      {/* Grid de Catálogos (Tarjetas) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {currentCatalogs.map(cat => (
          <button 
            key={cat.id}
            onClick={() => setSelectedCatalog(cat)}
            className="group relative bg-white dark:bg-zinc-900/40 border border-zinc-200 dark:border-zinc-800 rounded-3xl p-6 text-left transition-all hover:shadow-xl hover:-translate-y-1 hover:border-indigo-300 dark:hover:border-indigo-700/50 flex flex-col h-full active:scale-[0.98]"
          >
            <div className={\`w-14 h-14 rounded-2xl flex items-center justify-center border mb-6 transition-transform group-hover:scale-110 \${cat.color}\`}>
              <BookOpen className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-zinc-900 dark:text-white mb-2 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
              {cat.title}
            </h3>
            <p className="text-sm text-zinc-500 dark:text-zinc-400 flex-grow leading-relaxed">
              {cat.description}
            </p>
            <div className="mt-6 flex items-center text-indigo-600 dark:text-indigo-400 text-[15px] font-semibold">
              <span>Hojear catálogo</span>
              <ChevronRight className="w-4 h-4 ml-1 transition-transform group-hover:translate-x-1" />
            </div>
          </button>
        ))}
      </div>

      {/* Modal/Sheet Full Screen Estilo iOS */}
      <AnimatePresence>
        {selectedCatalog && (
          <motion.div
            initial={{ y: '100%', opacity: 0.5 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: '100%', opacity: 0 }}
            transition={{ type: 'spring', damping: 28, stiffness: 250, mass: 0.8 }}
            className="fixed inset-0 z-[100] bg-white dark:bg-[#0a0a0a] flex flex-col overscroll-none"
          >
            {/* Header del Modal (Barra de Navegación) */}
            <div className="flex items-center justify-between px-4 h-14 border-b border-zinc-200 dark:border-zinc-800 bg-white/90 dark:bg-[#0a0a0a]/90 backdrop-blur-xl shrink-0">
              <button
                onClick={() => setSelectedCatalog(null)}
                className="text-indigo-600 dark:text-indigo-400 font-semibold text-[17px] active:opacity-50 px-2 py-1 transition-opacity"
              >
                Cerrar
              </button>
              
              <h3 className="font-bold text-[17px] text-zinc-900 dark:text-white truncate max-w-[50%]">
                {selectedCatalog.title}
              </h3>
              
              {selectedCatalog.embedUrl ? (
                <a
                  href={selectedCatalog.embedUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-indigo-600 dark:text-indigo-400 p-2 active:opacity-50 transition-opacity"
                  title="Abrir en Safari/Navegador externo"
                >
                  <ExternalLink className="w-5 h-5" />
                </a>
              ) : (
                <div className="w-9" /> /* Spacer para mantener el centro equilibrado */
              )}
            </div>

            {/* Contenido (Iframe o Placeholder) */}
            <div className="flex-1 w-full bg-zinc-100 dark:bg-zinc-950 relative">
              {selectedCatalog.embedUrl ? (
                <iframe 
                  src={selectedCatalog.embedUrl} 
                  className="absolute inset-0 w-full h-full border-0 bg-white" 
                  allowFullScreen 
                  title={selectedCatalog.title}
                />
              ) : (
                <div className="flex flex-col items-center justify-center h-full p-8 text-center bg-white dark:bg-zinc-900/20">
                  <div className="w-24 h-24 bg-zinc-50 dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 rounded-full flex items-center justify-center mb-6 shadow-sm">
                    <BookOpen className="w-10 h-10 text-zinc-300 dark:text-zinc-600" />
                  </div>
                  <h4 className="text-2xl font-bold text-zinc-900 dark:text-white mb-3">Próximamente</h4>
                  <p className="text-zinc-500 dark:text-zinc-400 max-w-sm text-base leading-relaxed">
                    Estamos en proceso de digitalización para que puedas hojear la colección completa de <strong>{selectedCatalog.title}</strong> sin salir de la aplicación.
                  </p>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
`;

fs.writeFileSync('src/components/DigitalCatalogs.tsx', code);
