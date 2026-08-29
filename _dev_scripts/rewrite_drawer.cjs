const fs = require('fs');

const content = `import React, { useState } from "react";
import { X, Trash2, Copy, Check, FileText, ShoppingCart, Send, Plus, Minus } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { getOptimizedImageUrl } from "../utils/images";

export interface QuoteItem {
  id: string; // usually product.id + variant.sku
  productId: string;
  sku?: string;
  title: string;
  variantTitle?: string;
  price: number;
  quantity: number;
  image?: string;
}

interface QuoteDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: QuoteItem[];
  onRemoveItem: (id: string) => void;
  onUpdateQuantity: (id: string, delta: number) => void;
  onClearQuote: () => void;
  isGeneratingPDF?: boolean;
}

export function QuoteDrawer({
  isOpen,
  onClose,
  items,
  onRemoveItem,
  onUpdateQuantity,
  onClearQuote,
  isGeneratingPDF
}: QuoteDrawerProps) {
  const [copied, setCopied] = useState(false);

  const totalAmount = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const totalItemsCount = items.reduce((sum, item) => sum + item.quantity, 0);

  const generateQuoteText = () => {
    let text = "*MI COTIZACIÓN*\\n\\n";
    items.forEach(item => {
      text += \`• \${item.title}\`;
      if (item.variantTitle) text += \` (\${item.variantTitle})\`;
      text += \`\\n  SKU: \${item.sku || 'N/A'}\`;
      text += \`\\n  Cantidad: \${item.quantity} x $\${item.price.toFixed(2)}\`;
      text += \`\\n  Subtotal: $\${(item.quantity * item.price).toFixed(2)}\\n\\n\`;
    });
    text += \`*TOTAL ESTIMADO: $\${totalAmount.toFixed(2)} MXN*\`;
    return text;
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(generateQuoteText());
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Error al copiar", err);
    }
  };

  const handleSendWhatsApp = () => {
    const text = generateQuoteText();
    const url = \`https://wa.me/?text=\${encodeURIComponent(text)}\`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const handleSendPDF = () => {
    window.dispatchEvent(new CustomEvent('generate-quote-pdf'));
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="absolute inset-0 bg-black/90 md:bg-black/60 md:backdrop-blur-sm"
            onClick={onClose}
          />
          
          <motion.div 
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="relative bg-white dark:bg-gray-800 w-full max-w-md h-full flex flex-col shadow-2xl overflow-hidden border-l border-transparent dark:border-gray-700"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-4 bg-indigo-600 dark:bg-indigo-700 text-white flex justify-between items-center shrink-0">
              <div className="flex items-center gap-2">
                <FileText className="w-5 h-5" />
                <div>
                  <h2 className="font-bold text-base leading-tight">Lista de Cotización</h2>
                  <p className="text-xs text-indigo-100">{totalItemsCount} {totalItemsCount === 1 ? 'producto' : 'productos'}</p>
                </div>
              </div>
              <button
                onClick={onClose}
                className="p-1.5 hover:bg-white/10 rounded-full transition-colors text-white"
                aria-label="Cerrar cotización"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-grow overflow-y-auto p-4 space-y-3 bg-gray-50 dark:bg-gray-900">
              {items.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-64 text-center text-gray-500 dark:text-gray-400">
                  <ShoppingCart className="w-12 h-12 text-gray-300 dark:text-gray-600 mb-3" />
                  <p className="font-medium text-gray-800 dark:text-gray-300 text-sm">Tu cotización está vacía</p>
                  <p className="text-xs text-gray-400 dark:text-gray-500 max-w-xs mt-1">
                    Agrega productos haciendo clic en el botón "+ Cotización" en cualquier producto.
                  </p>
                </div>
              ) : (
                items.map((item) => (
                  <div 
                    key={item.id} 
                    className="bg-white dark:bg-gray-800 p-3 rounded-xl border border-gray-200 dark:border-gray-700 shadow-2xs flex gap-3 items-center"
                  >
                    <div className="w-16 h-16 bg-gray-100 dark:bg-gray-700 rounded-lg overflow-hidden shrink-0 border border-gray-100 dark:border-gray-600">
                      {item.image ? (
                        <img 
                          src={getOptimizedImageUrl(item.image, 150)} 
                          alt={item.title} 
                          className="w-full h-full object-cover" 
                          referrerPolicy="no-referrer"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-[10px] text-gray-400 dark:text-gray-500">Sin foto</div>
                      )}
                    </div>

                    <div className="flex-grow min-w-0">
                      <h4 className="font-semibold text-xs text-gray-900 dark:text-white truncate leading-snug">{item.title}</h4>
                      {item.variantTitle && (
                        <p className="text-[11px] text-indigo-600 dark:text-indigo-400 font-medium truncate">{item.variantTitle}</p>
                      )}
                      <p className="text-[10px] text-gray-400 dark:text-gray-500">SKU: {item.sku || "N/A"}</p>
                      <p className="font-bold text-xs text-gray-900 dark:text-gray-100 mt-0.5">
                        \${(item.price * item.quantity).toFixed(2)}{" "}
                        <span className="text-[10px] font-normal text-gray-500 dark:text-gray-400">(\${item.price.toFixed(2)} c/u)</span>
                      </p>
                    </div>

                    <div className="flex flex-col items-end gap-1 shrink-0">
                      <div className="flex items-center gap-1 bg-gray-100 dark:bg-gray-700 p-1 rounded-lg border border-gray-200 dark:border-gray-600">
                        <button
                          onClick={() => onUpdateQuantity(item.id, -1)}
                          className="p-1 hover:bg-white dark:hover:bg-gray-600 rounded transition-colors text-gray-700 dark:text-gray-300"
                          title="Restar uno"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="w-5 text-center text-xs font-bold text-gray-800 dark:text-gray-100">{item.quantity}</span>
                        <button
                          onClick={() => onUpdateQuantity(item.id, 1)}
                          className="p-1 hover:bg-white dark:hover:bg-gray-600 rounded transition-colors text-gray-700 dark:text-gray-300"
                          title="Sumar uno"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                      <button
                        onClick={() => onRemoveItem(item.id)}
                        className="text-red-500 dark:text-red-400 hover:text-red-700 dark:hover:text-red-300 p-1 text-[11px] flex items-center gap-0.5"
                        title="Eliminar producto"
                      >
                        <Trash2 className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>

            {items.length > 0 && (
              <div className="p-4 bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 space-y-3 shrink-0 shadow-lg">
                <div className="flex justify-between items-baseline">
                  <span className="text-xs text-gray-500 dark:text-gray-400 font-medium">Subtotal Estimado:</span>
                  <span className="text-xl font-bold text-indigo-600 dark:text-indigo-400">\${totalAmount.toFixed(2)} MXN</span>
                </div>
                <div className="grid grid-cols-1 gap-2">
                  <button
                    onClick={handleSendWhatsApp}
                    className="w-full flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white py-2.5 px-4 rounded-xl font-semibold text-xs sm:text-sm shadow-sm transition-colors"
                  >
                    <Send className="w-4 h-4" />
                    Enviar Cotización por WhatsApp
                  </button>
                  <button
                    onClick={handleSendPDF}
                    disabled={isGeneratingPDF}
                    className={\`w-full flex items-center justify-center gap-2 \${
                      isGeneratingPDF ? "bg-indigo-400" : "bg-indigo-600 hover:bg-indigo-700"
                    } text-white py-2.5 px-4 rounded-xl font-semibold text-xs sm:text-sm shadow-sm transition-colors\`}
                  >
                    <Send className="w-4 h-4" />
                    {isGeneratingPDF ? "Generando PDF..." : "Enviar PDF"}
                  </button>
                  <div className="flex gap-2">
                    <button
                      onClick={handleCopy}
                      className="flex-1 flex items-center justify-center gap-1.5 bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 text-gray-800 dark:text-gray-200 py-2 px-3 rounded-xl font-medium text-xs transition-colors border border-gray-200 dark:border-gray-600"
                    >
                      {copied ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" /> ¡Copiado!
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5 text-gray-600 dark:text-gray-400" /> Copiar Texto
                        </>
                      )}
                    </button>
                    <button
                      onClick={onClearQuote}
                      className="px-3 py-2 bg-red-50 dark:bg-red-900/20 hover:bg-red-100 dark:hover:bg-red-900/40 text-red-600 dark:text-red-400 rounded-xl font-medium text-xs transition-colors border border-red-100 dark:border-red-900/50 flex items-center gap-1"
                      title="Vaciar toda la lista"
                    >
                      <Trash2 className="w-3.5 h-3.5" /> Vaciar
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
}
`;
fs.writeFileSync('src/components/QuoteDrawer.tsx', content);
