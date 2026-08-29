import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, FileText, ShoppingCart, Minus, Plus, Trash2, Send, Check, Copy } from 'lucide-react';
import { getOptimizedImageUrl } from '../utils/image';
import { vibrate } from '../utils/haptics';
import { useQuote } from '../context/QuoteContext';

export const QuoteDrawer: React.FC = () => {
  const {
    quoteItems,
    isQuoteOpen,
    setIsQuoteOpen,
    updateQuoteQuantity,
    removeQuoteItem,
    clearQuote,
    quoteTotalAmount,
    quoteTotalCount
  } = useQuote();

  const [copied, setCopied] = useState(false);
  const [successAction, setSuccessAction] = useState<'whatsapp' | 'pdf' | null>(null);
  const [isGeneratingPDF, setIsGeneratingPDF] = useState(false);
  const [loadedImages, setLoadedImages] = useState<Record<string, boolean>>({});

  const handleCopy = () => {
    const text = quoteItems.map(i => `- ${i.quantity}x ${i.title} ${i.variantTitle ? `(${i.variantTitle})` : ''} - ${(i.price * i.quantity).toFixed(2)}`).join('\n');
    const fullText = `Hola, me gustaría cotizar los siguientes productos:\n\n${text}\n\nTotal: ${quoteTotalAmount.toFixed(2)} MXN`;
    
    navigator.clipboard.writeText(fullText).then(() => {
      setCopied(true);
      vibrate(50);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  const handleSendWhatsApp = () => {
    const text = quoteItems.map(i => `- ${i.quantity}x ${i.title} ${i.variantTitle ? `(${i.variantTitle})` : ''} - ${(i.price * i.quantity).toFixed(2)}`).join('\n');
    const fullText = `Hola, me gustaría cotizar los siguientes productos:\n\n${text}\n\nTotal: ${quoteTotalAmount.toFixed(2)} MXN`;
    window.open(`https://wa.me/?text=${encodeURIComponent(fullText)}`, '_blank');
    
    setSuccessAction("whatsapp");
    vibrate([50, 100, 50]);
    setTimeout(() => setSuccessAction(null), 1000);
  };

  const handleSendPDF = async () => {
    setIsGeneratingPDF(true);
    
    try {
      const { jsPDF } = await import('jspdf');
      const doc = new jsPDF({ orientation: 'portrait', unit: 'pt', format: 'a4' });
      
      const pageWidth = doc.internal.pageSize.getWidth();
      const pageHeight = doc.internal.pageSize.getHeight();
      let y = 60;
      
      // Header Background
      doc.setFillColor(249, 250, 251); 
      doc.rect(0, 0, pageWidth, pageHeight, 'F');
      
      doc.setFillColor(24, 24, 27); // Zinc 900
      doc.rect(0, 0, pageWidth, 120, 'F');
      
      // Gold Accent
      doc.setFillColor(212, 175, 55); 
      doc.rect(0, 120, pageWidth, 4, 'F');
      
      doc.setTextColor(255, 255, 255);
      doc.setFontSize(28);
      doc.setFont("helvetica", "bold");
      doc.text('COTIZACIÓN', 40, 70);
      
      const today = new Date().toLocaleDateString('es-MX', { year: 'numeric', month: 'long', day: 'numeric' });
      doc.setFontSize(10);
      doc.setFont("helvetica", "normal");
      doc.text(`FECHA: ${today.toUpperCase()}`, 40, 95);
      
      y = 160;
      
      // Table Header
      doc.setFillColor(243, 244, 246);
      doc.rect(40, y, pageWidth - 80, 30, 'F');
      
      doc.setTextColor(100, 116, 139);
      doc.setFontSize(10);
      doc.setFont("helvetica", "bold");
      doc.text('CANT', 50, y + 20);
      doc.text('PRODUCTO', 100, y + 20);
      doc.text('PRECIO', pageWidth - 140, y + 20);
      doc.text('SUBTOTAL', pageWidth - 50, y + 20, { align: 'right' });
      
      y += 50;
      
      doc.setTextColor(51, 65, 85);
      doc.setFontSize(11);
      doc.setFont("helvetica", "normal");
      
      quoteItems.forEach(item => {
        if (y > pageHeight - 100) {
          doc.addPage();
          doc.setFillColor(249, 250, 251); 
          doc.rect(0, 0, pageWidth, pageHeight, 'F');
          y = 60;
        }
        
        const title = `${item.title}`;
        const variantText = item.variantTitle ? `Talla/Variante: ${item.variantTitle}` : '';
        
        doc.setFont("helvetica", "bold");
        doc.text(`${item.quantity}`, 55, y);
        
        doc.setFont("helvetica", "bold");
        doc.text(title, 100, y);
        
        if (variantText) {
            doc.setFont("helvetica", "normal");
            doc.setFontSize(9);
            doc.setTextColor(148, 163, 184);
            doc.text(variantText, 100, y + 14);
            doc.setFontSize(11);
            doc.setTextColor(51, 65, 85);
        }
        
        doc.setFont("helvetica", "normal");
        doc.text(`${item.price.toFixed(2)}`, pageWidth - 140, y);
        
        doc.setFont("helvetica", "bold");
        doc.text(`${(item.price * item.quantity).toFixed(2)}`, pageWidth - 50, y, { align: 'right' });
        
        y += 30;
        
        // Separator
        doc.setDrawColor(226, 232, 240);
        doc.setLineWidth(1);
        doc.line(40, y - 10, pageWidth - 40, y - 10);
      });
      
      y += 20;
      
      if (y > pageHeight - 120) {
          doc.addPage();
          doc.setFillColor(249, 250, 251); 
          doc.rect(0, 0, pageWidth, pageHeight, 'F');
          y = 60;
      }
      
      doc.setFillColor(24, 24, 27); // Zinc 900
      doc.roundedRect(pageWidth - 280, y, 240, 50, 8, 8, 'F');
      
      doc.setTextColor(255, 255, 255);
      doc.setFontSize(12);
      doc.setFont("helvetica", "normal");
      doc.text('TOTAL EST.', pageWidth - 260, y + 30);
      
      doc.setFontSize(16);
      doc.setFont("helvetica", "bold");
      doc.text(`$${quoteTotalAmount.toFixed(2)}`, pageWidth - 60, y + 30, { align: 'right' });
      
      doc.save(`Cotizacion_${today.replace(/ /g, '_')}.pdf`);
    } catch (e) {
      console.error(e);
    }
    
    setIsGeneratingPDF(false);
    setSuccessAction("pdf");
    vibrate([50, 100, 50]);
    setTimeout(() => setSuccessAction(null), 1000);
  };

  const handleRemove = (id: string) => {
    vibrate(50);
    removeQuoteItem(id);
  };

  const handleUpdateQuantity = (id: string, delta: number) => {
    vibrate(30);
    updateQuoteQuantity(id, delta);
  };

  const handleClearQuote = () => {
    vibrate([50, 50, 50]);
    clearQuote();
  };

  return (
    <AnimatePresence>
      {isQuoteOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/40 backdrop-blur-sm"
            onClick={() => setIsQuoteOpen(false)}
          />
          <motion.div
            initial={{ x: '100%', opacity: 0.5 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: '100%', opacity: 0.5 }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="relative w-full max-w-md bg-zinc-50 dark:bg-black h-full shadow-2xl flex flex-col will-change-transform"
          >
            <div className="flex items-center justify-between p-5 bg-white dark:bg-[#111111] border-b border-zinc-200 dark:border-zinc-800 shrink-0">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-indigo-50 dark:bg-indigo-900/30 rounded-full flex items-center justify-center text-indigo-600 dark:text-indigo-400">
                  <FileText className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-lg font-bold text-zinc-900 dark:text-white leading-none mb-1">Cotización</h2>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400 font-medium">
                    {quoteTotalCount} {quoteTotalCount === 1 ? 'producto' : 'productos'} agregados
                  </p>
                </div>
              </div>
              <button
                onClick={() => setIsQuoteOpen(false)}
                className="p-2.5 text-zinc-400 hover:text-zinc-900 dark:hover:text-white bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-700 rounded-full transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-grow overflow-y-auto p-4 sm:p-5 space-y-3 custom-scrollbar">
              {quoteItems.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-zinc-400 dark:text-zinc-600 space-y-4 px-8 text-center min-h-[300px]">
                  <div className="w-20 h-20 bg-zinc-100 dark:bg-zinc-900 rounded-full flex items-center justify-center mb-2">
                    <ShoppingCart className="w-10 h-10 text-zinc-300 dark:text-zinc-700" strokeWidth={1.5} />
                  </div>
                  <p className="text-base text-zinc-500 dark:text-zinc-400 font-medium">Tu lista está vacía</p>
                  <p className="text-sm text-zinc-400 dark:text-zinc-500">Agrega productos para armar tu cotización y compartirla fácilmente.</p>
                  <button
                    onClick={() => setIsQuoteOpen(false)}
                    className="mt-6 px-6 py-2.5 bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 font-semibold text-sm rounded-xl hover:bg-indigo-100 dark:hover:bg-indigo-900/50 transition-colors"
                  >
                    Explorar Productos
                  </button>
                </div>
              ) : (
                quoteItems.map((item) => (
                  <div key={item.id} className="relative overflow-hidden rounded-xl">
                    <div className="absolute right-0 top-0 bottom-0 w-[70px] flex items-center justify-center text-white">
                      <Trash2 className="w-5 h-5" />
                    </div>
                    <motion.div
                      drag="x"
                      dragConstraints={{ left: -70, right: 0 }}
                      dragElastic={0.1}
                      onDragEnd={(_, info) => {
                        if (info.offset.x < -40) {
                          handleRemove(item.id);
                        }
                      }}
                      className="bg-white dark:bg-[#111111] p-3 rounded-xl border border-zinc-200 dark:border-zinc-800 shadow-sm flex gap-3 items-center relative z-10 w-full"
                    >
                      <div className="relative w-16 h-16 bg-zinc-100 dark:bg-zinc-800 rounded-lg overflow-hidden shrink-0 border border-zinc-200 dark:border-zinc-700">
                        {item.image ? (
                          <>
                            {!loadedImages[item.id] && (
                              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 dark:via-white/10 to-transparent -translate-x-full animate-[shimmer_1.5s_infinite] shimmer-bg" />
                            )}
                            <img 
                              src={getOptimizedImageUrl(item.image, 150)} 
                              alt={item.title} 
                              onLoad={() => setLoadedImages(prev => ({...prev, [item.id]: true}))}
                              className={`w-full h-full object-cover transition-opacity duration-300 ${loadedImages[item.id] ? 'opacity-100' : 'opacity-0'}`}
                              referrerPolicy="no-referrer"
                            />
                          </>
                        ) : (
                          <div className="w-full h-full flex items-center justify-center text-[10px] text-zinc-400">Sin foto</div>
                        )}
                      </div>
                      <div className="flex-grow min-w-0 pointer-events-none">
                        <h4 className="font-semibold text-xs sm:text-sm text-zinc-900 dark:text-white truncate leading-snug">{item.title}</h4>
                        {item.variantTitle && (
                          <p className="text-[11px] text-zinc-500 dark:text-zinc-400 font-medium truncate mt-0.5">{item.variantTitle}</p>
                        )}
                        <p className="text-[10px] text-zinc-400 font-medium mt-0.5">SKU: {item.sku || "N/A"}</p>
                        <p className="font-bold text-xs sm:text-sm text-zinc-900 dark:text-white mt-1">
                          ${(item.price * item.quantity).toFixed(2)}{" "}
                          <span className="text-[10px] font-normal text-zinc-500 ml-1">(${item.price.toFixed(2)} c/u)</span>
                        </p>
                      </div>
                      <div className="flex flex-col items-end gap-1 shrink-0">
                        <div className="flex items-center gap-1 bg-zinc-100 dark:bg-zinc-800 p-1 rounded-lg border border-zinc-200 dark:border-zinc-700">
                          <button
                            onClick={() => handleUpdateQuantity(item.id, -1)}
                            className="p-1 hover:bg-white dark:hover:bg-zinc-700 rounded transition-colors text-zinc-700 dark:text-zinc-300 shadow-sm"
                            title="Restar uno"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="w-5 text-center text-xs font-bold text-zinc-800 dark:text-zinc-100 pointer-events-none">{item.quantity}</span>
                          <button
                            onClick={() => handleUpdateQuantity(item.id, 1)}
                            className="p-1 hover:bg-white dark:hover:bg-zinc-700 rounded transition-colors text-zinc-700 dark:text-zinc-300 shadow-sm"
                            title="Sumar uno"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                        <button
                          onClick={() => handleRemove(item.id)}
                          className="text-zinc-400 hover:text-red-500 dark:hover:text-red-400 p-1.5 rounded-lg hover:bg-red-50 dark:hover:bg-red-950/30 transition-colors hidden sm:flex items-center gap-0.5"
                          title="Eliminar producto"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </motion.div>
                  </div>
                ))
              )}
            </div>

            {quoteItems.length > 0 && (
              <div className="p-5 bg-white dark:bg-[#111111] border-t border-zinc-200 dark:border-zinc-800 space-y-4 shrink-0 shadow-[0_-10px_30px_-15px_rgba(0,0,0,0.1)]">
                <div className="flex justify-between items-baseline">
                  <span className="text-sm text-zinc-500 dark:text-zinc-400 font-medium">Subtotal Estimado:</span>
                  <span className="text-xl font-bold text-zinc-900 dark:text-white tracking-tight">${quoteTotalAmount.toFixed(2)} MXN</span>
                </div>
                
                <div className="grid grid-cols-1 gap-2">
                  <button
                    onClick={handleSendWhatsApp}
                    className={`w-full flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#20bd5a] text-white py-3 px-4 rounded-xl font-bold text-sm shadow-sm transition-all active:scale-[0.98] ${successAction === 'whatsapp' ? 'animate-success-pulse' : ''}`}
                  >
                    <Send className="w-4 h-4" />
                    Enviar Cotización por WhatsApp
                  </button>
                  
                  <button
                    onClick={handleSendPDF}
                    disabled={isGeneratingPDF}
                    className={`w-full flex items-center justify-center gap-2 ${
                      isGeneratingPDF 
                        ? "bg-zinc-800 dark:bg-zinc-200 text-white dark:text-zinc-900 opacity-70" 
                        : "bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 hover:bg-zinc-800 dark:hover:bg-zinc-100"
                    } py-3 px-4 rounded-xl font-bold text-sm shadow-sm transition-all active:scale-[0.98] ${successAction === 'pdf' ? 'animate-success-pulse-indigo' : ''}`}
                  >
                    <Send className="w-4 h-4" />
                    {isGeneratingPDF ? "Generando PDF..." : "Enviar PDF"}
                  </button>
                  
                  <div className="flex gap-2">
                    <button
                      onClick={handleCopy}
                      className="flex-1 flex items-center justify-center gap-2 bg-white dark:bg-[#111111] hover:bg-zinc-50 dark:hover:bg-zinc-900 text-zinc-700 dark:text-zinc-300 py-2.5 px-3 rounded-xl font-medium text-xs sm:text-sm transition-colors border border-zinc-200 dark:border-zinc-800"
                    >
                      {copied ? (
                        <>
                          <Check className="w-4 h-4 text-[#25D366]" /> ¡Copiado!
                        </>
                      ) : (
                        <>
                          <Copy className="w-4 h-4 text-zinc-400" /> Copiar Texto
                        </>
                      )}
                    </button>
                    <button
                      onClick={handleClearQuote}
                      className="px-4 py-2.5 bg-white dark:bg-[#111111] hover:bg-red-50 dark:hover:bg-red-950/30 text-red-600 dark:text-red-500 rounded-xl font-medium text-xs sm:text-sm transition-colors border border-zinc-200 dark:border-zinc-800 hover:border-red-200 dark:hover:border-red-900/50 flex items-center gap-1.5"
                      title="Vaciar toda la lista"
                    >
                      <Trash2 className="w-4 h-4" /> Vaciar
                    </button>
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
