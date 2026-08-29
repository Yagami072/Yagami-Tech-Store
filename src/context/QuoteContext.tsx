import React, { createContext, useContext, useState, useMemo, useEffect, ReactNode } from 'react';
import { Product, ProductVariant, QuoteItem } from '../types';
import { formatVariantSize } from '../utils/formatters';
import { getOptimizedImageUrl } from '../utils/image';
import { trackEvent } from '../utils/analytics';

interface FlyingItem {
  id: string;
  imgUrl: string;
  startX: number;
  startY: number;
}

interface QuoteContextType {
  quoteItems: QuoteItem[];
  isQuoteOpen: boolean;
  setIsQuoteOpen: (isOpen: boolean) => void;
  addToQuote: (product: Product, variant?: ProductVariant, e?: React.MouseEvent) => void;
  updateQuoteQuantity: (id: string, delta: number) => void;
  removeQuoteItem: (id: string) => void;
  clearQuote: () => void;
  quoteTotalCount: number;
  quoteTotalAmount: number;
  flyingItems: FlyingItem[];
  setFlyingItems: React.Dispatch<React.SetStateAction<FlyingItem[]>>;
  addedAnimationId: string | null;
  clearAddedAnimation: () => void;
  toastMessage: string | null;
  setToastMessage: (msg: string | null) => void;
}

const QuoteContext = createContext<QuoteContextType | undefined>(undefined);

export function QuoteProvider({ children }: { children: ReactNode }) {
  const [quoteItems, setQuoteItems] = useState<QuoteItem[]>(() => {
    if (typeof window === 'undefined') return [];
    try {
      const saved = localStorage.getItem("vianney_quote_items");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [isQuoteOpen, setIsQuoteOpen] = useState(false);
  const [flyingItems, setFlyingItems] = useState<FlyingItem[]>([]);
  const [addedAnimationId, setAddedAnimationId] = useState<string | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      // Create a slim representation to avoid storing massive stringified objects (like base64 or long HTML)
      // which would eventually throw a QuotaExceededError in LocalStorage (5MB limit).
      const slimItems = quoteItems.map(item => ({
        id: item.id,
        productId: item.productId,
        title: item.title,
        variantTitle: item.variantTitle,
        sku: item.sku,
        price: item.price,
        image: item.image,
        quantity: item.quantity
      }));
      localStorage.setItem("vianney_quote_items", JSON.stringify(slimItems));
    } catch (e) {
      console.warn("Failed to save to localStorage - Quota Exceeded?", e);
    }
  }, [quoteItems]);

  const quoteTotalCount = useMemo(() => {
    return quoteItems.reduce((acc, item) => acc + item.quantity, 0);
  }, [quoteItems]);

  const quoteTotalAmount = useMemo(() => {
    // Math.round is used to avoid JavaScript floating point errors with prices (e.g. 19.99 * 3 = 59.970000000000006)
    const totalCents = quoteItems.reduce((acc, item) => {
      const cents = Math.round(item.price * 100);
      return acc + (cents * item.quantity);
    }, 0);
    return totalCents / 100;
  }, [quoteItems]);

  const addToQuote = (product: Product, variant?: ProductVariant, e?: React.MouseEvent) => {
    if (e) {
      e.stopPropagation();
      const target = e.currentTarget as HTMLElement;
      const rect = target.getBoundingClientRect();
      const imgUrl = product.images?.[0] ? getOptimizedImageUrl(product.images[0], 200) : "";
      
      if (imgUrl) {
        const newId = Date.now().toString() + Math.random().toString();
        setFlyingItems(prev => [...prev, {
          id: newId,
          imgUrl,
          startX: rect.left + rect.width / 2,
          startY: rect.top + rect.height / 2
        }]);
      }
    }

    const variantSku = variant ? variant.sku : product.sku;
    const itemId = variant ? `${product.id}_${variant.sku}` : product.id;
    const priceNum = Number(variant ? variant.precio_actual : product.price) || 0;
    const variantTitle = variant ? formatVariantSize(variant.tamaño, product, variant.sku || "") : undefined;

    setQuoteItems((prev) => {
      const existingIndex = prev.findIndex((item) => item.id === itemId);
      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex].quantity += 1;
        return updated;
      } else {
        return [
          ...prev,
          {
            id: itemId,
            productId: product.id,
            title: product.title,
            variantTitle: variantTitle,
            sku: variantSku || "N/A",
            price: priceNum,
            image: product.images?.[0],
            quantity: 1,
          },
        ];
      }
    });

    setAddedAnimationId(itemId);
    setToastMessage("Producto agregado a la cotización");
    
    // Track Analytics
    trackEvent('add_to_cart', {
      item_id: product.id,
      item_name: product.title,
      item_brand: product.marca,
      item_category: product.categoria,
      price: priceNum,
      variant: variantTitle,
    });
    
    setTimeout(() => {
      setToastMessage(null);
      setAddedAnimationId(null);
    }, 2000);
  };

  const updateQuoteQuantity = (id: string, delta: number) => {
    setQuoteItems((prev) =>
      prev
        .map((item) => {
          if (item.id === id) {
            const newQty = item.quantity + delta;
            return newQty > 0 ? { ...item, quantity: newQty } : null;
          }
          return item;
        })
        .filter(Boolean) as QuoteItem[]
    );
  };

  const removeQuoteItem = (id: string) => {
    setQuoteItems((prev) => prev.filter((item) => item.id !== id));
  };

  const clearQuote = () => {
    setQuoteItems([]);
  };

  const clearAddedAnimation = () => {
    setAddedAnimationId(null);
  };

  return (
    <QuoteContext.Provider
      value={{
        quoteItems,
        isQuoteOpen,
        setIsQuoteOpen,
        addToQuote,
        updateQuoteQuantity,
        removeQuoteItem,
        clearQuote,
        quoteTotalCount,
        quoteTotalAmount,
        flyingItems,
        setFlyingItems,
        addedAnimationId,
        clearAddedAnimation,
        toastMessage,
        setToastMessage
      }}
    >
      {children}
    </QuoteContext.Provider>
  );
}

export function useQuote() {
  const context = useContext(QuoteContext);
  if (context === undefined) {
    throw new Error('useQuote must be used within a QuoteProvider');
  }
  return context;
}
