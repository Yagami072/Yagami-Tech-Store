import { useState, useEffect } from 'react';
import { BookOpen, ChevronRight } from 'lucide-react';
import { AnimatePresence } from 'motion/react';
import { FlipbookViewer } from './FlipbookViewer';

const BRANDS_CATALOGS: Record<string, any[]> = {
  "Vianney": [
    {
      id: 'vianney-hogar',
      title: 'Catálogo Vianney',
      description: 'Ropa de cama y decoración para el hogar.',
      downloadUrl: '/catalogs/vhmx_25.pdf',
      localFile: 'vhmx_25.pdf',
      pages: [
        "https://cdn.shopify.com/s/files/1/0596/9559/5675/files/89872_28ddbc5a-b1fa-464d-9e87-d8c6e1a73ef2.jpg?v=1786638779",
        "https://cdn.shopify.com/s/files/1/0596/9559/5675/files/89872_2.jpg?v=1786639085",
        "https://cdn.shopify.com/s/files/1/0596/9559/5675/files/89872_4.jpg?v=1786639501",
        "https://cdn.shopify.com/s/files/1/0596/9559/5675/files/89872_7.jpg?v=1786639793",
        "https://cdn.shopify.com/s/files/1/0596/9559/5675/files/89872_5.jpg?v=1786639641"
      ],
      color: 'bg-rose-50 dark:bg-rose-900/20 text-rose-700 dark:text-rose-400 border-rose-200 dark:border-rose-800'
    },
    {
      id: 'vianney-invierno',
      title: 'Catálogo Invierno',
      description: 'Cobertores, frazadas y especiales de temporada.',
      downloadUrl: '/catalogs/vianney-invierno.pdf',
      pages: [
        "https://cdn.shopify.com/s/files/1/0596/9559/5675/files/90139.jpg?v=1785968784",
        "https://cdn.shopify.com/s/files/1/0596/9559/5675/files/90139_2.jpg?v=1785968935",
        "https://cdn.shopify.com/s/files/1/0596/9559/5675/files/90139_6.jpg?v=1785969237",
        "https://cdn.shopify.com/s/files/1/0596/9559/5675/files/89647_2f98c763-a57f-4081-9f99-a4ef3cf0f6ac.jpg?v=1785966299",
        "https://cdn.shopify.com/s/files/1/0596/9559/5675/files/89647_2_322cbaf4-e784-4c50-bc3c-99a9c82a2423.jpg?v=1785966624"
      ],
      color: 'bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-400 border-blue-200 dark:border-blue-800'
    },
    {
      id: 'vianney-chavos',
      title: 'Catálogo Chavos',
      description: 'Estilos únicos para jóvenes y adolescentes.',
      downloadUrl: '/catalogs/VBMX_25-26.pdf',
      localFile: 'VBMX_25-26.pdf',
      pages: [
        "https://cdn.shopify.com/s/files/1/0596/9559/5675/files/62667.jpg?v=1786638515",
        "https://cdn.shopify.com/s/files/1/0596/9559/5675/files/62667_2.jpg?v=1786638862",
        "https://cdn.shopify.com/s/files/1/0596/9559/5675/files/62667_3.jpg?v=1786639165",
        "https://cdn.shopify.com/s/files/1/0596/9559/5675/files/62667_4.jpg?v=1786639367"
      ],
      color: 'bg-violet-50 dark:bg-violet-900/20 text-violet-700 dark:text-violet-400 border-violet-200 dark:border-violet-800'
    },
    {
      id: 'vianney-bebe',
      title: 'Catálogo Bebé',
      description: 'Ternura y confort para los más pequeños.',
      downloadUrl: '/catalogs/vhmx_25.pdf',
      localFile: 'vhmx_25.pdf',
      pages: [
        "https://cdn.shopify.com/s/files/1/0596/9559/5675/files/62677.jpg?v=1786638532",
        "https://cdn.shopify.com/s/files/1/0596/9559/5675/files/62677_3.jpg?v=1786639174",
        "https://cdn.shopify.com/s/files/1/0596/9559/5675/files/62677_4.jpg?v=1786639378",
        "https://cdn.shopify.com/s/files/1/0596/9559/5675/files/88783.jpg?v=1754321480"
      ],
      color: 'bg-teal-50 dark:bg-teal-900/20 text-teal-700 dark:text-teal-400 border-teal-200 dark:border-teal-800'
    },
    {
      id: 'vianney-biasi',
      title: 'Catálogo Biasi',
      description: 'La línea más exclusiva y elegante de Vianney.',
      downloadUrl: '/catalogs/biasi-2026-mx.pdf',
      localFile: 'biasi-2026-mx.pdf',
      pages: [
        "https://images.unsplash.com/photo-1522771730849-fe202b0c3d9a?auto=format&fit=crop&q=80&w=800&h=1200"
      ],
      color: 'bg-zinc-50 dark:bg-zinc-900/20 text-zinc-700 dark:text-zinc-400 border-zinc-200 dark:border-zinc-800'
    }
  ],
  "Concord": [
    {
      id: 'concord-home',
      title: 'Catálogo Colchas Concord',
      description: 'Explora la última colección de blancos, edredones y más.',
      downloadUrl: 'https://www.colchasconcord.com.mx/descargas/catalogo.pdf',
      pages: [
        "https://cdn.shopify.com/s/files/1/0596/9559/5675/files/62666.jpg?v=1786638513",
        "https://cdn.shopify.com/s/files/1/0596/9559/5675/files/62666_2.jpg?v=1786638860"
      ],
      color: 'bg-orange-50 dark:bg-orange-900/20 text-orange-700 dark:text-orange-400 border-orange-200 dark:border-orange-800'
    }
  ],
  "Intima": [
    {
      id: 'intima-hogar',
      title: 'Catálogo Intima Hogar',
      description: 'Descubre la mejor calidad y diseño en blancos para el hogar.',
      downloadUrl: '#',
      pages: [
        "https://cdn.shopify.com/s/files/1/0596/9559/5675/files/89842_0f7889b5-1db8-4db4-9814-4cb35a6247ed.jpg?v=1759528358"
      ],
      color: 'bg-pink-50 dark:bg-pink-900/20 text-pink-700 dark:text-pink-400 border-pink-200 dark:border-pink-800'
    }
  ],
  "Esquimal": [
    {
      id: 'esquimal',
      title: 'Catálogo Esquimal',
      description: 'Innovación, calidez y diseño en ropa de cama.',
      downloadUrl: '#',
      pages: [
        "https://cdn.shopify.com/s/files/1/0596/9559/5675/files/89842__3.jpg?v=1785951016"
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
            className={`px-5 py-2.5 rounded-full text-[13px] sm:text-sm font-bold transition-all whitespace-nowrap ${
              activeBrand === brand 
                ? 'bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 shadow-md' 
                : 'bg-white dark:bg-zinc-900/50 border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-50 dark:hover:bg-zinc-800/50'
            }`}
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
            <div className={`w-14 h-14 rounded-2xl flex items-center justify-center border mb-6 transition-transform group-hover:scale-110 ${cat.color}`}>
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

      {/* Visor Flipbook */}
      <AnimatePresence>
        {selectedCatalog && (
          <FlipbookViewer 
            catalog={selectedCatalog} 
            onClose={() => setSelectedCatalog(null)} 
          />
        )}
      </AnimatePresence>
    </div>
  );
}
