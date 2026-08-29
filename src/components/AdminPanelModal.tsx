import { motion, AnimatePresence } from 'motion/react';
import { Printer, X } from 'lucide-react';
import { Product } from '../types';

interface AdminPanelModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLogout: () => void;
  products: Product[];
  marcas: string[];
  printCategories: string[];
  isGeneratingPDF: boolean;
  pdfProgress: { current: number, total: number };
  printBrand: string;
  setPrintBrand: (b: string) => void;
  printCategory: string;
  setPrintCategory: (c: string) => void;
  printKeyword: string;
  setPrintKeyword: (k: string) => void;
  printIncludePrices: boolean;
  setPrintIncludePrices: (p: boolean) => void;
  onDownloadPDF: () => void;
}

export function AdminPanelModal({
  isOpen, onClose, onLogout, marcas, printCategories, isGeneratingPDF, pdfProgress,
  printBrand, setPrintBrand, printCategory, setPrintCategory, printKeyword, setPrintKeyword,
  printIncludePrices, setPrintIncludePrices, onDownloadPDF
}: AdminPanelModalProps) {
  return (
    <>
      {/* Admin Panel Modal */}
      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/90 md:bg-black/60 md:backdrop-blur-sm"
              onClick={onClose}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="bg-white dark:bg-zinc-800 rounded-2xl shadow-xl w-full max-w-sm relative z-10 overflow-hidden border border-zinc-100 dark:border-zinc-700 max-h-[90vh] flex flex-col"
            >
              <div className="p-6 overflow-y-auto">
                <div className="flex justify-between items-center mb-6">
                  <div className="flex items-center gap-2">
                    <div className="p-2 bg-indigo-100 dark:bg-indigo-900/50 rounded-lg text-indigo-600 dark:text-indigo-400">
                      <Printer className="w-5 h-5" />
                    </div>
                    <h3 className="text-xl font-bold text-zinc-900 dark:text-white">Panel de Administración</h3>
                  </div>
                  <button onClick={onClose} className="text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200">
                    <X className="w-5 h-5" />
                  </button>
                </div>
                
                <div className="space-y-6">
                  <div>
                    <h4 className="font-semibold text-zinc-800 dark:text-zinc-200 mb-2">Generar Catálogo para Imprimir</h4>
                    <p className="text-sm text-zinc-500 dark:text-zinc-400 mb-4">
                      Selecciona una marca y/o categoría para generar el catálogo.
                    </p>
                    <div className="flex flex-col gap-3">
                      <select
                        value={printBrand}
                        onChange={(e) => setPrintBrand(e.target.value)}
                        className="w-full bg-white dark:bg-zinc-700 border border-zinc-300 dark:border-zinc-600 text-zinc-700 dark:text-zinc-200 rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-indigo-500"
                      >
                        {marcas.map(marca => (
                          <option key={marca} value={marca}>{marca === "TODAS" ? "Todas las marcas" : marca}</option>
                        ))}
                      </select>
                      <select
                        value={printCategory}
                        onChange={(e) => setPrintCategory(e.target.value)}
                        className="w-full bg-white dark:bg-zinc-700 border border-zinc-300 dark:border-zinc-600 text-zinc-700 dark:text-zinc-200 rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-indigo-500"
                      >
                        {printCategories.map(cat => (
                          <option key={cat} value={cat}>{cat === "TODOS" ? "Todas las categorías" : cat}</option>
                        ))}
                      </select>
                      <input
                        type="text"
                        placeholder="Buscar por palabra clave (ej. Cobertor)"
                        value={printKeyword}
                        onChange={(e) => setPrintKeyword(e.target.value)}
                        className="w-full bg-white dark:bg-zinc-700 border border-zinc-300 dark:border-zinc-600 text-zinc-700 dark:text-zinc-200 rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-indigo-500"
                      />
                      <label className="flex items-center gap-2 text-sm text-zinc-700 dark:text-zinc-300 mt-2 cursor-pointer">
                        <input 
                          type="checkbox" 
                          checked={printIncludePrices} 
                          onChange={(e) => setPrintIncludePrices(e.target.checked)} 
                          className="rounded border-zinc-300 text-indigo-600 focus:ring-indigo-500 bg-white dark:bg-zinc-700 dark:border-zinc-600"
                        />
                        Incluir precios en el catálogo
                      </label>
                      <button
                        onClick={onDownloadPDF}
                        disabled={isGeneratingPDF}
                        className="w-full mt-2 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed text-white px-4 py-3 rounded-lg font-bold flex items-center justify-center gap-2 transition-colors shrink-0 shadow-sm"
                      >
                        <Printer className="w-5 h-5" /> 
                        {isGeneratingPDF ? "Generando..." : "Descargar Catálogo PDF"}
                      </button>
                    </div>
                  </div>
                </div>

                <div className="mt-8 pt-4 border-t border-zinc-100 dark:border-zinc-700 flex justify-end">
                  <button onClick={onLogout} className="text-red-600 hover:text-red-700 dark:text-red-400 dark:hover:text-red-300 font-medium text-sm px-4 py-2">
                    Cerrar Sesión
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* PDF Generation Loading Overlay */}
      <AnimatePresence>
        {isGeneratingPDF && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/95 md:bg-black/80 md:backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="bg-white dark:bg-zinc-800 rounded-2xl shadow-2xl p-8 max-w-sm w-full flex flex-col items-center text-center"
            >
              <div className="w-16 h-16 border-4 border-indigo-200 border-t-indigo-600 rounded-full animate-spin mb-6"></div>
              <h3 className="text-xl font-bold text-zinc-900 dark:text-white mb-2">Generando Catálogo PDF</h3>
              <p className="text-zinc-500 dark:text-zinc-400 mb-6 text-sm">
                Estamos procesando los productos y descargando las imágenes en alta calidad. Esto puede tomar unos minutos dependiendo de la cantidad de productos.
              </p>
              
              <div className="w-full bg-zinc-100 dark:bg-zinc-700 rounded-full h-3 overflow-hidden">
                <div 
                  className="bg-indigo-600 h-full transition-all duration-300 ease-out"
                  style={{ width: `${pdfProgress.total > 0 ? (pdfProgress.current / pdfProgress.total) * 100 : 0}%` }}
                ></div>
              </div>
              <div className="mt-3 text-sm font-bold text-indigo-600 dark:text-indigo-400">
                {pdfProgress.current} de {pdfProgress.total} productos
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
