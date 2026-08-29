import { useEffect } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, Download, FileText, Share, ShieldCheck } from 'lucide-react';

interface NativeCatalogViewerProps {
  catalog: {
    title: string;
    description?: string;
    downloadUrl?: string;
    pages: string[];
    color?: string;
  };
  onClose: () => void;
}

export function NativeCatalogViewer({ catalog, onClose }: NativeCatalogViewerProps) {
  const coverImage = catalog.pages[0] || "https://images.unsplash.com/photo-1522771730849-fe202b0c3d9a?auto=format&fit=crop&q=80&w=800&h=1200";

  // Keyboard navigation for closing
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <motion.div
      initial={{ y: '100%' }}
      animate={{ y: 0 }}
      exit={{ y: '100%' }}
      transition={{ type: 'spring', damping: 32, stiffness: 300, mass: 0.9 }}
      className="fixed inset-0 z-[100] bg-zinc-50 dark:bg-zinc-950 flex flex-col overscroll-none overflow-y-auto"
    >
      {/* Top Header - Estilo iOS Translucido */}
      <div className="sticky top-0 z-50 flex items-center justify-between px-2 sm:px-4 h-14 bg-zinc-50/80 dark:bg-zinc-950/80 backdrop-blur-2xl border-b border-zinc-200 dark:border-zinc-800 pt-safe">
        <button onClick={onClose} className="text-indigo-600 dark:text-indigo-400 flex items-center gap-1 p-2 active:opacity-50 transition-opacity rounded-full hover:bg-zinc-100 dark:hover:bg-zinc-800">
          <ArrowLeft className="w-6 h-6" />
          <span className="text-[17px] font-medium hidden sm:block pr-2">Atrás</span>
        </button>
        <div className="flex items-center gap-2 sm:gap-4">
          <button className="text-indigo-600 dark:text-indigo-400 active:opacity-50 p-2 rounded-full hover:bg-zinc-100 dark:hover:bg-zinc-800" title="Compartir">
            <Share className="w-5 h-5" />
          </button>
        </div>
      </div>

      <div className="flex-1 max-w-3xl mx-auto w-full px-4 sm:px-6 py-8 pb-32">
        {/* Portada y Título */}
        <div className="flex flex-col sm:flex-row gap-6 sm:gap-10 items-center sm:items-start">
          
          {/* Portada con sombra pronunciada (Estilo Apple Books) */}
          <div className="w-48 sm:w-64 shrink-0 shadow-2xl rounded-lg sm:rounded-xl overflow-hidden border border-zinc-200 dark:border-zinc-800 relative group">
            <div className="absolute inset-0 bg-gradient-to-tr from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity z-10" />
            <img 
              src={coverImage} 
              alt={catalog.title}
              className="w-full h-auto object-cover aspect-[2/3]"
            />
          </div>

          {/* Información y Botón */}
          <div className="flex flex-col items-center sm:items-start text-center sm:text-left pt-2 sm:pt-6 w-full">
            <h1 className="text-3xl sm:text-4xl font-bold text-zinc-900 dark:text-white tracking-tight mb-3">
              {catalog.title}
            </h1>
            <p className="text-lg text-zinc-500 dark:text-zinc-400 mb-6 leading-relaxed max-w-md">
              {catalog.description}
            </p>

            <div className="w-full max-w-xs sm:max-w-none">
              {catalog.downloadUrl && catalog.downloadUrl !== '#' ? (
                <a 
                  href={catalog.downloadUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-[17px] py-3.5 px-6 rounded-2xl transition-all active:scale-95 shadow-md shadow-indigo-500/20"
                >
                  <Download className="w-5 h-5" />
                  <span>Obtener PDF Oficial</span>
                </a>
              ) : (
                <div className="flex items-center justify-center gap-2 w-full bg-zinc-200 dark:bg-zinc-800 text-zinc-500 dark:text-zinc-400 font-semibold text-[17px] py-3.5 px-6 rounded-2xl cursor-not-allowed">
                  <FileText className="w-5 h-5" />
                  <span>No disponible</span>
                </div>
              )}
            </div>

            <div className="mt-4 flex items-center justify-center sm:justify-start gap-2 text-xs text-zinc-400 dark:text-zinc-500 font-medium">
              <ShieldCheck className="w-4 h-4 text-green-500" />
              <span>Fuente oficial, seguro y autorizado.</span>
            </div>
          </div>
        </div>

        {/* Separador */}
        <div className="w-full h-px bg-zinc-200 dark:bg-zinc-800 my-10" />

        {/* Detalles e Información Extra */}
        <div>
          <h3 className="text-xl font-bold text-zinc-900 dark:text-white mb-6">Acerca de este catálogo</h3>
          <div className="bg-white dark:bg-zinc-900/50 rounded-2xl p-5 sm:p-6 border border-zinc-200 dark:border-zinc-800 shadow-sm">
            <p className="text-zinc-600 dark:text-zinc-300 leading-relaxed mb-6">
              Este es el documento digital oficial proporcionado directamente por la marca. 
              Al descargarlo en formato PDF, podrás:
            </p>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-indigo-50 dark:bg-indigo-900/30 flex items-center justify-center shrink-0 mt-0.5">
                  <FileText className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                </div>
                <div>
                  <h4 className="font-semibold text-zinc-900 dark:text-white">Lectura sin conexión</h4>
                  <p className="text-sm text-zinc-500 dark:text-zinc-400">Guarda el catálogo en tu dispositivo para verlo en cualquier momento sin gastar datos.</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-indigo-50 dark:bg-indigo-900/30 flex items-center justify-center shrink-0 mt-0.5">
                  <Share className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                </div>
                <div>
                  <h4 className="font-semibold text-zinc-900 dark:text-white">Fácil de compartir</h4>
                  <p className="text-sm text-zinc-500 dark:text-zinc-400">Envía páginas específicas o el documento completo a tus clientes por WhatsApp o correo.</p>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
