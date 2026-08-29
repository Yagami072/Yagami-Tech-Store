import fs from 'fs';

const code = `import React, { useState, useEffect } from 'react';
import { BookOpen, ExternalLink, AlertCircle, ChevronRight, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { NativeCatalogViewer } from './NativeCatalogViewer';

const BRANDS_CATALOGS: Record<string, any[]> = {
  "Vianney": [
    {
      id: 'vianney-hogar',
      title: 'Catálogo Vianney',
      description: 'Ropa de cama y decoración para el hogar.',
      pages: [
        "https://images.unsplash.com/photo-1522771730849-fe202b0c3d9a?auto=format&fit=crop&q=80&w=800&h=1200", // Portada
        "https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&q=80&w=800&h=1200", // Recámara 1
        "https://images.unsplash.com/photo-1505693314120-0d443867891c?auto=format&fit=crop&q=80&w=800&h=1200", // Recámara 2
        "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&q=80&w=800&h=1200", // Sala
        "https://images.unsplash.com/photo-1554995207-c18c203602cb?auto=format&fit=crop&q=80&w=800&h=1200", // Detalles
      ],
      color: 'bg-rose-50 dark:bg-rose-900/20 text-rose-700 dark:text-rose-400 border-rose-200 dark:border-rose-800'
    },
    {
      id: 'vianney-invierno',
      title: 'Catálogo Invierno',
      description: 'Cobertores, frazadas y especiales de temporada.',
      pages: [
        "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&q=80&w=800&h=1200", // Portada Invierno
        "https://images.unsplash.com/photo-1520699049698-acd2fceb8cc0?auto=format&fit=crop&q=80&w=800&h=1200", // Cobertor 1
        "https://images.unsplash.com/photo-1532508826723-5e7bc5a4208f?auto=format&fit=crop&q=80&w=800&h=1200", // Cobertor 2
        "https://images.unsplash.com/photo-1517409249767-fbd7be8772eb?auto=format&fit=crop&q=80&w=800&h=1200", // Frazadas
      ],
      color: 'bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-400 border-blue-200 dark:border-blue-800'
    },
    {
      id: 'vianney-chavos',
      title: 'Catálogo Chavos',
      description: 'Estilos únicos para jóvenes y adolescentes.',
      pages: [
        "https://images.unsplash.com/photo-1621293954908-907159247fc8?auto=format&fit=crop&q=80&w=800&h=1200", // Gamer
        "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?auto=format&fit=crop&q=80&w=800&h=1200", // Teen 1
        "https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&q=80&w=800&h=1200", // Teen 2
      ],
      color: 'bg-violet-50 dark:bg-violet-900/20 text-violet-700 dark:text-violet-400 border-violet-200 dark:border-violet-800'
    },
    {
      id: 'vianney-bebe',
      title: 'Catálogo Bebé',
      description: 'Ternura y confort para los más pequeños.',
      pages: [
        "https://images.unsplash.com/photo-1519689680058-324335c77eba?auto=format&fit=crop&q=80&w=800&h=1200", // Cuna
        "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&q=80&w=800&h=1200", // Cuarto bebe
        "https://images.unsplash.com/photo-1595908226084-257850a582fa?auto=format&fit=crop&q=80&w=800&h=1200", // Accesorios
      ],
      color: 'bg-teal-50 dark:bg-teal-900/20 text-teal-700 dark:text-teal-400 border-teal-200 dark:border-teal-800'
    }
  ],
  "Concord": [
    {
      id: 'concord-home',
      title: 'Catálogo Colchas Concord',
      description: 'Explora la última colección de blancos, edredones y más.',
      pages: [
        "https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?auto=format&fit=crop&q=80&w=800&h=1200", // Concord
        "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&q=80&w=800&h=1200", // Concord 2
      ],
      color: 'bg-orange-50 dark:bg-orange-900/20 text-orange-700 dark:text-orange-400 border-orange-200 dark:border-orange-800'
    }
  ],
  "Intima": [
    {
      id: 'intima-hogar',
      title: 'Catálogo Intima Hogar',
      description: 'Descubre la mejor calidad y diseño en blancos para el hogar.',
      pages: [
        "https://images.unsplash.com/photo-1505692952047-1a78307da8f2?auto=format&fit=crop&q=80&w=800&h=1200", 
      ],
      color: 'bg-pink-50 dark:bg-pink-900/20 text-pink-700 dark:text-pink-400 border-pink-200 dark:border-pink-800'
    }
  ],
  "Esquimal": [
    {
      id: 'esquimal',
      title: 'Catálogo Esquimal',
      description: 'Innovación, calidez y diseño en ropa de cama.',
      pages: [
        "https://images.unsplash.com/photo-1532323544230-7191fd51bc1b?auto=format&fit=crop&q=80&w=800&h=1200", 
      ],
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

      {/* Visor Nativo */}
      <AnimatePresence>
        {selectedCatalog && (
          <NativeCatalogViewer 
            catalog={selectedCatalog} 
            onClose={() => setSelectedCatalog(null)} 
          />
        )}
      </AnimatePresence>
    </div>
  );
}
`

fs.writeFileSync('src/components/DigitalCatalogs.tsx', code);
