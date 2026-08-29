import { useState, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronRight } from "lucide-react";
import { Product } from "../types";
import { getOptimizedImageUrl } from "../utils/image";

interface HeroBannerProps {
  products: Product[];
}

import React from 'react';

export const HeroBanner = React.memo(function HeroBanner({ products }: HeroBannerProps) {
  const [currentIndex, setCurrentIndex] = useState(0);

  const bannerProducts = useMemo(() => {
    const marcasVistas = new Set<string>();
    const res: Product[] = [];
    for (const p of products) {
      if (p.images && p.images.length > 0 && p.marca) {
        const m = p.marca.trim().toUpperCase();
        if (m !== "TODAS" && !marcasVistas.has(m)) {
          marcasVistas.add(m);
          res.push(p);
          if (res.length >= 6) break;
        }
      }
    }
    return res.length > 0 ? res : products.filter(p => p.images && p.images.length > 0).slice(0, 5);
  }, [products]);

  useEffect(() => {
    if (bannerProducts.length <= 1) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % bannerProducts.length);
    }, 6000);
    return () => clearInterval(interval);
  }, [bannerProducts.length]);

  if (bannerProducts.length === 0) {
    return (
      <div className="mb-6 sm:mb-8 relative overflow-hidden bg-[#0a0a0a] text-white sm:rounded-2xl shadow-xl">
        <div className="absolute inset-0 z-0">
           <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&q=80')] bg-cover bg-center opacity-30 mix-blend-luminosity"></div>
           <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/60 to-transparent"></div>
        </div>
        
        <div className="relative z-10 px-6 py-12 sm:px-16 sm:py-24 md:w-3/4 lg:w-2/3">
          <div className="flex items-center gap-4 mb-6">
            <div className="h-px w-8 bg-zinc-500"></div>
            <span className="text-[10px] sm:text-xs tracking-[0.2em] font-medium text-zinc-300 uppercase">
              Colección 2026
            </span>
          </div>
          
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-light mb-5 leading-[1.1] tracking-tight">
            Renueva tus espacios <br className="hidden sm:block" /> 
            <span className="font-serif italic text-zinc-400">con YAGAMI TECH</span>
          </h1>
          
          <p className="text-sm sm:text-base text-zinc-400 mb-10 max-w-md font-light leading-relaxed">
            Descubre nuestra nueva línea de edredones, sábanas y decoración. Sofisticación y confort para cada rincón de tu hogar.
          </p>
          
          <button
            onClick={() => window.scrollTo({ top: 300, behavior: "smooth" })}
            className="group flex w-max items-center gap-4 bg-white text-black px-8 py-4 text-xs font-semibold uppercase tracking-widest hover:bg-zinc-200 transition-colors"
          >
            Explorar Catálogo
            <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    );
  }

  const currentProduct = bannerProducts[currentIndex];

  const renderTitle = (title: string) => {
    const words = title.split(' ');
    if (words.length <= 2) return <>{title}</>;
    const firstPart = words.slice(0, 2).join(' ');
    const secondPart = words.slice(2).join(' ');
    return (
      <>
        {firstPart} <br className="hidden sm:block" />
        <span className="font-serif italic text-zinc-400">{secondPart}</span>
      </>
    );
  };

  const stripHtml = (html: string) => {
    const doc = new DOMParser().parseFromString(html, 'text/html');
    return doc.body.textContent || "";
  };

  return (
    <div className="mb-6 sm:mb-8 relative overflow-hidden bg-[#0a0a0a] text-white sm:rounded-2xl shadow-xl min-h-[400px] sm:min-h-[480px]">
      <AnimatePresence mode="wait">
        <motion.div
          key={currentIndex}
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.2, ease: "easeInOut" }}
          className="absolute inset-0 z-0"
        >
          <img 
            src={getOptimizedImageUrl(currentProduct.images[0], 1200)} 
            alt={currentProduct.title}
            className="w-full h-full object-cover opacity-50 mix-blend-luminosity"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0a]/95 via-[#0a0a0a]/70 to-transparent"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent opacity-90"></div>
        </motion.div>
      </AnimatePresence>

      <div className="relative z-10 px-6 py-12 sm:px-16 sm:py-24 md:w-3/4 lg:w-2/3 flex flex-col h-full justify-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={`cat-${currentIndex}`}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="flex items-center gap-4 mb-6"
          >
            <div className="h-px w-8 bg-zinc-500"></div>
            <span className="text-[10px] sm:text-xs tracking-[0.2em] font-semibold text-zinc-300 uppercase">
              {currentProduct.marca || currentProduct.categoria || "Novedad"}
            </span>
          </motion.div>
        </AnimatePresence>
        
        <AnimatePresence mode="wait">
          <motion.h1 
            key={`title-${currentIndex}`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.7, ease: "easeOut", delay: 0.1 }}
            className="text-3xl sm:text-5xl lg:text-6xl font-light mb-5 leading-[1.1] tracking-tight"
          >
            {renderTitle(currentProduct.title)}
          </motion.h1>
        </AnimatePresence>
        
        <AnimatePresence mode="wait">
          <motion.p 
            key={`desc-${currentIndex}`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.7, ease: "easeOut", delay: 0.2 }}
            className="text-sm sm:text-base text-zinc-400 mb-10 max-w-md font-light leading-relaxed line-clamp-3"
          >
            {currentProduct.body_html ? stripHtml(currentProduct.body_html) : "Sofisticación y confort para cada rincón de tu hogar."}
          </motion.p>
        </AnimatePresence>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut", delay: 0.3 }}
          className="flex flex-wrap items-center gap-4"
        >
          <button
            onClick={() => window.scrollTo({ top: 600, behavior: "smooth" })}
            className="group flex items-center gap-4 bg-white text-black px-8 py-4 text-xs font-semibold uppercase tracking-widest hover:bg-zinc-200 transition-colors"
          >
            Explorar Catálogo
            <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
          
          <div className="text-xl sm:text-2xl font-medium tracking-tight text-white/90 ml-4">
            ${Number(currentProduct.price).toFixed(2)}
          </div>
        </motion.div>
      </div>

      {/* Indicators */}
      {bannerProducts.length > 1 && (
        <div className="absolute bottom-6 left-6 sm:left-16 z-20 flex gap-2">
          {bannerProducts.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentIndex(idx)}
              className={`h-1.5 transition-all duration-300 ${idx === currentIndex ? "w-8 bg-white" : "w-4 bg-white/30 hover:bg-white/50"}`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>
      )}
    </div>
  );
});
