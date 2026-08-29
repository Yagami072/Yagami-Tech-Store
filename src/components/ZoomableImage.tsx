import React, { useRef, useState, useEffect } from 'react';
import { RefreshCw, ImageOff, ZoomIn, ZoomOut } from 'lucide-react';
import { getOptimizedImageUrl } from '../utils/image';
import { motion, AnimatePresence } from 'motion/react';

interface ZoomableImageProps {
  src: string;
  alt: string;
  onNext?: () => void;
  onPrev?: () => void;
}

export function ZoomableImage({ src, alt, onNext, onPrev }: ZoomableImageProps) {
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);
  const [retryKey, setRetryKey] = useState(0);
  
  // Magnifier state (Desktop)
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [lensPos, setLensPos] = useState({ x: 0, y: 0 });
  const [isDesktopHover, setIsDesktopHover] = useState(false);
  
  // Mobile zoom state
  const [scale, setScale] = useState(1);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isMobile, setIsMobile] = useState(false);
  
  const imgRef = useRef<HTMLImageElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Touch tracking
  const touchState = useRef({
    startDistance: 0,
    startScale: 1,
    startX: 0,
    startY: 0,
    startPosition: { x: 0, y: 0 },
    isPanning: false,
    isPinching: false,
    lastTap: 0,
    touchStartPos: { x: 0, y: 0, time: 0 },
  });

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.matchMedia("(pointer: coarse)").matches);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Reset states when src changes
  useEffect(() => {
    setIsLoading(true);
    setHasError(false);
    setIsDesktopHover(false);
    setScale(1);
    setPosition({ x: 0, y: 0 });
  }, [src, retryKey]);

  // DESKTOP HOVER
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (isMobile) return; 
    
    if (!imgRef.current || !containerRef.current) return;
    const { left, top, width, height } = containerRef.current.getBoundingClientRect();
    
    const mouseX = e.clientX - left;
    const mouseY = e.clientY - top;
    
    const xPercent = (mouseX / width) * 100;
    const yPercent = (mouseY / height) * 100;
    
    setMousePos({ x: mouseX, y: mouseY });
    setLensPos({ x: xPercent, y: yPercent });
    
    if (!isDesktopHover) setIsDesktopHover(true);
  };

  const handleMouseLeave = () => {
    if (!isMobile) {
       setIsDesktopHover(false);
    }
  };
  
  // MOBILE TOUCH HELPERS
  const getDistance = (touches: React.TouchList) => {
    return Math.hypot(
      touches[0].clientX - touches[1].clientX,
      touches[0].clientY - touches[1].clientY
    );
  };

  const getCenter = (touches: React.TouchList) => {
    return {
      x: (touches[0].clientX + touches[1].clientX) / 2,
      y: (touches[0].clientY + touches[1].clientY) / 2,
    };
  };

  // MOBILE TOUCH EVENTS
  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    if (!isMobile) return;
    
    if (e.touches.length === 2) {
      // Pinch to zoom start
      e.preventDefault();
      touchState.current.isPinching = true;
      touchState.current.startDistance = getDistance(e.touches);
      touchState.current.startScale = scale;
      
      const center = getCenter(e.touches);
      touchState.current.startX = center.x;
      touchState.current.startY = center.y;
      touchState.current.startPosition = { ...position };
    } else if (e.touches.length === 1) {
      // Pan start / Tap start
      const touch = e.touches[0];
      touchState.current.touchStartPos = {
        x: touch.clientX,
        y: touch.clientY,
        time: Date.now()
      };
      
      if (scale > 1) {
        touchState.current.isPanning = true;
        touchState.current.startX = touch.clientX;
        touchState.current.startY = touch.clientY;
        touchState.current.startPosition = { ...position };
      }
    }
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    if (!isMobile) return;

    if (e.touches.length === 2 && touchState.current.isPinching) {
      e.preventDefault();
      const distance = getDistance(e.touches);
      const scaleFactor = distance / touchState.current.startDistance;
      let newScale = touchState.current.startScale * scaleFactor;
      
      // Limit zoom
      newScale = Math.max(1, Math.min(newScale, 4));
      setScale(newScale);
      
      // Pan while zooming (basic)
      if (newScale > 1) {
        const center = getCenter(e.touches);
        const deltaX = center.x - touchState.current.startX;
        const deltaY = center.y - touchState.current.startY;
        setPosition({
          x: touchState.current.startPosition.x + deltaX,
          y: touchState.current.startPosition.y + deltaY,
        });
      }
    } else if (e.touches.length === 1 && touchState.current.isPanning && scale > 1) {
      e.preventDefault();
      const touch = e.touches[0];
      const deltaX = touch.clientX - touchState.current.startX;
      const deltaY = touch.clientY - touchState.current.startY;
      
      setPosition({
        x: touchState.current.startPosition.x + deltaX,
        y: touchState.current.startPosition.y + deltaY,
      });
    }
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (!isMobile) return;

    if (touchState.current.isPinching && e.touches.length < 2) {
      touchState.current.isPinching = false;
      if (scale <= 1) {
        setPosition({ x: 0, y: 0 });
      }
    }

    if (touchState.current.isPanning && e.touches.length === 0) {
      touchState.current.isPanning = false;
    }

    // Swipe detection (only if not zoomed)
    if (scale <= 1 && e.changedTouches.length === 1 && !touchState.current.isPinching) {
      const touch = e.changedTouches[0];
      const deltaX = touch.clientX - touchState.current.touchStartPos.x;
      const deltaY = touch.clientY - touchState.current.touchStartPos.y;
      const deltaTime = Date.now() - touchState.current.touchStartPos.time;

      if (Math.abs(deltaX) > 40 && Math.abs(deltaX) > Math.abs(deltaY) * 1.5 && deltaTime < 400) {
        if (deltaX > 0) onPrev?.();
        else onNext?.();
      }
    }
    
    // Double tap to zoom
    if (e.changedTouches.length === 1) {
      const now = Date.now();
      const timeSinceLastTap = now - touchState.current.lastTap;
      
      if (timeSinceLastTap < 300 && timeSinceLastTap > 0) {
        if (scale > 1) {
          setScale(1);
          setPosition({ x: 0, y: 0 });
        } else {
          setScale(2.5);
        }
      }
      touchState.current.lastTap = now;
    }
  };
  
  const resetZoom = () => {
    setScale(1);
    setPosition({ x: 0, y: 0 });
  };

  const displayUrl = getOptimizedImageUrl(src, 1200);

  return (
    <div 
      ref={containerRef}
      className={`relative w-full h-full flex items-center justify-center overflow-hidden bg-gray-50 dark:bg-gray-900 select-none ${!isDesktopHover && !isMobile ? 'cursor-zoom-in' : 'cursor-default'}`}
      onMouseEnter={() => {
         if (!isMobile) setIsDesktopHover(true);
      }}
      onMouseLeave={handleMouseLeave}
      onMouseMove={handleMouseMove}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      onTouchCancel={handleTouchEnd}
    >
      {/* Loading Skeleton */}
      {isLoading && (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-gray-200 dark:bg-gray-800 animate-pulse z-10 pointer-events-none">
          <div className="w-8 h-8 border-3 border-indigo-600 border-t-transparent rounded-full animate-spin mb-2"></div>
        </div>
      )}

      {/* Error Fallback */}
      {hasError ? (
        <div className="flex flex-col items-center justify-center p-6 text-center text-gray-500 z-10">
          <ImageOff className="w-10 h-10 text-gray-400 mb-2" />
          <p className="text-xs sm:text-sm font-medium mb-3 text-gray-700">No se pudo cargar la imagen.</p>
          <button
            onClick={(e) => {
              e.stopPropagation();
              setRetryKey((k) => k + 1);
            }}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-xs font-semibold shadow-xs transition-colors"
          >
            <RefreshCw className="w-3.5 h-3.5" /> Reintentar
          </button>
        </div>
      ) : (
        <>
          <img 
            ref={imgRef}
            key={`${displayUrl}-${retryKey}`}
            src={displayUrl} 
            alt={alt}
            referrerPolicy="no-referrer"
            loading="eager"
            onLoad={() => setIsLoading(false)}
            onError={() => {
              setIsLoading(false);
              setHasError(true);
            }}
            className={`max-h-full max-w-full object-contain transition-transform duration-200 ${
              isLoading ? 'opacity-0' : 'opacity-100'
            }`}
            style={isMobile ? { 
              transform: `translate(${position.x}px, ${position.y}px) scale(${scale})`,
              transition: touchState.current.isPinching || touchState.current.isPanning ? 'none' : 'transform 0.3s ease-out',
              touchAction: scale > 1 ? 'none' : 'pan-y'
            } : {
              width: '100%',
              height: '100%'
            }}
          />
          
          {/* Mobile Zoom Controls */}
          {isMobile && !isLoading && !hasError && (
             <div className="absolute top-3 right-3 flex flex-col gap-2 z-10">
               <div className="bg-black/90 md:bg-black/60 md:backdrop-blur-md rounded-full p-1 shadow-sm flex flex-col pointer-events-auto">
                   <button 
                     onClick={(e) => { e.stopPropagation(); setScale(Math.min(4, scale + 0.5)); }} 
                     className="p-2 text-white active:bg-white/20 rounded-full transition-colors"
                   >
                     <ZoomIn className="w-4 h-4" />
                   </button>
                   <div className="w-full h-[1px] bg-white/20 my-0.5"></div>
                   <button 
                     onClick={(e) => { e.stopPropagation(); setScale(Math.max(1, scale - 0.5)); if(scale - 0.5 <= 1) setPosition({x:0, y:0}); }} 
                     className="p-2 text-white active:bg-white/20 rounded-full transition-colors"
                   >
                     <ZoomOut className="w-4 h-4" />
                   </button>
               </div>
               {scale > 1 && (
                 <button 
                   onClick={(e) => { e.stopPropagation(); resetZoom(); }}
                   className="bg-black/90 md:bg-black/60 md:backdrop-blur-md text-white rounded-full p-2 text-xs font-bold text-center mt-1 pointer-events-auto"
                 >
                   1x
                 </button>
               )}
             </div>
          )}

          {/* Desktop Lens Magnifier */}
          <AnimatePresence>
            {isDesktopHover && !isLoading && !hasError && (
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.2 }}
                className="absolute pointer-events-none rounded-2xl border-2 border-white/50 shadow-2xl overflow-hidden z-20 md:backdrop-blur-sm"
                style={{
                  width: 300,
                  height: 300,
                  left: mousePos.x - 150,
                  top: mousePos.y - 150,
                  backgroundImage: `url(${displayUrl})`,
                  backgroundPosition: `${lensPos.x}% ${lensPos.y}%`,
                  backgroundSize: '200%', // Zoom level
                  backgroundRepeat: 'no-repeat',
                  backgroundColor: '#f9fafb'
                }}
              >
                <div className="absolute inset-0 shadow-[inset_0_0_30px_rgba(0,0,0,0.15)] rounded-2xl"></div>
              </motion.div>
            )}
          </AnimatePresence>
        </>
      )}
    </div>
  );
}
