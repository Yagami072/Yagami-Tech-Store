import React, { useState, Suspense, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ChevronLeft, ChevronRight, Plus, Share2, Download, FileArchive, ShoppingBag, MapPin, SearchCode, ArrowRight } from 'lucide-react';
import { Product } from '../types';
import { ZoomableImage } from './ZoomableImage';
import { ImageWithSkeleton } from './ImageWithSkeleton';
import { getOptimizedImageUrl } from '../utils/image';
import { formatVariantSize, highlightMatchingWords } from '../utils/formatters';
import { useEffect } from 'react';
import { Loader2, Store, Check } from 'lucide-react';

interface ProductModalProps {
  product: Product;
  onClose: () => void;
  products: Product[]; // Used for suggested products
  onOpenProduct: (product: Product) => void;
  addToQuote: (product: Product, variant?: any, e?: React.MouseEvent) => void;
  shareProductWhatsApp: (product: Product, variant?: any, e?: React.MouseEvent) => void;
  downloadImage: (url: string, filename: string) => void;
  
}

export function ProductModal({
  product,
  onClose,
  products,
  onOpenProduct,
  addToQuote,
  shareProductWhatsApp,
  downloadImage,
  
}: ProductModalProps) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [selectedVariantIndex, setSelectedVariantIndex] = useState(0);
  const [activeModalTab, setActiveModalTab] = useState<'general' | 'info' | 'tiendas'>('general');
  const [pickupLocations, setPickupLocations] = useState<any[]>([]);
  const [isLoadingPickup, setIsLoadingPickup] = useState(false);
  const [hasFetchedPickup, setHasFetchedPickup] = useState(false);

  useEffect(() => {
    if (activeModalTab === 'tiendas' && !hasFetchedPickup) {
      const fetchPickup = async () => {
        setIsLoadingPickup(true);
        try {
          const currentVariant = product.variantes && product.variantes.length > 0 ? product.variantes[selectedVariantIndex] : undefined;
          const sku = currentVariant?.sku || product.sku;
          
          let domain = "vianney.com.mx";
          if ((product as any).link) {
            try {
              const url = new URL((product as any).link);
              domain = url.hostname;
            } catch (e) {}
          }
          
          const res = await fetch(`/api/pickup-availability?domain=${domain}&sku=${sku}&variantId=${sku}`);
          if (res.ok) {
            const data = await res.json();
            if (data.locations) {
               // Prioritize Queretaro
               const sortedLocations = [...data.locations].sort((a, b) => {
                 if (a.isQueretaro && !b.isQueretaro) return -1;
                 if (!a.isQueretaro && b.isQueretaro) return 1;
                 return 0;
               });
               setPickupLocations(sortedLocations);
            }
          }
        } catch (e) {
          console.error("Error fetching pickup availability", e);
        } finally {
          setIsLoadingPickup(false);
          setHasFetchedPickup(true);
        }
      };
      fetchPickup();
    }
  }, [activeModalTab, hasFetchedPickup, product, selectedVariantIndex]);

  // Reset pickup cache when variant changes
  useEffect(() => {
    setHasFetchedPickup(false);
    setPickupLocations([]);
  }, [selectedVariantIndex, product.id]);

  const [isProductFabOpen, setIsProductFabOpen] = useState(false);

  const nextImage = () => {
    if (!product.images) return;
    setCurrentImageIndex((prev) => (prev + 1) % product.images.length);
  };

  const prevImage = () => {
    if (!product.images) return;
    setCurrentImageIndex((prev) => (prev - 1 + product.images.length) % product.images.length);
  };

  const suggestedProducts = useMemo(() => {
    const stopWords = ['de', 'con', 'para', 'el', 'la', 'los', 'las', 'un', 'una', 'y', 'o', 'en', 'juego', 'set'];
    const titleWords = product.title
      .toLowerCase()
      .replace(/[^\w\sáéíóúñ]/g, '')
      .split(/\s+/)
      .filter(w => w.length > 2 && !stopWords.includes(w));
        
    if (titleWords.length === 0) return [];
      
    return products
      .filter(p => p.id !== product.id)
      .map(p => {
        const pTitle = p.title.toLowerCase().replace(/[^\w\sáéíóúñ]/g, '');
        const pWords = pTitle.split(/\s+/);
          
        let score = 0;
        titleWords.forEach(word => {
          if (pWords.some(pw => pw === word || pw.includes(word) || word.includes(pw))) score += 2;
          else if (pTitle.includes(word)) score += 1;
        });
          
        if (p.categoria && product.categoria && p.categoria === product.categoria) {
          score += 3;
        }
          
        if (p.marca && product.marca && p.marca === product.marca) {
          score += 1;
        }
          
        return { product: p, score };
      })
      .filter(item => item.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 10)
      .map(item => item.product);
  }, [product, products]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 md:bg-black/60 backdrop-blur-md p-2 sm:p-4 overflow-y-auto">
      <div className="bg-white dark:bg-[#0a0a0a] border border-black/5 dark:border-white/10 w-full max-w-5xl rounded-2xl sm:rounded-3xl overflow-hidden flex flex-col shadow-2xl relative my-auto max-h-[92vh]  ">
        {/* Header del modal */}
        <div className="flex justify-between items-center px-5 py-4 border-b border-zinc-100 dark:border-zinc-800 shrink-0 bg-white dark:bg-[#0a0a0a] sticky top-0 z-20">
          <div className="pr-4 min-w-0">
            {product.categoria && (
              <span className="text-[10px] font-semibold text-zinc-500 dark:text-zinc-400 uppercase tracking-[0.15em] block mb-1">
                {product.categoria}
              </span>
            )}
            <h3 className="font-medium text-base sm:text-lg text-zinc-900 dark:text-zinc-100 truncate">
              {product.title}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 sm:p-2 bg-zinc-100 dark:bg-zinc-700 hover:bg-zinc-200 dark:hover:bg-zinc-600 rounded-full transition-colors shrink-0"
            aria-label="Cerrar modal"
          >
            <X className="w-5 h-5 text-zinc-600 dark:text-zinc-300" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="flex flex-col md:flex-row flex-grow overflow-y-auto md:overflow-hidden md:min-h-0">
          {/* Left Column: Galería */}
          <div className="w-full md:w-1/2 flex flex-col border-b md:border-b-0 md:border-r border-zinc-100 dark:border-zinc-800 shrink-0 md:shrink md:min-h-0">
            <div className="relative bg-zinc-50 dark:bg-[#111111] flex-grow flex items-center justify-center min-h-[280px] sm:min-h-[380px] h-[35vh] md:h-auto p-4 overflow-hidden">
              {product.images && product.images.length > 0 ? (
                <>
                  <Suspense fallback={<div className="w-full h-full flex items-center justify-center animate-pulse bg-zinc-100 dark:bg-zinc-800 rounded-2xl" />}>
                    <ZoomableImage
                      src={product.images[currentImageIndex]}
                      alt={`${product.title} - Imagen ${currentImageIndex + 1}`}
                      onNext={nextImage}
                      onPrev={prevImage}
                    />
                  </Suspense>

                  {product.images.length > 1 && (
                    <>
                      <button
                        onClick={nextImage}
                        className="absolute right-2 sm:right-4 p-2 bg-white md:bg-white/90 dark:bg-zinc-800/90 hover:bg-white dark:hover:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-full shadow-lg transition-all z-10 text-zinc-800 dark:text-zinc-200"
                        aria-label="Siguiente imagen"
                      >
                        <ChevronRight className="w-5 h-5" />
                      </button>

                      <button
                        onClick={prevImage}
                        className="absolute left-2 sm:left-4 p-2 bg-white md:bg-white/90 dark:bg-zinc-800/90 hover:bg-white dark:hover:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-full shadow-lg transition-all z-10 text-zinc-800 dark:text-zinc-200"
                        aria-label="Imagen anterior"
                      >
                        <ChevronLeft className="w-5 h-5" />
                      </button>
                    </>
                  )}

                  <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-2 bg-black/70 dark:bg-black/90 md:backdrop-blur-md text-white px-3 py-1 rounded-full text-xs font-medium z-10">
                    {currentImageIndex + 1} / {product.images.length}
                  </div>
                </>
              ) : (
                <div className="text-zinc-400 dark:text-zinc-500 text-sm">Sin imágenes disponibles</div>
              )}
            </div>

            {product.images && product.images.length > 1 && (
              <div className="p-3 bg-white dark:bg-[#111111] border-t border-zinc-100 dark:border-zinc-800 flex justify-center shrink-0">
                <div className="flex gap-2 overflow-x-auto p-1 max-w-full scrollbar-thin">
                  {product.images.map((img, idx) => (
                    <button
                      key={idx}
                      onClick={() => setCurrentImageIndex(idx)}
                      className={`flex-shrink-0 w-12 h-12 sm:w-14 sm:h-14 bg-white dark:bg-zinc-700 rounded-lg overflow-hidden border-2 transition-all ${
                        currentImageIndex === idx
                          ? "border-zinc-900 dark:border-zinc-100 shadow-sm scale-105"
                          : "border-transparent opacity-60 hover:opacity-100"
                      }`}
                    >
                      <ImageWithSkeleton
                        src={getOptimizedImageUrl(img, 200)}
                        alt={`Miniatura ${idx + 1}`}
                        referrerPolicy="no-referrer"
                        loading="lazy"
                        onError={(e) => {
                          const target = e.currentTarget;
                          if (!target.dataset.retried) {
                            target.dataset.retried = "true";
                            target.src = `/api/image-proxy?url=${encodeURIComponent(img)}`;
                          }
                        }}
                        className="w-full h-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right Column: Info & Variantes */}
          <div className="w-full md:w-1/2 flex flex-col relative bg-white dark:bg-[#0a0a0a] md:overflow-hidden md:h-full md:min-h-0">
            {/* Modal Tabs Navigation */}
            <div className="flex border-b border-zinc-100 dark:border-zinc-800 bg-white dark:bg-[#0a0a0a] overflow-x-auto no-scrollbar sticky top-0 z-10 snap-x">
               <button className={`px-4 py-3 text-sm font-medium whitespace-nowrap snap-start border-b-2 transition-colors ${activeModalTab === 'general' ? 'border-zinc-900 dark:border-white text-zinc-900 dark:text-white' : 'border-transparent text-zinc-500 hover:text-zinc-700 dark:hover:text-zinc-300'}`} onClick={() => setActiveModalTab('general')}>General</button>
               {product.body_html && (
                 <button className={`px-4 py-3 text-sm font-medium whitespace-nowrap snap-start border-b-2 transition-colors ${activeModalTab === 'info' ? 'border-zinc-900 dark:border-white text-zinc-900 dark:text-white' : 'border-transparent text-zinc-500 hover:text-zinc-700 dark:hover:text-zinc-300'}`} onClick={() => setActiveModalTab('info')}>Descripción</button>
               )}
               <button className={`px-4 py-3 text-sm font-medium whitespace-nowrap snap-start border-b-2 transition-colors ${activeModalTab === 'tiendas' ? 'border-zinc-900 dark:border-white text-zinc-900 dark:text-white' : 'border-transparent text-zinc-500 hover:text-zinc-700 dark:hover:text-zinc-300'}`} onClick={() => setActiveModalTab('tiendas')}>Tiendas</button>

            </div>
            
            <div className="flex-1 overflow-y-auto overflow-x-hidden p-4 sm:p-5 md:p-6 custom-scrollbar pb-32 relative">
              {/* Contenido General */}
              <div className={activeModalTab === 'general' ? 'block' : 'hidden'}>
                {/* Price Display */}
                {product.variantes && product.variantes.length > 0 && (
                  <div className={`bg-white dark:bg-[#111111] rounded-[24px] p-5 sm:p-6 border border-zinc-100 dark:border-zinc-800/60 flex-col gap-4 shadow-sm ${activeModalTab === 'general' ? 'flex' : 'hidden md:flex'}`}>
                    {/* Primary Display */}
                    <div>
                      <div className="text-xs font-semibold text-zinc-500 dark:text-zinc-400 mb-1 flex items-center justify-between">
                        <span>PRECIO DE LISTA</span>
                        {product.marca && <span className="bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300 px-2 py-0.5 rounded-full">{product.marca}</span>}
                      </div>
                      <div className="flex items-baseline gap-2">
                        <span className="text-3xl sm:text-4xl font-black text-indigo-600 dark:text-indigo-400 tracking-tight">
                          ${Number(product.variantes[selectedVariantIndex].precio_actual).toFixed(2)}
                        </span>
                        {product.variantes[selectedVariantIndex].precio_original && product.variantes[selectedVariantIndex].precio_original !== product.variantes[selectedVariantIndex].precio_actual && (
                           <span className="text-lg text-zinc-400 dark:text-zinc-500 line-through decoration-zinc-300 dark:decoration-zinc-600 font-medium">
                            ${Number(product.variantes[selectedVariantIndex].precio_original).toFixed(2)}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                )}

                {/* Variantes Selector */}
                {product.variantes && product.variantes.length > 0 ? (
                  <div className={`bg-white dark:bg-[#111111] rounded-[24px] p-5 sm:p-6 border border-zinc-100 dark:border-zinc-800/60 shadow-sm mt-4 ${activeModalTab === 'general' ? 'block' : 'hidden md:block'}`}>
                    <div className="flex items-center gap-2 mb-4">
                      <SearchCode className="w-4 h-4 text-zinc-400 dark:text-zinc-500" />
                      <h4 className="font-semibold text-zinc-900 dark:text-zinc-100 text-sm">Medidas Disponibles</h4>
                    </div>
                    <div className="flex flex-col gap-2">
                      {product.variantes.map((variant, idx) => (
                        <button
                          key={idx}
                          onClick={() => setSelectedVariantIndex(idx)}
                          className={`flex items-center justify-between p-3.5 sm:p-4 rounded-xl sm:rounded-2xl border-2 transition-all group ${
                            selectedVariantIndex === idx
                              ? "border-indigo-600 dark:border-indigo-500 bg-indigo-50/50 dark:bg-indigo-500/10"
                              : "border-zinc-100 dark:border-zinc-800/80 bg-white dark:bg-zinc-900 hover:border-indigo-200 dark:hover:border-indigo-800/50 hover:bg-zinc-50 dark:hover:bg-zinc-800"
                          }`}
                        >
                          <div className="flex flex-col items-start gap-1">
                            <span className={`font-bold text-sm sm:text-base ${
                              selectedVariantIndex === idx 
                                ? "text-indigo-900 dark:text-indigo-300" 
                                : "text-zinc-700 dark:text-zinc-300 group-hover:text-zinc-900 dark:group-hover:text-zinc-100"
                            }`}>
                              {formatVariantSize(variant.tamaño, product, variant.sku || "")}
                            </span>
                            <span className="text-[11px] sm:text-xs font-medium text-zinc-400 dark:text-zinc-500">
                              SKU: {variant.sku || "N/A"}
                            </span>
                          </div>
                          <div className={`font-black text-sm sm:text-base ${
                            selectedVariantIndex === idx 
                              ? "text-indigo-600 dark:text-indigo-400" 
                              : "text-zinc-500 dark:text-zinc-400"
                          }`}>
                            ${Number(variant.precio_actual).toFixed(2)}
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div className={`bg-zinc-50 dark:bg-zinc-800/60 rounded-[24px] p-5 border border-zinc-100 dark:border-zinc-700/50 shadow-sm mt-4 ${activeModalTab === 'general' ? 'block' : 'hidden md:block'}`}>
                    <p className="text-zinc-500 dark:text-zinc-400 text-sm italic text-center py-4">No hay medidas disponibles.</p>
                  </div>
                )}

              {/* Contenido Sugerencias */}
              {suggestedProducts.length > 0 && (
                <div className="mt-8 border-t border-zinc-100 dark:border-zinc-800 pt-6">
                  <h4 className="font-semibold text-zinc-900 dark:text-zinc-100 mb-4 px-1">Productos Relacionados</h4>
                   <div className="grid grid-cols-2 sm:grid-cols-2 gap-3 sm:gap-4 pb-4">
                      {suggestedProducts.map(sugProduct => (
                        <div 
                          key={sugProduct.id}
                          className="bg-white dark:bg-zinc-900 rounded-2xl p-3 border border-zinc-100 dark:border-zinc-800/80 shadow-sm cursor-pointer hover:shadow-md hover:border-indigo-100 dark:hover:border-indigo-900/50 transition-all flex flex-col h-full group"
                          onClick={() => onOpenProduct(sugProduct)}
                        >
                          <div className="relative aspect-square rounded-xl overflow-hidden mb-3 bg-zinc-50 dark:bg-zinc-800 shrink-0">
                            {sugProduct.images && sugProduct.images.length > 0 ? (
                              <ImageWithSkeleton
                                src={getOptimizedImageUrl(sugProduct.images[0], 200)}
                                alt={sugProduct.title}
                                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                                loading="lazy"
                              />
                            ) : (
                              <div className="w-full h-full flex items-center justify-center text-zinc-300 dark:text-zinc-600">
                                <SearchCode className="w-8 h-8 opacity-20" />
                              </div>
                            )}
                          </div>
                          <div className="flex flex-col flex-1">
                            <h4 className="font-bold text-xs text-zinc-800 dark:text-zinc-200 line-clamp-2 leading-tight mb-2 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors"
                                dangerouslySetInnerHTML={{ __html: highlightMatchingWords(sugProduct.title, product.title) }}
                            />
                            
                            <div className="mt-auto pt-2 flex items-center justify-between border-t border-zinc-50 dark:border-zinc-800">
                              <span className="font-black text-sm text-zinc-900 dark:text-white">
                                {sugProduct.variantes && sugProduct.variantes.length > 0 
                                  ? `$${Number(sugProduct.variantes[0].precio_actual).toFixed(2)}`
                                  : 'N/A'
                                }
                              </span>
                              <div className="w-6 h-6 rounded-full bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center text-zinc-400 dark:text-zinc-500 group-hover:bg-indigo-50 dark:group-hover:bg-indigo-900/30 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                                <ArrowRight className="w-3 h-3" />
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                   </div>
                </div>
              )}

              </div>

              {/* Contenido Descripción */}
              {product.body_html && (
                <div className={activeModalTab === 'info' ? 'block' : 'hidden'}>
                  <div className="bg-white dark:bg-[#111111] rounded-[24px] p-5 sm:p-6 border border-zinc-100 dark:border-zinc-800/60 shadow-sm prose prose-sm sm:prose-base dark:prose-invert prose-zinc max-w-none text-zinc-600 dark:text-zinc-300 leading-relaxed font-sans prose-headings:font-semibold prose-headings:text-zinc-800 dark:prose-headings:text-zinc-200">
                    <div dangerouslySetInnerHTML={{ __html: product.body_html }} />
                  </div>
                </div>
              )}
              
              {/* Contenido Tiendas */}
              <div className={activeModalTab === 'tiendas' ? 'block' : 'hidden'}>
                <div className="bg-white dark:bg-[#111111] rounded-[24px] p-5 sm:p-6 border border-zinc-100 dark:border-zinc-800/60 shadow-sm flex flex-col h-full min-h-[300px]">
                  <div className="flex items-center gap-2 mb-4">
                    <MapPin className="w-5 h-5 text-indigo-500" />
                    <h4 className="font-semibold text-zinc-900 dark:text-zinc-100">Disponibilidad en Tiendas</h4>
                  </div>
                  
                  {isLoadingPickup ? (
                    <div className="flex-1 flex flex-col items-center justify-center p-8">
                      <Loader2 className="w-8 h-8 text-indigo-600 animate-spin mb-4" />
                      <p className="text-sm font-medium text-zinc-500">Consultando inventario en sucursales locales...</p>
                      <p className="text-xs text-zinc-400 mt-2 text-center max-w-xs">Esto puede tardar unos segundos mientras conectamos con el sistema de inventario.</p>
                    </div>
                  ) : pickupLocations.length > 0 ? (
                    <div className="flex-1 overflow-y-auto pr-2 custom-scrollbar flex flex-col gap-3">
                      {pickupLocations.map((loc, i) => (
                        <div key={i} className={`p-4 rounded-xl border flex flex-col gap-2 transition-colors ${loc.isQueretaro ? 'bg-indigo-50/50 dark:bg-zinc-900 border-indigo-100 dark:border-indigo-500/30' : 'bg-zinc-50 dark:bg-zinc-900/50 border-zinc-100 dark:border-zinc-800'}`}>
                          <div className="flex items-start gap-4">
                             <h5 className={`font-bold text-sm uppercase tracking-wider ${loc.isQueretaro ? 'text-indigo-900 dark:text-white' : 'text-zinc-900 dark:text-white'}`}>{loc.name}</h5>
                             {loc.isQueretaro && <span className="text-[10px] uppercase font-bold tracking-wider bg-indigo-100 dark:bg-indigo-600/30 text-indigo-700 dark:text-indigo-400 px-2.5 py-0.5 rounded-full shrink-0">QRO</span>}
                          </div>
                          
                          {loc.pickupTime && (
                             <div className="flex items-center gap-1.5 text-sm font-semibold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-900/30 w-fit px-3 py-1 rounded-full mt-1 mb-1">
                               <Check className="w-4 h-4" /> {loc.pickupTime}
                             </div>
                          )}
                          
                          {loc.address && (
                            <p className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed mt-1 flex items-start gap-1.5">
                              <Store className="w-4 h-4 shrink-0 mt-0.5" />
                              <span className="uppercase">{loc.address}</span>
                            </p>
                          )}
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="flex-1 flex flex-col items-center justify-center text-center p-6 bg-zinc-50 dark:bg-zinc-900/50 rounded-2xl border border-zinc-100 dark:border-zinc-800">
                      <div className="w-16 h-16 bg-white dark:bg-zinc-800 rounded-full flex items-center justify-center shadow-sm mb-4">
                        <SearchCode className="w-8 h-8 text-zinc-400 dark:text-zinc-500" />
                      </div>
                      <h5 className="font-bold text-zinc-900 dark:text-white mb-2">No se encontró información</h5>
                      <p className="text-sm text-zinc-500 dark:text-zinc-400 mb-6 max-w-xs mx-auto">
                        No pudimos obtener el inventario de esta variante en sucursales en este momento.
                      </p>
                      <a 
                        href={`https://wa.me/?text=${encodeURIComponent(`Hola, quisiera saber si tienen disponible el producto "${product.title}" (${product.variantes?.[selectedVariantIndex]?.sku || ''})`)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="bg-[#25D366] hover:bg-[#20bd5a] text-white px-6 py-2.5 rounded-xl font-bold flex items-center gap-2 transition-colors shadow-sm shadow-[#25D366]/20"
                      >
                        <Share2 className="w-4 h-4" /> Consultar por WhatsApp
                      </a>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Fab Menus */}
            <div className="fixed bottom-4 right-4 md:absolute md:bottom-5 md:right-5 z-[60]">
              <AnimatePresence>
                {isProductFabOpen && (
                  <>
                    {/* Backdrop */}
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="fixed inset-0 z-40 bg-black/5 dark:bg-black/20 rounded-2xl sm:rounded-3xl"
                      onClick={() => setIsProductFabOpen(false)}
                    />
                    
                    {/* Cotizar / Add to quote */}
                    <motion.button
                      initial={{ opacity: 0, x: 0, y: 0, scale: 0.5 }}
                      animate={{ opacity: 1, x: 0, y: -100, scale: 1 }}
                      exit={{ opacity: 0, x: 0, y: 0, scale: 0.5 }}
                      transition={{ type: "spring", stiffness: 260, damping: 20, delay: 0.0 }}
                      className="absolute bottom-1 right-1 z-50 flex items-center justify-center w-12 h-12 rounded-full shadow-lg bg-indigo-600 text-white hover:bg-indigo-700 transition-colors"
                      onClick={(e) => {
                        const currentVariant = product.variantes && product.variantes.length > 0 ? product.variantes[selectedVariantIndex] : undefined;
                        addToQuote(product, currentVariant, e);
                        setIsProductFabOpen(false);
                      }}
                      title="Cotizar"
                    >
                      <Plus className="w-5 h-5" />
                    </motion.button>

                    {/* WhatsApp */}
                    <motion.button
                      initial={{ opacity: 0, x: 0, y: 0, scale: 0.5 }}
                      animate={{ opacity: 1, x: -100, y: 0, scale: 1 }}
                      exit={{ opacity: 0, x: 0, y: 0, scale: 0.5 }}
                      transition={{ type: "spring", stiffness: 260, damping: 20, delay: 0.15 }}
                      className="absolute bottom-1 right-1 z-50 flex items-center justify-center w-12 h-12 rounded-full shadow-lg bg-[#25D366] text-white hover:bg-[#20bd5a] transition-colors"
                      onClick={(e) => {
                        const currentVariant = product.variantes && product.variantes.length > 0 ? product.variantes[selectedVariantIndex] : undefined;
                        shareProductWhatsApp(product, currentVariant, e);
                        setIsProductFabOpen(false);
                      }}
                      title="WhatsApp"
                    >
                      <Share2 className="w-5 h-5" />
                    </motion.button>

                    {/* Descargar Imagen */}
                    <motion.button
                      initial={{ opacity: 0, x: 0, y: 0, scale: 0.5 }}
                      animate={{ opacity: 1, x: -50, y: -87, scale: 1 }}
                      exit={{ opacity: 0, x: 0, y: 0, scale: 0.5 }}
                      transition={{ type: "spring", stiffness: 260, damping: 20, delay: 0.05 }}
                      className="absolute bottom-1 right-1 z-50 flex items-center justify-center w-12 h-12 rounded-full shadow-lg bg-white dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 border border-zinc-200 dark:border-zinc-700 hover:bg-zinc-50 dark:hover:bg-zinc-700 transition-colors"
                      onClick={() => {
                        if (product.images) {
                          downloadImage(
                            product.images[currentImageIndex],
                            `${product.sku || product.id}_imagen_${currentImageIndex + 1}.jpg`
                          );
                        }
                        setIsProductFabOpen(false);
                      }}
                      title="Descargar Imagen"
                    >
                      <Download className="w-5 h-5" />
                    </motion.button>

                    {/* Descargar ZIP */}
                    <motion.a
                      href={`/api/products/${product.id}/download`}
                      initial={{ opacity: 0, x: 0, y: 0, scale: 0.5 }}
                      animate={{ opacity: 1, x: -87, y: -50, scale: 1 }}
                      exit={{ opacity: 0, x: 0, y: 0, scale: 0.5 }}
                      transition={{ type: "spring", stiffness: 260, damping: 20, delay: 0.1 }}
                      className="absolute bottom-1 right-1 z-50 flex items-center justify-center w-12 h-12 rounded-full shadow-lg bg-white dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 border border-zinc-200 dark:border-zinc-700 hover:bg-zinc-50 dark:hover:bg-zinc-700 transition-colors"
                      onClick={() => setIsProductFabOpen(false)}
                      title="Descargar ZIP"
                    >
                      <FileArchive className="w-5 h-5" />
                    </motion.a>
                  </>
                )}
              </AnimatePresence>

              <button
                onClick={() => setIsProductFabOpen(!isProductFabOpen)}
                className={`relative z-50 flex items-center justify-center gap-2 shadow-xl transition-all duration-300 ${
                  isProductFabOpen 
                    ? "w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-zinc-800 dark:bg-zinc-200 text-white dark:text-black rotate-45 scale-90" 
                    : "h-14 sm:h-16 px-6 rounded-full bg-indigo-600 text-white hover:scale-105 hover:shadow-indigo-500/30"
                }`}
              >
                {isProductFabOpen ? (
                  <Plus className="w-6 h-6 sm:w-7 sm:h-7 shrink-0" />
                ) : (
                  <>
                    <div className="relative shrink-0">
                      <ShoppingBag className="w-5 h-5 sm:w-6 sm:h-6" />
                      <Plus className="w-3 h-3 absolute -bottom-1 -right-1 stroke-[4]" />
                    </div>
                    <span className="font-bold text-sm sm:text-base">Acciones</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
