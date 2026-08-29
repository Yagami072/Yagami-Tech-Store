import fs from 'fs';

const code = `import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, PanInfo } from 'motion/react';
import { ChevronLeft, ChevronRight, Grid, ZoomIn, Share, ArrowLeft } from 'lucide-react';

interface NativeCatalogViewerProps {
  catalog: {
    title: string;
    description?: string;
    pages: string[];
  };
  onClose: () => void;
}

export function NativeCatalogViewer({ catalog, onClose }: NativeCatalogViewerProps) {
  const [currentPage, setCurrentPage] = useState(0);
  const [showUI, setShowUI] = useState(true);
  const [showGrid, setShowGrid] = useState(false);
  const [isZoomed, setIsZoomed] = useState(false);
  
  const totalPages = catalog.pages.length || 1;
  const pages = catalog.pages.length > 0 ? catalog.pages : ["https://images.unsplash.com/photo-1522771730849-fe202b0c3d9a?auto=format&fit=crop&q=80&w=800&h=1200"];

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') next();
      if (e.key === 'ArrowLeft') prev();
      if (e.key === 'Escape') {
        if (showGrid) setShowGrid(false);
        else if (isZoomed) setIsZoomed(false);
        else onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentPage, showGrid, isZoomed]);

  const next = () => {
    if (currentPage < totalPages - 1) {
      setCurrentPage(p => p + 1);
      setIsZoomed(false);
    }
  };

  const prev = () => {
    if (currentPage > 0) {
      setCurrentPage(p => p - 1);
      setIsZoomed(false);
    }
  };

  const handleDragEnd = (e: any, info: PanInfo) => {
    if (isZoomed) return;
    const threshold = 50;
    if (info.offset.x < -threshold) {
      next();
    } else if (info.offset.x > threshold) {
      prev();
    }
  };

  const toggleZoom = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsZoomed(!isZoomed);
  };

  return (
    <motion.div
      initial={{ y: '100%' }}
      animate={{ y: 0 }}
      exit={{ y: '100%' }}
      transition={{ type: 'spring', damping: 32, stiffness: 300, mass: 0.9 }}
      className="fixed inset-0 z-[100] bg-black flex flex-col overscroll-none"
    >
      {/* Top Header - Estilo iOS */}
      <AnimatePresence>
        {showUI && !showGrid && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-0 left-0 right-0 z-50 flex items-center justify-between px-2 sm:px-4 h-14 bg-black/50 backdrop-blur-2xl border-b border-white/10 pt-safe"
          >
            <button onClick={onClose} className="text-white flex items-center gap-1 p-2 active:opacity-50 transition-opacity rounded-full hover:bg-white/10">
              <ArrowLeft className="w-6 h-6" />
              <span className="text-[17px] font-medium hidden sm:block pr-2">Atrás</span>
            </button>
            <h3 className="text-white font-semibold text-[15px] sm:text-[17px] truncate max-w-[50%] tracking-tight">
              {catalog.title}
            </h3>
            <div className="flex items-center gap-2 sm:gap-4">
              <button onClick={() => setShowGrid(true)} className="text-white active:opacity-50 p-2 rounded-full hover:bg-white/10" title="Ver cuadrícula">
                <Grid className="w-5 h-5" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Visor Principal */}
      <div 
        className="flex-1 relative flex items-center justify-center overflow-hidden touch-none"
        onClick={() => setShowUI(!showUI)}
      >
        <AnimatePresence initial={false} custom={currentPage}>
          <motion.div
            key={currentPage}
            custom={currentPage}
            initial={{ opacity: 0, x: 100, scale: 0.95 }}
            animate={{ 
              opacity: 1, 
              x: 0, 
              scale: isZoomed ? 2 : 1,
              cursor: isZoomed ? 'grab' : 'auto' 
            }}
            exit={{ opacity: 0, x: -100, scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            drag={isZoomed ? true : "x"}
            dragConstraints={isZoomed ? { top: -300, bottom: 300, left: -300, right: 300 } : { left: 0, right: 0 }}
            dragElastic={isZoomed ? 0.2 : 0.8}
            onDragEnd={handleDragEnd}
            onDoubleClick={toggleZoom}
            className="absolute w-full max-w-3xl h-full flex items-center justify-center p-0 sm:p-8"
          >
            <img 
              src={pages[currentPage]} 
              alt={\`\${catalog.title} - Página \${currentPage + 1}\`}
              className="w-full h-auto max-h-full object-contain pointer-events-none select-none drop-shadow-2xl sm:rounded-md"
              loading="lazy"
            />
          </motion.div>
        </AnimatePresence>

        {/* Tap areas for desktop/fast navigation */}
        {!isZoomed && (
          <>
            <div className="absolute top-1/2 -translate-y-1/2 left-0 w-1/4 h-3/4 z-40 hidden sm:block cursor-pointer" onClick={(e) => { e.stopPropagation(); prev(); }} />
            <div className="absolute top-1/2 -translate-y-1/2 right-0 w-1/4 h-3/4 z-40 hidden sm:block cursor-pointer" onClick={(e) => { e.stopPropagation(); next(); }} />
          </>
        )}
      </div>

      {/* Bottom Nav / Scrubber - Estilo iOS */}
      <AnimatePresence>
        {showUI && !showGrid && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="absolute bottom-0 left-0 right-0 z-50 bg-black/50 backdrop-blur-2xl border-t border-white/10 pb-safe"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex flex-col px-4 py-4 sm:py-6 max-w-3xl mx-auto">
              
              {/* iOS Photos style Scrubber (Miniatures) */}
              <div className="w-full overflow-x-auto no-scrollbar flex items-center justify-center gap-2 mb-6">
                 {pages.map((page, idx) => (
                    <button
                      key={idx}
                      onClick={() => setCurrentPage(idx)}
                      className={\`relative shrink-0 h-12 w-8 sm:h-16 sm:w-12 rounded overflow-hidden transition-all \${
                        currentPage === idx ? 'border-2 border-white scale-110 shadow-lg z-10' : 'opacity-50 hover:opacity-100'
                      }\`}
                    >
                      <img src={page} className="w-full h-full object-cover" alt={\`Min \${idx}\`} />
                    </button>
                 ))}
              </div>

              {/* Controls */}
              <div className="flex items-center justify-between text-white px-4">
                <span className="text-sm font-medium w-16 text-center tabular-nums">{currentPage + 1} / {totalPages}</span>
                <div className="flex items-center gap-8">
                  <button onClick={prev} disabled={currentPage === 0} className="disabled:opacity-30 p-2">
                    <ChevronLeft className="w-7 h-7" />
                  </button>
                  <button onClick={toggleZoom} className={\`p-2 rounded-full transition-colors \${isZoomed ? 'bg-white text-black' : 'text-white hover:bg-white/10'}\`}>
                    <ZoomIn className="w-6 h-6" />
                  </button>
                  <button onClick={next} disabled={currentPage === totalPages - 1} className="disabled:opacity-30 p-2">
                    <ChevronRight className="w-7 h-7" />
                  </button>
                </div>
                <span className="w-16"></span> {/* Spacer to center controls */}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Grid View (Todas las páginas) */}
      <AnimatePresence>
        {showGrid && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="absolute inset-0 z-[60] bg-black overflow-y-auto"
          >
            <div className="sticky top-0 z-10 bg-black/80 backdrop-blur-2xl border-b border-white/10 px-4 h-14 flex items-center justify-between pt-safe">
              <h3 className="text-white font-semibold text-[17px]">Todas las páginas</h3>
              <button onClick={() => setShowGrid(false)} className="text-white font-medium p-2 active:opacity-50 text-[17px]">
                Hecho
              </button>
            </div>
            <div className="p-4 grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-2 pb-24">
              {pages.map((page, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    setCurrentPage(idx);
                    setShowGrid(false);
                  }}
                  className={\`relative aspect-[2/3] rounded-md overflow-hidden border-2 transition-all \${currentPage === idx ? 'border-indigo-500 scale-95' : 'border-transparent'}\`}
                >
                  <img src={page} alt={\`Página \${idx + 1}\`} className="w-full h-full object-cover" loading="lazy" />
                  <div className="absolute bottom-1 right-1 bg-black/60 text-white text-[10px] px-1.5 py-0.5 rounded backdrop-blur-md">
                    {idx + 1}
                  </div>
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
`

fs.writeFileSync('src/components/NativeCatalogViewer.tsx', code);
