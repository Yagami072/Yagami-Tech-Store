import { useState, useEffect, useRef, useMemo } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, Loader2, ChevronLeft, ChevronRight, AlertCircle, Download } from 'lucide-react';
import { Document, Page, pdfjs } from 'react-pdf';
import 'react-pdf/dist/Page/AnnotationLayer.css';
import 'react-pdf/dist/Page/TextLayer.css';

pdfjs.GlobalWorkerOptions.workerSrc = new URL(
  'pdfjs-dist/build/pdf.worker.min.mjs',
  import.meta.url,
).toString();

interface Catalog {
  id: string;
  title: string;
  coverUrl: string;
  downloadUrl: string;
}

export function NativePdfViewer({ catalog, onClose }: { catalog: Catalog; onClose: () => void }) {
  const [numPages, setNumPages] = useState<number | null>(null);
  const [pageNumber, setPageNumber] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [pdfData, setPdfData] = useState<{url: string, length?: number} | string | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [containerWidth, setContainerWidth] = useState<number>();

  const memoizedPdfData = useMemo(() => pdfData, [
    typeof pdfData === 'object' && pdfData !== null ? (pdfData as any).url : pdfData,
    typeof pdfData === 'object' && pdfData !== null ? (pdfData as any).length : undefined
  ]);

  useEffect(() => {
    if (containerRef.current) {
      const observer = new ResizeObserver((entries) => {
        setContainerWidth(entries[0].contentRect.width);
      });
      observer.observe(containerRef.current);
      return () => observer.disconnect();
    }
  }, []);

    const [downloadProgress, _setDownloadProgress] = useState<number>(0);
  const [downloadingStr, _setDownloadingStr] = useState<string>('');

  useEffect(() => {
    const abortController = new AbortController();

    
    
    
    
    const loadPdfBlob = async () => {
      try {
        if (!catalog.downloadUrl) {
          setError("URL de descarga no disponible");
          setLoading(false);
          return;
        }

        if (catalog.downloadUrl.startsWith('/')) {
           setPdfData({ url: catalog.downloadUrl });
           return;
        }

        const b64 = btoa(catalog.downloadUrl);
        const proxyUrl = `/api/proxy-pdf?q=${b64}`;
        
        const res = await fetch(proxyUrl, { method: 'HEAD' });
        const len = res.headers.get('content-length');
        if (len) {
          setPdfData({ url: proxyUrl, length: parseInt(len, 10) });
        } else {
          setPdfData({ url: proxyUrl });
        }
      } catch (e) {
        console.error(e);
        setError("Error de red.");
        setLoading(false);
      }
    };
    loadPdfBlob();




    return () => { 
      abortController.abort();
    };
  }, [catalog.downloadUrl]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight' && numPages && pageNumber < numPages) {
        setPageNumber(prev => prev + 1);
      }
      if (e.key === 'ArrowLeft' && pageNumber > 1) {
        setPageNumber(prev => prev - 1);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [numPages, pageNumber, onClose]);

  const onDocumentLoadSuccess = ({ numPages }: { numPages: number }) => {
    setNumPages(numPages);
    setLoading(false);
  };

  const onDocumentLoadError = (err: Error) => {
    console.error("PDF Load Error:", err);
    setError(`No se pudo cargar el pdf: ${err.message || err.toString()}`);
    setLoading(false);
  };

  const next = () => {
    if (numPages && pageNumber < numPages) setPageNumber(p => p + 1);
  };

  const prev = () => {
    if (pageNumber > 1) setPageNumber(p => p - 1);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] bg-zinc-950 flex flex-col overscroll-none overflow-hidden"
    >
      <div className="sticky top-0 z-50 flex items-center justify-between px-2 sm:px-4 h-14 bg-zinc-900/80 backdrop-blur-2xl border-b border-zinc-800 pt-safe text-white">
        <button onClick={onClose} className="flex items-center gap-1 p-2 active:opacity-50 transition-opacity rounded-full hover:bg-zinc-800">
          <ArrowLeft className="w-6 h-6" />
          <span className="text-[17px] font-medium hidden sm:block pr-2">Cerrar</span>
        </button>
        
        <div className="font-medium text-[17px] truncate max-w-[50%]">
          {catalog.title}
        </div>

        <div className="flex items-center gap-2">
           <a 
             href={catalog.downloadUrl} 
             download 
             target="_blank" 
             rel="noreferrer"
            className="p-2 text-rose-400 hover:text-rose-300 transition-colors rounded-full hover:bg-zinc-800"
            title="Descargar PDF original"
          >
            <Download className="w-6 h-6" />
          </a>
        </div>
      </div>

      <div className="flex-1 overflow-hidden flex flex-col relative" ref={containerRef}>
        
        {(!pdfData && !error) && (
          <div className="absolute inset-0 flex flex-col items-center justify-center text-zinc-400">
            <Loader2 className="w-8 h-8 animate-spin mb-4 text-rose-500" />
            <p className="text-[15px] font-medium text-white mb-2">{downloadingStr || 'Preparando catálogo...'}</p>
            {downloadProgress > 0 && downloadProgress < 100 && (
              <div className="w-48 h-1.5 bg-zinc-800 rounded-full overflow-hidden mt-4">
                <div className="h-full bg-rose-500 transition-all duration-300" style={{ width: `${downloadProgress}%` }} />
              </div>
            )}
          </div>
        )}

        {(pdfData && loading) && (
          <div className="absolute inset-0 flex flex-col items-center justify-center text-zinc-400 bg-zinc-950 z-10">
            <Loader2 className="w-8 h-8 animate-spin mb-4 text-rose-500" />
            <p className="text-[15px]">Abriendo páginas...</p>
          </div>
        )}

        {error && (
          <div className="absolute inset-0 flex flex-col items-center justify-center text-rose-400 p-6 text-center z-20 bg-zinc-950">
            <AlertCircle className="w-12 h-12 mb-4 opacity-80" />
            <p className="text-[17px] font-medium mb-2">{error}</p>
            <p className="text-[15px] text-zinc-500 mb-6 max-w-sm">
              Tuvimos un problema abriendo este archivo.
            </p>
            <button 
              onClick={onClose}
              className="px-6 py-3 bg-zinc-800 text-white rounded-xl font-medium active:scale-95 transition-all"
            >
              Regresar
            </button>
          </div>
        )}

        {pdfData && (
           <div className="flex-1 overflow-y-auto overscroll-contain flex flex-col items-center bg-zinc-950 pb-20 sm:pb-8">
            
            
            
            
            <Document
              file={memoizedPdfData}




              onLoadSuccess={onDocumentLoadSuccess}
              onLoadError={onDocumentLoadError}
              loading=""
              className="flex flex-col items-center"
            >
              <Page
                pageNumber={pageNumber}
                width={containerWidth ? Math.min(containerWidth, 800) : undefined}
                className="shadow-2xl bg-white"
                renderTextLayer={false}
                renderAnnotationLayer={false}
                loading={
                  <div className="w-full aspect-[1/1.4] bg-zinc-900 flex items-center justify-center">
                    <Loader2 className="w-6 h-6 animate-spin text-zinc-500" />
                  </div>
                }
              />
            </Document>
          </div>
        )}

        {numPages && (
          <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-6 pb-safe pointer-events-none flex justify-center">
            <div className="flex items-center gap-4 p-2 bg-zinc-900/90 backdrop-blur-xl rounded-full border border-zinc-800 shadow-2xl pointer-events-auto">
              <button
                onClick={prev}
                disabled={pageNumber <= 1}
                className="p-3 text-white disabled:opacity-30 disabled:hover:bg-transparent active:scale-90 hover:bg-zinc-800 rounded-full transition-all"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              
              <div className="px-4 font-medium text-white tabular-nums tracking-wide flex items-center gap-1.5">
                <span className="text-lg">{pageNumber}</span>
                <span className="text-zinc-500">/</span>
                <span className="text-zinc-400">{numPages}</span>
              </div>

              <button
                onClick={next}
                disabled={pageNumber >= numPages}
                className="p-3 text-white disabled:opacity-30 disabled:hover:bg-transparent active:scale-90 hover:bg-zinc-800 rounded-full transition-all"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </div>
          </div>
        )}
      </div>
    </motion.div>
  );
}
