import { useState, useEffect, useRef, useCallback, forwardRef } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, Loader2, ChevronLeft, ChevronRight, AlertCircle, Download } from 'lucide-react';
import { Document, Page, pdfjs } from 'react-pdf';
import HTMLFlipBook from 'react-pageflip';
import 'react-pdf/dist/Page/AnnotationLayer.css';
import 'react-pdf/dist/Page/TextLayer.css';

pdfjs.GlobalWorkerOptions.workerSrc = new URL(
  'pdfjs-dist/build/pdf.worker.min.mjs',
  import.meta.url,
).toString();

interface Catalog {
  id: string;
  title: string;
  downloadUrl: string;
  localFile?: string;
}

// react-pageflip requires children wrapped in forwardRef
const FlipPage = forwardRef<HTMLDivElement, { pageNumber: number; width: number; height: number }>(
  ({ pageNumber, width, height }, ref) => {
    return (
      <div ref={ref} style={{ width, height, backgroundColor: '#fff' }}>
        <Page
          pageNumber={pageNumber}
          width={width}
          height={height}
          renderTextLayer={false}
          renderAnnotationLayer={false}
          loading={
            <div
              style={{ width, height }}
              className="bg-zinc-100 flex items-center justify-center"
            >
              <Loader2 className="w-6 h-6 animate-spin text-zinc-400" />
            </div>
          }
        />
      </div>
    );
  }
);
FlipPage.displayName = 'FlipPage';

export function FlipbookViewer({ catalog, onClose }: { catalog: Catalog; onClose: () => void }) {
  const [numPages, setNumPages] = useState<number | null>(null);
  const [currentPage, setCurrentPage] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [pdfUrl, setPdfUrl] = useState<string | null>(null);
  const [downloading, setDownloading] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const flipBookRef = useRef<any>(null);
  const [pageSize, setPageSize] = useState<{ w: number; h: number } | null>(null);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);
  const [ready, setReady] = useState(false);

  // Calculate page dimensions based on container
  useEffect(() => {
    const calculate = () => {
      const mobile = window.innerWidth < 768;
      setIsMobile(mobile);

      if (!containerRef.current) return;
      const cw = containerRef.current.clientWidth;
      const ch = containerRef.current.clientHeight;

      // Leave room for controls at bottom (~80px)
      const availH = ch - 80;

      if (mobile) {
        // Single page: fit height first, then check width
        let h = Math.min(availH, 700);
        let w = Math.round(h / 1.414); // A4 aspect
        // If too wide, constrain by width
        if (w > cw - 24) {
          w = cw - 24;
          h = Math.round(w * 1.414);
        }
        setPageSize({ w, h });
      } else {
        // Double spread: each page is half. Fit by height first.
        let h = Math.min(availH, 800);
        let w = Math.round(h / 1.414);
        // Book total width = 2 * page width, must fit in container
        if (w * 2 > cw - 60) {
          w = Math.round((cw - 60) / 2);
          h = Math.round(w * 1.414);
        }
        setPageSize({ w, h });
      }
    };

    // Small delay so container has final dimensions
    const timer = setTimeout(calculate, 100);
    window.addEventListener('resize', calculate);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('resize', calculate);
    };
  }, []);

  // Mark ready once we have both dimensions and pages
  useEffect(() => {
    if (pageSize && numPages && numPages > 0 && !loading) {
      // Another small delay to avoid the flash of wrong position
      const t = setTimeout(() => setReady(true), 150);
      return () => clearTimeout(t);
    }
  }, [pageSize, numPages, loading]);

  // Resolve PDF URL
  useEffect(() => {
    const resolvePdf = async () => {
      try {
        if (!catalog.downloadUrl || catalog.downloadUrl === '#') {
          setError("URL de catálogo no disponible");
          setLoading(false);
          return;
        }

        if (catalog.downloadUrl.startsWith('/')) {
          // Try to ensure the file exists locally first
          if (catalog.localFile) {
            setDownloading(true);
            try {
              const res = await fetch(`/api/download-catalog?name=${encodeURIComponent(catalog.localFile)}`);
              const data = await res.json();
              if (data.success) {
                setPdfUrl(data.path);
                setDownloading(false);
                return;
              }
            } catch {
              // fallback below
            }
            setDownloading(false);
          }
          setPdfUrl(catalog.downloadUrl);
          return;
        }

        // External URL: use proxy
        const b64 = btoa(catalog.downloadUrl);
        setPdfUrl(`/api/proxy-pdf?q=${b64}`);
      } catch {
        setError("Error al resolver el catálogo.");
        setLoading(false);
      }
    };
    resolvePdf();
  }, [catalog.downloadUrl, catalog.localFile]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') flipBookRef.current?.pageFlip()?.flipNext();
      if (e.key === 'ArrowLeft') flipBookRef.current?.pageFlip()?.flipPrev();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  const onDocumentLoadSuccess = useCallback(({ numPages: n }: { numPages: number }) => {
    setNumPages(n);
    setLoading(false);
  }, []);

  const onDocumentLoadError = useCallback((err: Error) => {
    setError(`No se pudo cargar: ${err.message}`);
    setLoading(false);
  }, []);

  const onFlip = useCallback((e: any) => {
    setCurrentPage(e.data);
  }, []);

  const goNext = () => flipBookRef.current?.pageFlip()?.flipNext();
  const goPrev = () => flipBookRef.current?.pageFlip()?.flipPrev();

  const displayPage = currentPage + 1;
  const totalPages = numPages || 0;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] bg-zinc-950 flex flex-col overscroll-none overflow-hidden"
    >
      {/* Header */}
      <div className="shrink-0 flex items-center justify-between px-2 sm:px-4 h-14 bg-zinc-900/80 backdrop-blur-2xl border-b border-zinc-800 text-white">
        <button onClick={onClose} className="flex items-center gap-1 p-2 active:opacity-50 transition-opacity rounded-full hover:bg-zinc-800">
          <ArrowLeft className="w-6 h-6" />
          <span className="text-[17px] font-medium hidden sm:block pr-2">Cerrar</span>
        </button>
        <div className="font-medium text-[17px] truncate max-w-[40%]">{catalog.title}</div>
        <div className="flex items-center gap-1">
          {numPages && (
            <span className="text-sm text-zinc-400 tabular-nums mr-2">{displayPage} / {totalPages}</span>
          )}
          {catalog.downloadUrl && catalog.downloadUrl !== '#' && (
            <a
              href={pdfUrl || catalog.downloadUrl}
              download
              target="_blank"
              rel="noreferrer"
              className="p-2 text-rose-400 hover:text-rose-300 transition-colors rounded-full hover:bg-zinc-800"
              title="Descargar PDF"
            >
              <Download className="w-5 h-5" />
            </a>
          )}
        </div>
      </div>

      {/* Main content area */}
      <div ref={containerRef} className="flex-1 relative overflow-hidden">

        {/* Loading overlays */}
        {(downloading || (!pdfUrl && !error)) && (
          <div className="absolute inset-0 flex flex-col items-center justify-center z-20">
            <Loader2 className="w-8 h-8 animate-spin mb-4 text-rose-500" />
            <p className="text-[15px] font-medium text-white">
              {downloading ? 'Descargando catálogo...' : 'Preparando catálogo...'}
            </p>
          </div>
        )}

        {(pdfUrl && loading) && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-zinc-950 z-10">
            <Loader2 className="w-8 h-8 animate-spin mb-4 text-rose-500" />
            <p className="text-[15px] text-zinc-400">Abriendo páginas...</p>
          </div>
        )}

        {error && (
          <div className="absolute inset-0 flex flex-col items-center justify-center text-rose-400 p-6 text-center z-20 bg-zinc-950">
            <AlertCircle className="w-12 h-12 mb-4 opacity-80" />
            <p className="text-[17px] font-medium mb-2">{error}</p>
            <p className="text-[15px] text-zinc-500 mb-6 max-w-sm">Tuvimos un problema abriendo este archivo.</p>
            <button onClick={onClose} className="px-6 py-3 bg-zinc-800 text-white rounded-xl font-medium active:scale-95 transition-all">
              Regresar
            </button>
          </div>
        )}

        {/* Flipbook */}
        {pdfUrl && (
          <Document
            file={pdfUrl}
            onLoadSuccess={onDocumentLoadSuccess}
            onLoadError={onDocumentLoadError}
            loading=""
          >
            {numPages && pageSize && (
              <div
                className="absolute inset-0 flex items-center justify-center"
                style={{ opacity: ready ? 1 : 0, transition: 'opacity 0.3s ease' }}
              >
                {/* @ts-ignore */}
                <HTMLFlipBook
                  ref={flipBookRef}
                  width={pageSize.w}
                  height={pageSize.h}
                  size="fixed"
                  minWidth={100}
                  maxWidth={1000}
                  minHeight={100}
                  maxHeight={1400}
                  showCover={true}
                  mobileScrollSupport={false}
                  onFlip={onFlip}
                  className=""
                  style={{}}
                  startPage={0}
                  drawShadow={true}
                  flippingTime={600}
                  usePortrait={isMobile}
                  startZIndex={0}
                  autoSize={false}
                  maxShadowOpacity={0.4}
                  showPageCorners={true}
                  disableFlipByClick={false}
                  swipeDistance={30}
                  clickEventForward={false}
                  useMouseEvents={true}
                >
                  {Array.from({ length: numPages }, (_, i) => (
                    <FlipPage
                      key={`page-${i}`}
                      pageNumber={i + 1}
                      width={pageSize.w}
                      height={pageSize.h}
                    />
                  ))}
                </HTMLFlipBook>
              </div>
            )}
          </Document>
        )}

        {/* Navigation controls */}
        {numPages && numPages > 1 && (
          <div className="absolute bottom-4 left-0 right-0 flex justify-center pointer-events-none z-30">
            <div className="flex items-center gap-3 p-2 bg-zinc-900/90 backdrop-blur-xl rounded-full border border-zinc-800 shadow-2xl pointer-events-auto">
              <button
                onClick={goPrev}
                disabled={currentPage <= 0}
                className="p-3 text-white disabled:opacity-30 active:scale-90 hover:bg-zinc-800 rounded-full transition-all"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              <div className="px-3 font-medium text-white tabular-nums tracking-wide flex items-center gap-1.5 select-none">
                <span className="text-lg">{displayPage}</span>
                <span className="text-zinc-500">/</span>
                <span className="text-zinc-400">{totalPages}</span>
              </div>
              <button
                onClick={goNext}
                disabled={currentPage >= totalPages - 1}
                className="p-3 text-white disabled:opacity-30 active:scale-90 hover:bg-zinc-800 rounded-full transition-all"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </div>
          </div>
        )}
      </div>

      <style>{`
        .stf__parent {
          position: absolute !important;
          inset: 0 !important;
          width: 100% !important;
          height: 100% !important;
          display: flex !important;
          align-items: center !important;
          justify-content: center !important;
        }
        .stf__wrapper {
          filter: drop-shadow(0 20px 40px rgba(0,0,0,0.5));
        }
      `}</style>
    </motion.div>
  );
}
