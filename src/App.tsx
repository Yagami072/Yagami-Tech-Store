import { AdminPanelModal } from "./components/AdminPanelModal";
import { AdminLoginModal } from "./components/AdminLoginModal";
import { QuickAddModal } from "./components/QuickAddModal";
import { ProductModal } from "./components/ProductModal";
import { SemanticSearchModal } from "./components/SemanticSearchModal";
import { DigitalCatalogs } from "./components/DigitalCatalogs";

import { useEffect, useState, useMemo, useRef } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { FileText} from "lucide-react";
import { motion, useScroll, useMotionValueEvent, useAnimationControls } from "motion/react";

import { QuoteDrawer } from "./components/QuoteDrawer";
import { HeroBanner } from "./components/HeroBanner";
import { HomeCategoryGrid } from "./components/HomeCategoryGrid";
import { BrandCategoryGroup } from "./components/BrandCategoryGroup";
import { FlyingCartItem } from "./components/FlyingCartItem";
import { getOptimizedImageUrl } from "./utils/image";
import { Product, ProductVariant } from "./types";
import { formatVariantSize } from "./utils/formatters";
import { useQuote } from "./context/QuoteContext";
import { MobileBottomNav } from "./components/MobileBottomNav";
import { ProductGrid } from "./components/ProductGrid";
import { TopNavigation } from "./components/TopNavigation";
import { LoadingState } from "./components/LoadingState";
import { EmptyState } from "./components/EmptyState";
import { MobileSearchModal } from "./components/MobileSearchModal";
import { ScrollToTop } from "./components/ScrollToTop";
import { SupportWhatsAppButton } from "./components/SupportWhatsAppButton";
import { ToastNotification } from "./components/ToastNotification";
import { useDebounce } from "./hooks/useDebounce";



export default function App() {
  const navigate = useNavigate();
  const location = useLocation();
  const {
    quoteItems,
    isQuoteOpen,
    setIsQuoteOpen,
    addToQuote,
    quoteTotalCount,
    quoteTotalAmount,
    flyingItems,
    setFlyingItems,
    addedAnimationId,
    toastMessage,
    setToastMessage
  } = useQuote();
  const [products, setProducts] = useState<Product[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [mobileSearchQuery, setMobileSearchQuery] = useState("");
  const debouncedSearchQuery = useDebounce(searchQuery, 300);
  const debouncedMobileSearchQuery = useDebounce(mobileSearchQuery, 300);
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string>("TODOS");
  const [selectedMarca, setSelectedMarca] = useState<string>("TODAS");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isSemanticSearchOpen, setIsSemanticSearchOpen] = useState(false);
  const [activeAppTab, setActiveAppTab] = useState<'home' | 'search' | 'quote' | 'profile' | 'catalogs'>('home');
  const [currentView, setCurrentView] = useState<'store' | 'catalogs'>('store');
  useEffect(() => {
    if (activeAppTab === "catalogs") setCurrentView("catalogs");
    else if (activeAppTab === "home") setCurrentView("store");
  }, [activeAppTab]);

  useEffect(() => {
    if (currentView === "catalogs") setActiveAppTab("catalogs");
    else if (currentView === "store" && activeAppTab === "catalogs") setActiveAppTab("home");
  }, [currentView]);
  
  const [quickAddProduct, setQuickAddProduct] = useState<Product | null>(null);
  
  // Theme state
  const [isDarkMode, setIsDarkMode] = useState(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('theme');
      if (saved) return saved === 'dark';
      return window.matchMedia('(prefers-color-scheme: dark)').matches;
    }
    return false;
  });

  // Mobile & Pagination state
  const [mobileCols, setMobileCols] = useState<1 | 2>(2);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState<number>(24);

  // Quote / Wishlist State with LocalStorage

  // Admin State
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(false);
  const [showAdminLogin, setShowAdminLogin] = useState(false);
  const [showAdminPanel, setShowAdminPanel] = useState(false);
  const [printBrand, setPrintBrand] = useState("TODAS");
  const [printCategory, setPrintCategory] = useState("TODOS");
  const [isGeneratingPDF, setIsGeneratingPDF] = useState(false);
  const [pdfProgress, setPdfProgress] = useState({ current: 0, total: 0 });
  const [printIncludePrices, setPrintIncludePrices] = useState(true);
  const [printKeyword, setPrintKeyword] = useState("");

  // Sorting & Toast
  const [sortBy, setSortBy] = useState<string>("default"); // default, price-asc, price-desc, name-asc, name-desc

  // Scroll detection for floating buttons (optimized with Framer Motion)
  const controls = useAnimationControls();
  const { scrollY } = useScroll();
  const lastScrollYRef = useRef(0);
  const scrollDirectionRef = useRef<'up' | 'down'>('up');
  const autoHideTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [isNavCollapsed, setIsNavCollapsed] = useState(false);

  const ignoreScrollRef = useRef(false);

  useMotionValueEvent(scrollY, "change", (latest) => {
    setShowScrollTop((prev) => {
      if (latest > 400 && !prev) return true;
      if (latest <= 400 && prev) return false;
      return prev;
    });

    if (ignoreScrollRef.current) {
      lastScrollYRef.current = latest;
      return;
    }

    const diff = latest - lastScrollYRef.current;
    const absDiff = Math.abs(diff);

    if (absDiff > 10) {
      const isNearBottom = typeof window !== 'undefined' && (window.innerHeight + window.scrollY >= document.body.offsetHeight - 200);

      if (diff > 0 && latest > 150 && !isNearBottom) { 
        if (!isNavCollapsed) {
          scrollDirectionRef.current = 'down'; 
          setIsNavCollapsed(true);
          ignoreScrollRef.current = true;
          setTimeout(() => { ignoreScrollRef.current = false; lastScrollYRef.current = window.scrollY; }, 400);
          if (!autoHideTimeoutRef.current) {
             controls.start({ y: 100, opacity: 0 });
          }
        }
      } else if (diff < 0) { 
        if (isNavCollapsed) {
          scrollDirectionRef.current = 'up'; 
          setIsNavCollapsed(false);
          ignoreScrollRef.current = true;
          setTimeout(() => { ignoreScrollRef.current = false; lastScrollYRef.current = window.scrollY; }, 400);
          controls.start({ y: 0, opacity: 1 });
        }
      }
      lastScrollYRef.current = latest;
    }
  });

  // Temporarily show FAB when an item is added
  useEffect(() => {
    if (flyingItems.length > 0) {
      controls.start({ y: 0, opacity: 1 });
      
      if (autoHideTimeoutRef.current) {
        clearTimeout(autoHideTimeoutRef.current);
      }
      
      autoHideTimeoutRef.current = setTimeout(() => {
        autoHideTimeoutRef.current = null;
        if (scrollDirectionRef.current === 'down' && window.scrollY > 100) {
          controls.start({ y: 100, opacity: 0 });
        }
      }, 1500);
    }
  }, [flyingItems.length, controls]);

  // Persist quote items to LocalStorage
  useEffect(() => {
      localStorage.setItem("vianney_quote_items", JSON.stringify(quoteItems));
  }, [quoteItems]);


  useEffect(() => {
    const root = window.document.documentElement;
    if (isDarkMode) {
      root.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      root.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [isDarkMode]);

  const toggleDarkMode = () => setIsDarkMode(prev => !prev);
  useEffect(() => {
    fetch("/api/products")
      .then((res) => {
        if (!res.ok) throw new Error("Error al cargar productos");
        return res.json();
      })
      .then((data) => {
        setProducts(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  // Reset pagination when filter changes
  useEffect(() => {
    setCurrentPage(1);
  }, [debouncedSearchQuery, selectedCategory, selectedMarca, itemsPerPage]);

  // Extract categories dynamically
  const categories = useMemo(() => {
    const catsMap: Record<string, number> = {};
    products.forEach((p) => {
      if (p.categoria) {
        const cat = p.categoria.trim().toUpperCase();
        catsMap[cat] = (catsMap[cat] || 0) + 1;
      }
    });
    const sortedCats = Object.keys(catsMap).sort((a, b) => catsMap[b] - catsMap[a]);
    return ["TODOS", ...sortedCats];
  }, [products]);

  // Computations for PDF Categories
  const printCategories = useMemo(() => {
    const catsMap: Record<string, number> = {};
    products.forEach((p) => {
      const matchBrand = printBrand === "TODAS" || (p.marca && p.marca.toUpperCase() === printBrand);
      if (matchBrand && p.categoria) {
        const cat = p.categoria.trim().toUpperCase();
        catsMap[cat] = (catsMap[cat] || 0) + 1;
      }
    });
    const sortedCats = Object.keys(catsMap).sort((a, b) => catsMap[b] - catsMap[a]);
    return ["TODOS", ...sortedCats];
  }, [products, printBrand]);

  useEffect(() => {
    if (!printCategories.includes(printCategory)) {
      setPrintCategory("TODOS");
    }
  }, [printCategories, printCategory]);





  // Extract marcas dynamically
  const marcas = useMemo(() => {
    const marcasMap: Record<string, number> = {};
    products.forEach((p) => {
      if (p.marca) {
        const m = p.marca.trim().toUpperCase();
        marcasMap[m] = (marcasMap[m] || 0) + 1;
      }
    });
    const sortedMarcas = Object.keys(marcasMap).sort((a, b) => marcasMap[b] - marcasMap[a]);
    return ["TODAS", ...sortedMarcas];
  }, [products]);

  // Filter and Sort products
  const filteredProducts = useMemo(() => {
    let result = products.filter((product) => {
      const queryLower = debouncedSearchQuery.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
      const terms = queryLower.split(/\s+/).filter(Boolean);
      const matchesSearch = terms.every(term => 
        (product.title && product.title.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().includes(term)) ||
        (product.sku && String(product.sku).toLowerCase().includes(term)) ||
        (product.etiquetas && product.etiquetas.some((t) => t.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().includes(term))) ||
        (product.categoria && product.categoria.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().includes(term)) ||
        (product.variantes && product.variantes.some((v: any) => v.sku && String(v.sku).toLowerCase().includes(term)))
      );

      const matchesCategory =
        selectedCategory === "TODOS" ||
        (product.categoria && product.categoria.toUpperCase() === selectedCategory);

      const matchesMarca =
        selectedMarca === "TODAS" ||
        (product.marca && product.marca.toUpperCase() === selectedMarca);

      return matchesSearch && matchesCategory && matchesMarca;
    });

    if (sortBy === "price-asc") {
      result.sort((a, b) => (Number(a.price) || 0) - (Number(b.price) || 0));
    } else if (sortBy === "price-desc") {
      result.sort((a, b) => (Number(b.price) || 0) - (Number(a.price) || 0));
    } else if (sortBy === "name-asc") {
      result.sort((a, b) => a.title.localeCompare(b.title));
    } else if (sortBy === "name-desc") {
      result.sort((a, b) => b.title.localeCompare(a.title));
    } else {
      // Por defecto, ordenar por los más recientes primero usando Fecha_Creacion
      result.sort((a, b) => {
        const dateA = a.Fecha_Creacion ? new Date(a.Fecha_Creacion).getTime() : 0;
        const dateB = b.Fecha_Creacion ? new Date(b.Fecha_Creacion).getTime() : 0;
        if (dateB !== dateA) {
          return dateB - dateA; // Descendente (más reciente primero)
        }
        // Fallback a orden alfabético si tienen la misma fecha o ninguna
        return a.title.localeCompare(b.title);
      });
    }

    return result;
  }, [products, debouncedSearchQuery, selectedCategory, selectedMarca, sortBy]);

  // Filter products specifically for mobile search modal
  const mobileFilteredProducts = useMemo(() => {
    if (!debouncedMobileSearchQuery) return [];
    const queryLower = debouncedMobileSearchQuery.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
    const terms = queryLower.split(/\s+/).filter(Boolean);
    return products.filter((product) => {
      const matchesMarca = selectedMarca === "TODAS" || (product.marca && product.marca.toUpperCase() === selectedMarca);
      
      const isMatch = terms.every(term => 
        (product.title && product.title.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().includes(term)) ||
        (product.sku && String(product.sku).toLowerCase().includes(term)) ||
        (product.etiquetas && product.etiquetas.some((t) => t.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().includes(term))) ||
        (product.categoria && product.categoria.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().includes(term)) ||
        (product.variantes && product.variantes.some((v: any) => v.sku && String(v.sku).toLowerCase().includes(term)))
      );
      return matchesMarca && isMatch;
    });
  }, [products, debouncedMobileSearchQuery]);

  // Calculate pagination
  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
  const paginatedProducts = useMemo(() => {
    if (itemsPerPage === -1) return filteredProducts;
    const start = (currentPage - 1) * itemsPerPage;
    return filteredProducts.slice(start, start + itemsPerPage);
  }, [filteredProducts, currentPage, itemsPerPage]);

  // Total quote count and amount





  



  // Direct WhatsApp sharing for single product or variant
  const shareProductWhatsApp = async (product: Product, variant?: ProductVariant, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();

    const title = product.title;
    const sku = variant ? variant.sku : product.sku || "N/A";
    const price = variant ? variant.precio_actual : product.price;
    const variantInfo = variant ? `\n• Variante: ${formatVariantSize(variant.tamaño, product, variant.sku || "")}` : "";
    const imgUrl = product.images?.[0] ? getOptimizedImageUrl(product.images[0], 800) : "";

    let message = `Hola, me interesa este producto del Catálogo Yagami Tech:\n\n`;
    message += `*${title}*${variantInfo}\n`;
    message += `• SKU: ${sku}\n`;
    message += `• Precio: ${Number(price || 0).toFixed(2)} MXN\n`;
    if (product.categoria) {
      message += `• Categoría: ${product.categoria}\n`;
    }
    
    // Add product direct link
    const productLink = `${window.location.origin}/producto/${encodeURIComponent(product.handle || product.id)}`;
    message += `\n🔗 Ver producto: ${productLink}\n`;

    // Try Web Share API for native image sharing on mobile
    if (navigator.share && imgUrl) {

      try {
        const proxyUrl = `/api/image-proxy?url=${encodeURIComponent(imgUrl)}`;
        const response = await fetch(proxyUrl);
        const blob = await response.blob();
        const file = new File([blob], `${sku}.jpg`, { type: blob.type || 'image/jpeg' });

        if (navigator.canShare && navigator.canShare({ files: [file], text: message })) {
          await navigator.share({
            text: message,
            url: productLink,
            files: [file]
          });
          return; // Success using native share
        }
      
      } catch (err: any) {
        // If the user cancelled the native share dialog, just return and do nothing
        if (err.name === 'AbortError' || (err.message && err.message.includes('Abort'))) {
          return;
        }
        console.error("Error sharing via Web Share API:", err);
      }
    }

    // Fallback to wa.me (desktop or if Web Share fails)
    if (imgUrl) {
      message += `\n📷 Enlace de imagen: ${imgUrl}\n`;
    }

    const encoded = encodeURIComponent(message);
    window.open(`https://wa.me/?text=${encoded}`, "_blank");
  };

  const handleAdminLogout = () => {
    setIsAdminLoggedIn(false);
    setShowAdminPanel(false);
  };

  const getDominantVibrantColor = (img: HTMLImageElement): {r: number, g: number, b: number} => {
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return {r: 55, g: 65, b: 81};
    
    const MAX_SIZE = 100;
    let width = img.width;
    let height = img.height;
    if (width > MAX_SIZE) {
        height = Math.round(height * MAX_SIZE / width);
        width = MAX_SIZE;
    }
    canvas.width = width;
    canvas.height = height;
    ctx.drawImage(img, 0, 0, width, height);
    
    try {
        const data = ctx.getImageData(0, 0, width, height).data;
        
        // 1. Extreme Center Cropping
        // We look ONLY at the middle 60% of width and 40% of height.
        const startX = Math.floor(width * 0.2);
        const endX = Math.floor(width * 0.8);
        const startY = Math.floor(height * 0.3);
        const endY = Math.floor(height * 0.7);

        const bins = new Map();
        
        for (let y = startY; y < endY; y++) {
            for (let x = startX; x < endX; x++) {
                const i = (y * width + x) * 4;
                const r = data[i], g = data[i+1], b = data[i+2], a = data[i+3];
                
                if (a < 128) continue;
                
                // Grouping colors strictly to find the EXACT most common color
                // 12 is a good bin size for 255 values (gives ~21 bins per channel)
                const rBin = Math.floor(r / 12);
                const gBin = Math.floor(g / 12);
                const bBin = Math.floor(b / 12);
                const key = `${rBin},${gBin},${bBin}`;
                
                // Reward chroma slightly so colors win over grays
                const cMax = Math.max(r, g, b);
                const cMin = Math.min(r, g, b);
                const chroma = cMax - cMin;
                
                let weight = 1 + (chroma * 0.1); 
                
                // Anti-Wood/Anti-Skin Filter
                if (chroma > 10) {
                    let h = 0;
                    if (cMax === r) h = ((g - b) / chroma) % 6;
                    else if (cMax === g) h = (b - r) / chroma + 2;
                    else h = (r - g) / chroma + 4;
                    h = h / 6;
                    if (h < 0) h += 1;
                    
                    if (h > 0.04 && h < 0.14) {
                        weight *= 0.1; 
                    }
                }
                
                if (!bins.has(key)) {
                    bins.set(key, { r: 0, g: 0, b: 0, weight: 0, count: 0 });
                }
                
                const bin = bins.get(key);
                bin.r += r * weight;
                bin.g += g * weight;
                bin.b += b * weight;
                bin.weight += weight;
                bin.count++;
            }
        }

        let bestBin = null;
        let maxWeight = -1;
        
        for (let bin of bins.values()) {
            if (bin.weight > maxWeight) {
                maxWeight = bin.weight;
                bestBin = bin;
            }
        }
        
        if (bestBin && bestBin.count > 0) {
            // Extract the EXACT weighted average color of the winning bucket
            let finalR = Math.round(bestBin.r / bestBin.weight);
            let finalG = Math.round(bestBin.g / bestBin.weight);
            let finalB = Math.round(bestBin.b / bestBin.weight);
            
            // Only adjust if the color is extremely bright (almost white)
            // to ensure it can be seen against the white stroke
            const r1 = finalR / 255, g1 = finalG / 255, b1 = finalB / 255;
            const max = Math.max(r1, g1, b1), min = Math.min(r1, g1, b1);
            let l = (max + min) / 2;
            
            if (l > 0.85) {
                // Scale down RGB proportionally to darken it slightly
                const scale = 0.85 / l;
                finalR = Math.round(finalR * scale);
                finalG = Math.round(finalG * scale);
                finalB = Math.round(finalB * scale);
            }
            
            return { r: finalR, g: finalG, b: finalB };
        }
        
    } catch (e) {
        console.warn("Could not extract color", e);
    }
    
    return {r: 55, g: 65, b: 81};
  };


  const renderTextToCanvas = (text: string, color: {r: number, g: number, b: number}, maxWidthPdf: number, fontSizePdf = 32, alignCenter = false) => {
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    if (!ctx) return null;
    
    const scale = 3; 
    const fontSizeCanvas = fontSizePdf * scale;
    ctx.font = `${fontSizeCanvas}px Pacifico, cursive`;
    
    const words = text.split(' ');
    let lines = [];
    let currentLine = words[0] || "";

    for (let i = 1; i < words.length; i++) {
        let word = words[i];
        let width = ctx.measureText(currentLine + " " + word).width;
        if (width < maxWidthPdf * scale) {
            currentLine += " " + word;
        } else {
            lines.push(currentLine);
            currentLine = word;
        }
    }
    lines.push(currentLine);
    
    const lineHeight = fontSizeCanvas * 1.3;
    const padding = 20 * scale; // Increased padding to fit glows/shadows
    const height = lines.length * lineHeight + padding * 2; 
    
    let maxLineWidth = 0;
    lines.forEach(line => {
        const w = ctx.measureText(line).width;
        if (w > maxLineWidth) maxLineWidth = w;
    });
    
    const width = Math.min(maxLineWidth + padding * 2, maxWidthPdf * scale);
    
    canvas.width = width;
    canvas.height = height;
    
    ctx.font = `${fontSizeCanvas}px Pacifico, cursive`;
    ctx.textBaseline = 'top';
    
    if (alignCenter) {
        ctx.textAlign = 'center';
    } else {
        ctx.textAlign = 'left';
    }
    
    lines.forEach((line, index) => {
        const yPos = padding + (index * lineHeight);
        const xPos = alignCenter ? (width / 2) : padding;
        
        ctx.lineJoin = 'round';
        ctx.miterLimit = 2;

        // 1. Subtle dark drop shadow / outer glow to frame the white outline
        // This ensures the white outline is visible even on light backgrounds
        ctx.lineWidth = 14 * scale;
        ctx.strokeStyle = 'rgba(0, 0, 0, 0.15)';
        ctx.strokeText(line, xPos, yPos);
        
        // 2. Thick, softer outer glow (drawn behind)
        ctx.lineWidth = 12 * scale;
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.8)';
        ctx.strokeText(line, xPos, yPos);
        
        // 3. Thinner, solid inner outline
        ctx.lineWidth = 5 * scale;
        ctx.strokeStyle = 'rgba(255, 255, 255, 1.0)';
        ctx.strokeText(line, xPos, yPos);
        
        // 4. Inner text fill (Exact product color)
        ctx.fillStyle = `rgb(${color.r}, ${color.g}, ${color.b})`;
        ctx.fillText(line, xPos, yPos);
    });

    return {
        dataUrl: canvas.toDataURL('image/png'),
        pdfWidth: width / scale,
        pdfHeight: height / scale,
        lines: lines.length
    };
  };

  const handleDownloadPDF = async () => {
    const productsToPrint = products.filter(p => {
      const matchBrand = printBrand === "TODAS" || (p.marca && p.marca.toUpperCase() === printBrand);
      const matchCat = printCategory === "TODOS" || (p.categoria && p.categoria.toUpperCase() === printCategory);
      const matchKeyword = !printKeyword || p.title.toLowerCase().includes(printKeyword.toLowerCase()) || (p.etiquetas && p.etiquetas.some(t => t.toLowerCase().includes(printKeyword.toLowerCase())));
      return matchBrand && matchCat && matchKeyword;
    });

    if (productsToPrint.length === 0) {
      setToastMessage("No hay productos para esta selección.");
      setTimeout(() => setToastMessage(null), 3000);
      return;
    }

    setIsGeneratingPDF(true);
    setPdfProgress({ current: 0, total: productsToPrint.length });
    

    try {
      // Ensure the font is ready for canvas rendering
      if (document.fonts && document.fonts.load) {
    

              try {
                  await document.fonts.load('32px "Pacifico"');
              } catch(e) {
              console.warn("Font loading wait failed, continuing anyway", e);
          }
      }

      const { jsPDF } = await import("jspdf");
      const pdf = new jsPDF({ orientation: 'portrait', unit: 'pt', format: 'a4' });
      const pageWidth = pdf.internal.pageSize.getWidth();
      const pageHeight = pdf.internal.pageSize.getHeight();
      
      // Portada
      pdf.setFillColor(249, 250, 251); 
      pdf.rect(0, 0, pageWidth, pageHeight, 'F');
      
      pdf.setTextColor(17, 24, 39);
      pdf.setFontSize(44);
      pdf.setFont("times", "normal");
      const titleText = `Catálogo ${printBrand === "TODAS" ? "General" : printBrand}`;
      pdf.text(titleText, pageWidth / 2, pageHeight / 2 - 40, { align: 'center' });
      
      if (printCategory !== "TODOS") {
          pdf.setFontSize(24);
          pdf.setTextColor(55, 65, 81);
          pdf.text(printCategory, pageWidth / 2, pageHeight / 2 + 10, { align: 'center' });
      }
      
      pdf.setFontSize(18);
      pdf.setTextColor(107, 114, 128);
      pdf.setFont("helvetica", "normal");
      pdf.text("Temporada 2026", pageWidth / 2, pageHeight / 2 + 50, { align: 'center' });
      
      const loadImage = (url: string): Promise<HTMLImageElement> => {
          return new Promise((resolve, reject) => {
              const img = new Image();
              img.crossOrigin = 'Anonymous';
              img.onload = () => resolve(img);
              img.onerror = () => reject(new Error("Failed to load image"));
              
              if (url.startsWith('/')) {
                  img.src = url;
              } else {
                  let targetUrl = url;
                  if (url.startsWith('//')) {
                      targetUrl = 'https:' + url;
                  }
                  img.src = `/api/image-proxy?url=${encodeURIComponent(targetUrl)}`;
              }
          });
      };

      for (let i = 0; i < productsToPrint.length; i++) {
          const product = productsToPrint[i];
          setPdfProgress({ current: i + 1, total: productsToPrint.length });
          // Damos un respiro al main thread para que React pueda renderizar el progreso
          await new Promise(resolve => setTimeout(resolve, 50));
          
          pdf.addPage();
          
          pdf.setFillColor(243, 244, 246);
          pdf.rect(0, 0, pageWidth, pageHeight, 'F');
          
          let titleColor = {r: 55, g: 65, b: 81};
          
          if (product.images && product.images.length > 0) {
try {
        

                  const imgUrl = getOptimizedImageUrl(product.images[0], 1200);
                  const img = await loadImage(imgUrl);
                  
                  titleColor = getDominantVibrantColor(img);
                  
                  const imgRatio = img.width / img.height;
                  const pageRatio = pageWidth / pageHeight;
                  
                  let drawWidth, drawHeight, x, y;
                  
                  if (imgRatio > pageRatio) {
                      drawHeight = pageHeight;
                      drawWidth = drawHeight * imgRatio;
                      x = (pageWidth - drawWidth) / 2;
                      y = 0;
                  } else {
                      drawWidth = pageWidth;
                      drawHeight = drawWidth / imgRatio;
                      x = 0;
                      y = (pageHeight - drawHeight) / 2;
                  }
                  
                  const maxDim = 800;
                  let targetWidth = img.width;
                  let targetHeight = img.height;
                  if (targetWidth > maxDim || targetHeight > maxDim) {
                      if (targetWidth > targetHeight) {
                          targetHeight = Math.round((maxDim / targetWidth) * targetHeight);
                          targetWidth = maxDim;
                      } else {
                          targetWidth = Math.round((maxDim / targetHeight) * targetWidth);
                          targetHeight = maxDim;
                      }
                  }
                  
                  const canvas = document.createElement('canvas');
                  canvas.width = targetWidth;
                  canvas.height = targetHeight;
                  const ctx = canvas.getContext('2d');
                  if (ctx) {
                      ctx.fillStyle = "#FFFFFF";
                      ctx.fillRect(0,0,canvas.width, canvas.height);
                      ctx.drawImage(img, 0, 0, targetWidth, targetHeight);
                      const dataUrl = canvas.toDataURL('image/jpeg', 0.65);
                      pdf.addImage(dataUrl, 'JPEG', x, y, drawWidth, drawHeight);
                  }
              } catch (e) {
                  console.error("Error loading image for PDF", e);
              }
          }
          
          const boxWidth = pageWidth - 60; 
          
          // Generate Title via Canvas for custom cursive font (centered, bigger)
          const titleCanvasData = renderTextToCanvas(product.title, titleColor, pageWidth - 60, 52, true);
          
          let boxHeight = 0;
          if (product.variantes && product.variantes.length > 0) {
              const displayCount = Math.min(product.variantes.length, 6);
              const isMany = displayCount > 4;
              const cols = isMany ? 3 : 2;
              const numRows = Math.ceil(displayCount / cols);
              boxHeight = 30 + (numRows * 54); 
          } else {
              boxHeight = 60; // For single item SKU + Price
          }
          
          const boxX = 30;
          const boxY = pageHeight - boxHeight - 30; // Very bottom edge
          
          const setPdfOpacity = (doc: any, opacity: number) => {
       

             try {
                if (typeof doc.GState === 'function') {
                    doc.setGState(new doc.GState({opacity, 'ca': opacity, 'CA': opacity}));
                } else if (doc.internal && typeof doc.internal.GState === 'function') {
                    doc.setGState(new doc.internal.GState({opacity, 'ca': opacity, 'CA': opacity}));
                }
             } catch(e) {
                console.warn("Opacity fallback", e);
             }
          };

          // Elegant dark glass effect with 45% opacity to not hide the image
          setPdfOpacity(pdf, 0.45);
          pdf.setFillColor(0, 0, 0); 
          pdf.roundedRect(boxX, boxY, boxWidth, boxHeight, 16, 16, 'F');
          
          // Subtle border to enhance glassmorphism
          setPdfOpacity(pdf, 0.2);
          pdf.setDrawColor(255, 255, 255);
          pdf.setLineWidth(1);
          pdf.roundedRect(boxX, boxY, boxWidth, boxHeight, 16, 16, 'D');
          
          setPdfOpacity(pdf, 1.0);
          
          if (titleCanvasData) {
              // Draw centered title at the very top of the page
              const titleX = (pageWidth - titleCanvasData.pdfWidth) / 2;
              pdf.addImage(titleCanvasData.dataUrl, 'PNG', titleX, 40, titleCanvasData.pdfWidth, titleCanvasData.pdfHeight);
          } else {
              // Fallback
              pdf.setTextColor(titleColor.r, titleColor.g, titleColor.b);
              pdf.setFontSize(28);
              pdf.setFont("helvetica", "bold");
              const splitTitle = pdf.splitTextToSize(product.title, pageWidth - 60);
              pdf.text(splitTitle, pageWidth / 2, 80, { align: 'center' });
          }
          
          if (!product.variantes || product.variantes.length === 0) {
              let singleY = boxY + 25;
              
              pdf.setFontSize(11);
              pdf.setFont("helvetica", "normal");
              pdf.setTextColor(200, 200, 200);
              pdf.text(`SKU: ${product.sku || ""}`, boxX + 30, singleY);
              
              if (printIncludePrices) {
                  pdf.setFontSize(16);
                  pdf.setFont("helvetica", "bold");
                  pdf.setTextColor(212, 175, 55); // Gold
                  const priceStr = `${Number(product.price || 0).toFixed(2)}`;
                  pdf.text(priceStr, boxX + 30, singleY + 20);
              }
          }
          
          let currentY = boxY + 25;
          
          if (product.variantes && product.variantes.length > 0) {
              const displayVariants = product.variantes.slice(0, 6);
              const isMany = displayVariants.length > 4;
              const cols = isMany ? 3 : 2;
              
              for (let vIdx = 0; vIdx < displayVariants.length; vIdx++) {
                  const v = displayVariants[vIdx];
                  const col = vIdx % cols;
                  const row = Math.floor(vIdx / cols);
                  
                  // Spreading across the entire width properly
                  const colWidth = (boxWidth - 40) / cols;
                  const itemX = boxX + 25 + (col * colWidth);
                  
                  const itemY = currentY + (row * 54); // Tighter dynamic row spacing
                  
                  pdf.setFontSize(16); // Balanced size name
                  pdf.setFont("helvetica", "bold");
                  pdf.setTextColor(255, 255, 255);
                  const formattedSizeName = formatVariantSize(v.tamaño, product, v.sku || "");
                  pdf.text(formattedSizeName, itemX, itemY);
                  
                  pdf.setFontSize(11); // Balanced SKU
                  pdf.setFont("helvetica", "normal");
                  pdf.setTextColor(200, 200, 200);
                  pdf.text(v.sku || "", itemX, itemY + 14);
                  
                  if (printIncludePrices) {
                      pdf.setFontSize(16); // Balanced price
                      pdf.setFont("helvetica", "bold");
                      pdf.setTextColor(212, 175, 55);
                      pdf.text(`${Number(v.precio_actual || 0).toFixed(2)}`, itemX, itemY + 30);
                  }
              }
          }
          
          pdf.setFontSize(8);
          pdf.setFont("helvetica", "bold");
          pdf.setTextColor(200, 200, 200);
          const footerText = `${product.marca || printBrand} ${product.categoria ? `| ${product.categoria}` : ''}`.toUpperCase();
          pdf.text(footerText, boxX + 32, boxY + boxHeight - 14);
          
          setPdfOpacity(pdf, 0.2);
          pdf.setDrawColor(255, 255, 255);
          pdf.line(boxX + 32, boxY + boxHeight - 24, boxX + boxWidth - 32, boxY + boxHeight - 24);
          setPdfOpacity(pdf, 1.0);
          
          if (product.images && product.images.length > 0 && product.body_html) {
              let htmlDesc = product.body_html;
              if (product.marca && product.marca.toUpperCase() === 'CONCORD') {
                  const idxCaracteristicas = htmlDesc.toLowerCase().indexOf('características principales');
                  if (idxCaracteristicas !== -1) {
                      htmlDesc = htmlDesc.substring(idxCaracteristicas);
                  }
              }

              let plainTextDesc = htmlDesc
                  .replace(/<br\s*\/?>/gi, '\n')
                  .replace(/<\/p>/gi, '\n\n')
                  .replace(/<\/ul>/gi, '\n\n')
                  .replace(/<\/li>/gi, '\n')
                  .replace(/<li>/gi, '  \'  ')
                  .replace(/<[^>]*>?/gm, '')
                  .trim()
                  .replace(/\n{3,}/g, '\n\n');
                  
              plainTextDesc = plainTextDesc
                  .replace(/&nbsp;/g, ' ')
                  .replace(/&amp;/g, '&')
                  .replace(/&lt;/g, '<')
                  .replace(/&gt;/g, '>')
                  .replace(/&quot;/g, '"')
                  .replace(/&#39;/g, "'")
                  .replace(/&ntilde;/g, 'ñ')
                  .replace(/&Ntilde;/g, 'Ñ')
                  .replace(/&aacute;/g, 'á')
                  .replace(/&eacute;/g, 'é')                  
                  .replace(/&iacute;/g, 'í')
                  .replace(/&oacute;/g, 'ó')
                  .replace(/&uacute;/g, 'ú')
                  .replace(/&Aacute;/g, 'Á')
                  .replace(/&Eacute;/g, 'É')
                  .replace(/&Iacute;/g, 'Í')
                  .replace(/&Oacute;/g, 'Ó')
                  .replace(/&Uacute;/g, 'Ú')
                  .replace(/&middot;/g, '·')
                  .replace(/\u00A0/g, ' ') // Fix Non-breaking spaces
                  .replace(/[^\S\r\n]+/g, ' ') // Fix any other weird spaces (keep newlines)
                  .replace(/[\u2018\u2019]/g, "'") // Smart quotes
                  .replace(/[\u201C\u201D]/g, '"') // Smart double quotes
                  .replace(/[\u2013\u2014]/g, '-') // Em/En dashes
                  .replace(/\u2026/g, '...') // Ellipsis
                  .replace(/[^\x00-\xFF]/g, ''); // Strip emojis and unsupported jsPDF chars

              if (plainTextDesc) {
                  pdf.addPage();
                  pdf.setFillColor(243, 244, 246);
                  pdf.rect(0, 0, pageWidth, pageHeight, 'F');
                  
            

                      const imgToUse = product.images.length > 1 ? product.images[1] : product.images[0];
if (imgToUse) {
try {
                      const imgUrl2 = getOptimizedImageUrl(imgToUse, 1200);
                      const img2 = await loadImage(imgUrl2);
                      const imgRatio2 = img2.width / img2.height;
                      const pageRatio2 = pageWidth / pageHeight;
                      let drawWidth2, drawHeight2, x2, y2;
                      
                      if (imgRatio2 > pageRatio2) {
                          drawHeight2 = pageHeight;
                          drawWidth2 = drawHeight2 * imgRatio2;
                          x2 = (pageWidth - drawWidth2) / 2;
                          y2 = 0;
                      } else {
                          drawWidth2 = pageWidth;
                          drawHeight2 = drawWidth2 / imgRatio2;
                          x2 = 0;
                          y2 = (pageHeight - drawHeight2) / 2;
                      }
                      
                      const maxDim = 800;
                      let targetWidth2 = img2.width;
                      let targetHeight2 = img2.height;
                      if (targetWidth2 > maxDim || targetHeight2 > maxDim) {
                          if (targetWidth2 > targetHeight2) {
                              targetHeight2 = Math.round((maxDim / targetWidth2) * targetHeight2);
                              targetWidth2 = maxDim;
                          } else {
                              targetWidth2 = Math.round((maxDim / targetHeight2) * targetWidth2);
                              targetHeight2 = maxDim;
                          }
                      }
                      const canvas2 = document.createElement('canvas');
                      canvas2.width = targetWidth2;
                      canvas2.height = targetHeight2;
                      const ctx2 = canvas2.getContext('2d');
                      if (ctx2) {
                          ctx2.fillStyle = "#FFFFFF";
                          ctx2.fillRect(0,0,canvas2.width, canvas2.height);
                          ctx2.drawImage(img2, 0, 0, targetWidth2, targetHeight2);
                          const dataUrl2 = canvas2.toDataURL('image/jpeg', 0.65);
                          pdf.addImage(dataUrl2, 'JPEG', x2, y2, drawWidth2, drawHeight2);
                      }
                  } catch(e) {
                      console.error("Error loading second image", e);
                  }
                  }
                  
                  const descBoxWidth = pageWidth - 60;
                  const descBoxX = 30;
                  const descBoxY = 60;
                  
                  // Calculate heights based on content
                  pdf.setFontSize(16);
                  pdf.setFont("helvetica", "bold");
                  const splitTitle2 = pdf.splitTextToSize(product.title, descBoxWidth - 80);
                  const titleOffset = splitTitle2.length * 22 + 15;
                  
                  pdf.setFontSize(13);
                  pdf.setFont("helvetica", "normal");
                  const splitDesc = pdf.splitTextToSize(plainTextDesc, descBoxWidth - 80);
                  
                  // 19pt per line height for desc
                  const contentHeight = 110 + titleOffset + (splitDesc.length * 19);
                  const paddingBottom = 45;
                  let descBoxHeight = contentHeight + paddingBottom;
                  
                  const maxBoxHeight = pageHeight - 120;
                  if (descBoxHeight > maxBoxHeight) {
                      descBoxHeight = maxBoxHeight;
                  }
                  
                  setPdfOpacity(pdf, 0.75); 
                  pdf.setFillColor(15, 15, 15);
                  pdf.roundedRect(descBoxX, descBoxY, descBoxWidth, descBoxHeight, 16, 16, 'F');
                  
                  setPdfOpacity(pdf, 0.5);
                  pdf.setDrawColor(255, 255, 255);
                  pdf.setLineWidth(1.5);
                  pdf.roundedRect(descBoxX, descBoxY, descBoxWidth, descBoxHeight, 16, 16, 'D');
                  
                  setPdfOpacity(pdf, 1.0);
                  
                  pdf.setTextColor(255, 255, 255);
                  pdf.setFontSize(24);
                  pdf.setFont("helvetica", "bold");
                  pdf.text("Descripción", descBoxX + 40, descBoxY + 50);
                  
                  pdf.setFillColor(212, 175, 55);
                  pdf.roundedRect(descBoxX + 40, descBoxY + 65, 85, 4, 2, 2, 'F');
                  
                  pdf.setFontSize(16);
                  pdf.setFont("helvetica", "bold");
                  pdf.setTextColor(255, 255, 255);
                  
                  pdf.text(splitTitle2, descBoxX + 40, descBoxY + 105);
                  
                  pdf.setFontSize(13);
                  pdf.setFont("helvetica", "normal");
                  pdf.setTextColor(235, 235, 235);
                  
                  const maxLines = Math.floor((descBoxHeight - 115 - titleOffset) / 19);
                  let linesToPrint = splitDesc;
                  if (linesToPrint.length > maxLines) {
                      linesToPrint = linesToPrint.slice(0, maxLines);
                      linesToPrint[linesToPrint.length - 1] = linesToPrint[linesToPrint.length - 1] + "...";
                  }
                  
                  pdf.text(linesToPrint, descBoxX + 40, descBoxY + 105 + titleOffset, { lineHeightFactor: 1.6 });
              }
          }
      }
      
      pdf.save(`Catalogo_${printBrand}${printCategory !== "TODOS" ? `_${printCategory}` : ""}.pdf`);
      setToastMessage("¡Catálogo generado con éxito!");
      setTimeout(() => setToastMessage(null), 3000);
    } catch (e) {
      console.error(e);
      setToastMessage("Hubo un error al generar el PDF.");
      setTimeout(() => setToastMessage(null), 3000);
    } finally {
      setIsGeneratingPDF(false);
    }
  };

  
  // Sync URL with selected product
  useEffect(() => {
    if (products.length === 0) return;

    const match = location.pathname.match(/^\/producto\/(.+)$/);
    if (match) {
      const idOrHandle = decodeURIComponent(match[1]);
      const product = products.find(p => p.id === idOrHandle || p.handle === idOrHandle);
      
      if (product) {
        if (!selectedProduct || selectedProduct.id !== product.id) {
          setSelectedProduct(product);
        }
      } else {
        navigate('/', { replace: true });
      }
    } else {
      if (selectedProduct) {
        setSelectedProduct(null);
      }
    }
  }, [location.pathname, products]);

  const openModal = (product: Product | null) => {
    if (!product) {
      navigate('/');
      setSelectedProduct(null);
      return;
    }
    navigate(`/producto/${encodeURIComponent(product.handle || product.id)}`);
    setSelectedProduct(product); // Optimistic UI update
    
    // Preload variant images in memory for instant switching
    if (product.images && product.images.length > 0) {
      product.images.forEach((imgUrl) => {
        const optUrl = getOptimizedImageUrl(imgUrl, 1200);
        const img = new Image();
        img.referrerPolicy = "no-referrer";
        img.src = optUrl;
      });
    }
  };

  const closeModal = () => {
    navigate('/');
    setSelectedProduct(null);
  };



  const downloadImage = (url: string, filename: string) => {
    let targetUrl = url;
    if (url.startsWith("http")) {
      targetUrl = `/api/download-image?url=${encodeURIComponent(url)}&filename=${encodeURIComponent(filename)}`;
    }
    fetch(targetUrl)
      .then((response) => response.blob())
      .then((blob) => {
        const link = document.createElement("a");
        link.href = URL.createObjectURL(blob);
        link.download = filename;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      })
      .catch((err) => console.error("Error downloading image", err));
  };



  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-[#0a0a0a] text-zinc-900 dark:text-zinc-100 flex flex-col relative transition-colors duration-200 pb-16 md:pb-0">
      {/* Flying Cart Items */}
      {flyingItems.map(item => (
        <FlyingCartItem
          key={item.id}
          imgUrl={item.imgUrl}
          startX={item.startX}
          startY={item.startY}
          onComplete={() => {
             setFlyingItems(prev => prev.filter(i => i.id !== item.id));
          }}
        />
      ))}

      {/* Sticky Header */}
      <TopNavigation
        isNavCollapsed={isNavCollapsed}
        setIsQuoteOpen={setIsQuoteOpen}
        isDarkMode={isDarkMode}
        toggleDarkMode={toggleDarkMode}
        onOpenSemanticSearch={() => setIsSemanticSearchOpen(true)}
        mobileCols={mobileCols}
        setMobileCols={setMobileCols}
        isAdminLoggedIn={isAdminLoggedIn}
        setShowAdminPanel={setShowAdminPanel}
        setShowAdminLogin={setShowAdminLogin}
        isSearchFocused={isSearchFocused}
        setIsSearchFocused={setIsSearchFocused}
        searchQuery={searchQuery}
        debouncedSearchQuery={debouncedSearchQuery}
        setSearchQuery={setSearchQuery}
        filteredProducts={filteredProducts}
        setSelectedProduct={openModal}
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
        selectedMarca={selectedMarca}
        setSelectedMarca={setSelectedMarca}
        marcas={marcas}
        categories={categories}
        sortBy={sortBy}
        currentView={currentView}
        setCurrentView={setCurrentView}
        setSortBy={setSortBy}
      />
      {/* Main Content */}
      <main className="flex-grow p-3 sm:p-6 lg:p-8 pb-24">
          {currentView === "catalogs" ? (
            <DigitalCatalogs />
          ) : (
            <>
        <div className="max-w-7xl mx-auto">
          {/* Hero Banner Section (Editorial Design) */}
          {!debouncedSearchQuery && selectedCategory === 'TODOS' && selectedMarca === 'TODAS' && currentPage === 1 && (
            <>
              <HeroBanner products={products} />
              <HomeCategoryGrid 
                categories={categories} 
                onSelectCategory={(cat) => {
                  setSelectedCategory(cat);
                  setSelectedMarca("TODAS");
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }} 
              />
              <div className="flex items-center gap-4 mb-6 mt-12">
                <div className="h-px bg-zinc-200 dark:bg-zinc-800 flex-grow"></div>
                <h2 className="text-base font-serif italic text-zinc-600 dark:text-zinc-400">
                  Explora todos nuestros productos
                </h2>
                <div className="h-px bg-zinc-200 dark:bg-zinc-800 flex-grow"></div>
              </div>
            </>
          )}


          {loading || error ? (
            <LoadingState loading={loading} error={error} mobileCols={mobileCols} />
          ) : filteredProducts.length === 0 ? (
            <EmptyState 
              searchQuery={debouncedSearchQuery}
              selectedCategory={selectedCategory}
              selectedMarca={selectedMarca}
              onClearFilters={() => {
                setSearchQuery("");
                setSelectedCategory("TODOS");
                setSelectedMarca("TODAS");
              }}
            />
          ) : selectedCategory !== "TODOS" && selectedMarca === "TODAS" && !debouncedSearchQuery ? (
            <BrandCategoryGroup
              category={selectedCategory}
              products={products}
              onProductClick={openModal}
              addedAnimationId={addedAnimationId}
              onBack={() => {
                setSelectedCategory("TODOS");
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            />
          ) : (
            /* Products Grid */
            <ProductGrid
              paginatedProducts={paginatedProducts}
              addedAnimationId={addedAnimationId}
              selectedCategory={selectedCategory}
              selectedMarca={selectedMarca}
              searchQuery={debouncedSearchQuery}
              currentPage={currentPage}
              mobileCols={mobileCols}
              totalPages={totalPages}
              openModal={openModal}
              setQuickAddProduct={setQuickAddProduct}
              setCurrentPage={setCurrentPage}
              shareProductWhatsApp={shareProductWhatsApp}
              loading={loading}
              filteredProducts={filteredProducts}
              itemsPerPage={itemsPerPage}
            />
          )}

        </div>
            </>
          )}
      </main>

      {/* Floating Quote Action Bar (Bottom Right FAB) */}
      <motion.div 
        className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 flex items-center gap-2"
        initial={{ y: 0, opacity: 1 }}
        animate={controls}
        transition={{ duration: 0.25, ease: "easeOut" }}
      >

        <motion.button
          id="mobile-quote-btn"
          onClick={() => setIsQuoteOpen(true)}
          animate={addedAnimationId ? { scale: [1, 1.1, 1], y: [0, -5, 0] } : {}}
          transition={{ duration: 0.4 }}
          className="bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 px-3 py-2 sm:px-6 sm:py-3.5 rounded-full shadow-lg hover:shadow-xl flex items-center gap-1.5 sm:gap-2.5 font-medium text-[10px] sm:text-sm transition-all   border border-black/5 dark:border-white/10 group active:scale-95"
        >
          <motion.div
            animate={addedAnimationId ? { rotate: [0, -15, 15, -10, 10, 0] } : {}}
            transition={{ duration: 0.5 }}
          >
            <FileText className="w-4 h-4 sm:w-5 sm:h-5" />
          </motion.div>
          <span className="tracking-wide hidden sm:inline">Ver Cotización</span>
          <span className="tracking-wide sm:hidden">Cotizar</span>
          {quoteTotalCount > 0 && (
            <span className="bg-white dark:bg-zinc-900 text-zinc-900 dark:text-white font-medium px-1.5 py-0.5 sm:px-2 rounded-full text-[9px] sm:text-xs shadow-sm border border-black/10 dark:border-white/10 ml-0.5 sm:ml-1">
              {quoteTotalCount}
            </span>
          )}
          {quoteTotalAmount > 0 && (
            <span className="hidden sm:inline border-l border-zinc-700 dark:border-zinc-200 pl-3 ml-1 font-medium tracking-wide">
              ${quoteTotalAmount.toFixed(2)}
            </span>
          )}
        </motion.button>
      </motion.div>

      {/* Quick Add Modal */}
      <QuickAddModal 
        product={quickAddProduct} 
        onClose={() => setQuickAddProduct(null)} 
      />

      {/* Quote Drawer Component */}
      <QuoteDrawer />

      {/* Modal / Lightbox */}
      {selectedProduct && (
        <ProductModal 
          key={selectedProduct.id}
          product={selectedProduct} 
          onClose={closeModal} 
          products={products}
          onOpenProduct={openModal}
          addToQuote={addToQuote}
          shareProductWhatsApp={shareProductWhatsApp}
          downloadImage={downloadImage}
        />
      )}
      <ScrollToTop showScrollTop={showScrollTop} />

      <SupportWhatsAppButton controls={controls} />

      {/* Admin Login Modal */}
      <AdminLoginModal 
        isOpen={showAdminLogin} 
        onClose={() => setShowAdminLogin(false)} 
        onLoginSuccess={() => {
          setIsAdminLoggedIn(true);
          setShowAdminLogin(false);
          setShowAdminPanel(true);
        }}
      />

      {/* Admin Panel Modal */}
      <AdminPanelModal
        isOpen={showAdminPanel}
        onClose={() => setShowAdminPanel(false)}
        onLogout={handleAdminLogout}
        products={products}
        marcas={marcas}
        printCategories={printCategories}
        isGeneratingPDF={isGeneratingPDF}
        pdfProgress={pdfProgress}
        printBrand={printBrand}
        setPrintBrand={setPrintBrand}
        printCategory={printCategory}
        setPrintCategory={setPrintCategory}
        printKeyword={printKeyword}
        setPrintKeyword={setPrintKeyword}
        printIncludePrices={printIncludePrices}
        setPrintIncludePrices={setPrintIncludePrices}
        onDownloadPDF={handleDownloadPDF}
      />

      <ToastNotification toastMessage={toastMessage} />

      <MobileSearchModal 
        activeAppTab={activeAppTab}
        setActiveAppTab={setActiveAppTab}
        mobileSearchQuery={mobileSearchQuery}
        setMobileSearchQuery={setMobileSearchQuery}
        mobileFilteredProducts={mobileFilteredProducts}
        setSelectedProduct={openModal}
        selectedMarca={selectedMarca}
        onOpenSemanticSearch={() => setIsSemanticSearchOpen(true)}
      />

      {/* Mobile Bottom Navigation Bar */}
      <MobileBottomNav
        isVisible={!selectedProduct && !isQuoteOpen && !showAdminPanel && !showAdminLogin}
        activeAppTab={activeAppTab}
        setActiveAppTab={setActiveAppTab}
        setIsQuoteOpen={setIsQuoteOpen}
        setShowAdminLogin={setShowAdminLogin}
        quoteTotalCount={quoteTotalCount}
      />


      <SemanticSearchModal 
        isOpen={isSemanticSearchOpen}
        onClose={() => setIsSemanticSearchOpen(false)}
        onSelectProduct={(p: any) => {
          setIsSemanticSearchOpen(false);
          setActiveAppTab('home');
          const adaptedProduct = {
            id: p.ID_Producto || p.id || Math.random().toString(),
            title: p.Modelo || p.title,
            price: p.Precio_MXN?.toString() || p.price?.amount?.toString() || "0",
            sku: p.SKU || p.sku,
            images: [p.Imagen_URL || (p.media && p.media[0]?.url) || ""],
            url: p.URL_Producto || p.url,
            categoria: p.Tipo || p.product_type,
            marca: p.marca || "",
            etiquetas: [],
            variantes: []
          };
          setSelectedProduct(adaptedProduct as any);
        }}
        domain="vianney.com.mx"
      />
    </div>
  );
}
