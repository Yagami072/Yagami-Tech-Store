import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Sparkles, Search, Loader2 } from 'lucide-react';
import { getOptimizedImageUrl } from '../utils/image';

interface SemanticSearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectProduct: (product: any) => void;
  domain: string;
}

export function SemanticSearchModal({ isOpen, onClose, onSelectProduct, domain }: SemanticSearchModalProps) {
  const [prompt, setPrompt] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [results, setResults] = useState<any[]>([]);
  const [aiQuery, setAiQuery] = useState("");

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim()) return;
    
    setIsLoading(true);
    setResults([]);
    setAiQuery("");
    
    try {
      const response = await fetch('/api/semantic-search', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ domain, prompt })
      });
      
      const data = await response.json();
      if (data.success) {
        setResults(data.results || []);
        setAiQuery(data.aiQuery || "");
      } else {
        alert("Error: " + data.error);
      }
    } catch (err) {
      console.error(err);
      alert("Error al buscar.");
    } finally {
      setIsLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-start sm:items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          onClick={onClose}
        />
        
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-2xl bg-white dark:bg-zinc-900 rounded-2xl sm:rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[85vh] z-10"
        >
          <div className="p-6 border-b border-zinc-100 dark:border-zinc-800">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-indigo-50 dark:bg-indigo-500/10 flex items-center justify-center">
                  <Sparkles className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
                </div>
                <div>
                  <h2 className="text-lg font-serif font-medium text-zinc-900 dark:text-white">
                    Asistente de Búsqueda
                  </h2>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400">
                    Describe lo que buscas con lenguaje natural
                  </p>
                </div>
              </div>
              <button
                onClick={onClose}
                className="p-2 rounded-full hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
              >
                <X className="w-5 h-5 text-zinc-500" />
              </button>
            </div>
            
            <form onSubmit={handleSearch} className="relative">
              <input
                autoFocus
                type="text"
                placeholder="Ej. Quiero algo azul rey para mi cama king size..."
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                className="w-full bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-200 dark:border-zinc-700 rounded-xl py-4 pl-4 pr-14 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all text-zinc-900 dark:text-white"
              />
              <button
                type="submit"
                disabled={isLoading || !prompt.trim()}
                className="absolute right-2 top-2 bottom-2 bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-400 text-white w-10 rounded-lg flex items-center justify-center transition-colors"
              >
                {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Search className="w-5 h-5" />}
              </button>
            </form>
          </div>
          
          <div className="flex-1 overflow-y-auto p-6">
            {isLoading ? (
              <div className="flex flex-col items-center justify-center py-12">
                <Loader2 className="w-8 h-8 text-indigo-600 dark:text-indigo-400 animate-spin mb-4" />
                <p className="text-sm font-medium text-zinc-600 dark:text-zinc-400 animate-pulse">
                  Analizando tu petición con Inteligencia Artificial...
                </p>
              </div>
            ) : results.length > 0 ? (
              <div>
                <div className="mb-4 flex items-center justify-between">
                  <h3 className="text-sm font-semibold text-zinc-900 dark:text-white">Resultados Encontrados</h3>
                  <span className="text-xs bg-indigo-100 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 px-3 py-1 rounded-full font-medium">
                    Interpretación IA: "{aiQuery}"
                  </span>
                </div>
                
                <div className="grid gap-3">
                  {results.map((item, idx) => (
                    <button
                      key={idx}
                      onClick={() => onSelectProduct(item)}
                      className="group flex items-center gap-4 p-3 bg-white dark:bg-zinc-800/30 border border-zinc-100 dark:border-zinc-700/50 rounded-xl hover:shadow-md hover:border-indigo-200 dark:hover:border-indigo-800/50 transition-all text-left w-full"
                    >
                      <div className="w-16 h-16 shrink-0 rounded-lg overflow-hidden bg-zinc-100 dark:bg-zinc-800">
                        <img 
                          src={item.Imagen_URL !== 'Sin Imagen' ? getOptimizedImageUrl(item.Imagen_URL, 150) : 'https://placehold.co/150'} 
                          alt={item.Modelo} 
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="text-sm font-semibold text-zinc-900 dark:text-white truncate group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                          {item.Modelo}
                        </h4>
                        <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5 truncate">
                          {item.Tipo} • {item.Talla}
                        </p>
                        <div className="mt-1 flex items-center gap-2">
                          <span className="text-sm font-bold text-zinc-900 dark:text-white">${item.Precio_MXN.toFixed(2)}</span>
                          {item.Precio_Comparacion && item.Precio_Comparacion > item.Precio_MXN && (
                            <span className="text-xs text-zinc-400 line-through">${item.Precio_Comparacion.toFixed(2)}</span>
                          )}
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            ) : prompt && !isLoading && aiQuery ? (
              <div className="text-center py-12">
                <div className="w-16 h-16 rounded-full bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center mx-auto mb-4">
                  <Search className="w-8 h-8 text-zinc-400" />
                </div>
                <h3 className="text-sm font-semibold text-zinc-900 dark:text-white mb-1">Sin resultados</h3>
                <p className="text-xs text-zinc-500">No encontramos productos para "{aiQuery}"</p>
              </div>
            ) : (
              <div className="text-center py-12 opacity-50">
                <Sparkles className="w-12 h-12 text-zinc-300 dark:text-zinc-700 mx-auto mb-4" />
                <p className="text-sm text-zinc-500">
                  Prueba buscando por color, estilo, o el tipo de espacio que deseas renovar.
                </p>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
