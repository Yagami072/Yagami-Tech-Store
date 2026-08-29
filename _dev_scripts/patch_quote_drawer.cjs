const fs = require('fs');

let code = `import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, FileText, ShoppingCart, Minus, Plus, Trash2, Send, Check, Copy } from 'lucide-react';
import { getOptimizedImageUrl } from '../utils/imageUtils';
import { vibrate } from '../utils/haptics';

export interface QuoteItem {
  id: string;
  productId: string;
  variantId?: string;
  title: string;
  variantTitle?: string;
  sku: string;
  price: number;
  quantity: number;
  image: string;
}

interface QuoteDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: QuoteItem[];
  onUpdateQuantity: (id: string, delta: number) => void;
  onRemoveItem: (id: string) => void;
  onClearQuote: () => void;
  onSendWhatsApp: () => void;
  onSendPDF: () => void;
  totalAmount: number;
  totalItemsCount: number;
}

export const QuoteDrawer: React.FC<QuoteDrawerProps> = ({
  isOpen,
  onClose,
  items,
  onUpdateQuantity,
  onRemoveItem,
  onClearQuote,
  onSendWhatsApp,
  onSendPDF,
  totalAmount,
  totalItemsCount
}) => {
  const [copied, setCopied] = useState(false);
  const [isGeneratingPDF, setIsGeneratingPDF] = useState(false);
  const [loadedImages, setLoadedImages] = useState<Record<string, boolean>>({});
  const [successAction, setSuccessAction] = useState<"whatsapp" | "pdf" | null>(null);

  const handleCopy = async () => {
    const text = items.map(item => \`- \${item.quantity}x \${item.title} \${item.variantTitle ? \`(\${item.variantTitle})\` : ''} - \$\${(item.price * item.quantity).toFixed(2)}\`).join('\\n');
    const fullText = \`Cotización:\\n\${text}\\n\\nTotal: \$\${totalAmount.toFixed(2)} MXN\`;
    await navigator.clipboard.writeText(fullText);
    setCopied(true);
    vibrate(50);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSendWhatsApp = () => {
    onSendWhatsApp();
    setSuccessAction("whatsapp");
    vibrate([50, 100, 50]);
    setTimeout(() => setSuccessAction(null), 1000);
  };

  const handleSendPDF = async () => {
    setIsGeneratingPDF(true);
    await onSendPDF();
    setIsGeneratingPDF(false);
    setSuccessAction("pdf");
    vibrate([50, 100, 50]);
    setTimeout(() => setSuccessAction(null), 1000);
  };

  const handleRemove = (id: string) => {
    vibrate(50);
    onRemoveItem(id);
  };

  const handleUpdateQuantity = (id: string, delta: number) => {
    vibrate(30);
    onUpdateQuantity(id, delta);
  };

  const handleClearQuote = () => {
    vibrate([50, 50, 50]);
    onClearQuote();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[60] flex">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={onClose}
          />
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="flex flex-col h-full bg-white dark:bg-[#111111] w-full max-w-md ml-auto shadow-2xl overflow-hidden border-l border-zinc-200 dark:border-zinc-800 relative z-10"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-5 bg-white dark:bg-[#111111] text-zinc-900 dark:text-white flex justify-between items-center shrink-0 border-b border-zinc-200 dark:border-zinc-800">
              <div className="flex items-center gap-2">
                <FileText className="w-5 h-5" />
                <div>
                  <h2 className="font-bold text-base leading-tight">Lista de Cotización</h2>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400 font-medium">{totalItemsCount} {totalItemsCount === 1 ? 'producto' : 'productos'}</p>
                </div>
              </div>
              <button
                onClick={onClose}
                className="p-1.5 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-full transition-colors text-zinc-500 dark:text-zinc-400"
                aria-label="Cerrar cotización"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-grow overflow-x-hidden overflow-y-auto p-4 sm:p-5 space-y-3 bg-zinc-50/50 dark:bg-[#0a0a0a]">
              {items.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-64 text-center text-zinc-500 dark:text-zinc-400">
                  <ShoppingCart className="w-12 h-12 text-zinc-300 dark:text-zinc-700 mb-4" />
                  <p className="font-medium text-zinc-900 dark:text-white text-sm">Tu cotización está vacía</p>
                  <p className="text-xs text-zinc-500 max-w-xs mt-2">
                    Agrega productos haciendo clic en el botón "+ Cotización" en cualquier producto.
                  </p>
                </div>
              ) : (
                items.map((item) => (
                  <div key={item.id} className="relative rounded-xl overflow-hidden bg-red-500 group touch-pan-y">
                    <div className="absolute right-0 top-0 bottom-0 w-[70px] flex items-center justify-center text-white">
                      <Trash2 className="w-5 h-5" />
                    </div>
                    <motion.div
                      drag="x"
                      dragConstraints={{ left: -70, right: 0 }}
                      dragElastic={0.1}
                      onDragEnd={(e, info) => {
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
                              className={\`w-full h-full object-cover transition-opacity duration-300 \${loadedImages[item.id] ? 'opacity-100' : 'opacity-0'}\`}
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
                          \${(item.price * item.quantity).toFixed(2)}{" "}
                          <span className="text-[10px] font-normal text-zinc-500 ml-1">(\${item.price.toFixed(2)} c/u)</span>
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

            {items.length > 0 && (
              <div className="p-5 bg-white dark:bg-[#111111] border-t border-zinc-200 dark:border-zinc-800 space-y-4 shrink-0 shadow-[0_-10px_30px_-15px_rgba(0,0,0,0.1)]">
                <div className="flex justify-between items-baseline">
                  <span className="text-sm text-zinc-500 dark:text-zinc-400 font-medium">Subtotal Estimado:</span>
                  <span className="text-xl font-bold text-zinc-900 dark:text-white tracking-tight">\${totalAmount.toFixed(2)} MXN</span>
                </div>
                
                <div className="grid grid-cols-1 gap-2">
                  <button
                    onClick={handleSendWhatsApp}
                    className={\`w-full flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#20bd5a] text-white py-3 px-4 rounded-xl font-bold text-sm shadow-sm transition-all active:scale-[0.98] \${successAction === 'whatsapp' ? 'animate-success-pulse' : ''}\`}
                  >
                    <Send className="w-4 h-4" />
                    Enviar Cotización por WhatsApp
                  </button>
                  
                  <button
                    onClick={handleSendPDF}
                    disabled={isGeneratingPDF}
                    className={\`w-full flex items-center justify-center gap-2 \${
                      isGeneratingPDF 
                        ? "bg-zinc-800 dark:bg-zinc-200 text-white dark:text-zinc-900 opacity-70" 
                        : "bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 hover:bg-zinc-800 dark:hover:bg-zinc-100"
                    } py-3 px-4 rounded-xl font-bold text-sm shadow-sm transition-all active:scale-[0.98] \${successAction === 'pdf' ? 'animate-success-pulse-indigo' : ''}\`}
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
`;

fs.writeFileSync('src/components/QuoteDrawer.tsx', code);
