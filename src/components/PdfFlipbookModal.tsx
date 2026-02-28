import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Loader2, Maximize, X } from "lucide-react";
import { forwardRef, useEffect, useMemo, useRef, useState } from "react";
import HTMLFlipBook from "react-pageflip";
import { Document, Page, pdfjs } from "react-pdf";

import "react-pdf/dist/Page/AnnotationLayer.css";
import "react-pdf/dist/Page/TextLayer.css";

// 🥇 FIXED WORKER: Using a stable CDN fallback to ensure decoding assets are ALWAYS available
pdfjs.GlobalWorkerOptions.workerSrc = `https://unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.mjs`;

interface PdfFlipbookModalProps {
  isOpen: boolean;
  onClose: () => void;
  pdfFile: string;
}

type FlipBookRef = {
  pageFlip: () => {
    flipPrev: () => void;
    flipNext: () => void;
    getCurrentPageIndex: () => number;
  };
};

const FlipPage = forwardRef<
  HTMLDivElement,
  { pageNumber: number; renderWidth: number; renderHeight: number }
>(({ pageNumber, renderWidth, renderHeight }, ref) => {
  return (
    <div
      ref={ref}
      style={{ width: renderWidth, height: renderHeight }}
      className="bg-white will-change-transform shadow-2xl relative flex items-center justify-center p-0 overflow-hidden"
    >
      <Page
        pageNumber={pageNumber}
        width={renderWidth}
        renderMode="canvas"
        renderAnnotationLayer={false}
        renderTextLayer={false}
        canvasBackground="white"
        loading=""
      />
    </div>
  );
});

FlipPage.displayName = "FlipPage";

const PdfFlipbookModal = ({
  isOpen,
  onClose,
  pdfFile,
}: PdfFlipbookModalProps) => {
  const flipBookRef = useRef<FlipBookRef | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const [numPages, setNumPages] = useState<number>(0);
  const [isLoaded, setIsLoaded] = useState(false);
  const [loadError, setLoadError] = useState<string>("");
  const [currentPage, setCurrentPage] = useState(1);
  const [containerSize, setContainerSize] = useState({ width: 0, height: 0 });
  const [pdfRatio, setPdfRatio] = useState<number>(1.414); // Default to A4

  // Reset state on open
  useEffect(() => {
    if (isOpen) {
      setIsLoaded(false);
      setLoadError("");
      setNumPages(0);
    }
  }, [isOpen, pdfFile]);

  // Handle Body Scroll and Keys
  useEffect(() => {
    if (!isOpen) return;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") flipBookRef.current?.pageFlip().flipPrev();
      if (e.key === "ArrowRight") flipBookRef.current?.pageFlip().flipNext();
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "auto";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen, onClose]);

  // Handle Container Dimensions
  useEffect(() => {
    if (!isOpen || !containerRef.current) return;
    const updateSize = () => {
      if (containerRef.current) {
        setContainerSize({
          width: containerRef.current.clientWidth,
          height: containerRef.current.clientHeight,
        });
      }
    };
    updateSize();
    const t = setTimeout(updateSize, 300); // Wait for AnimatePresence
    window.addEventListener("resize", updateSize);
    return () => {
      window.removeEventListener("resize", updateSize);
      clearTimeout(t);
    };
  }, [isOpen]);

  const isMobile = containerSize.width < 1024;

  const { pageWidth, pageHeight } = useMemo(() => {
    if (containerSize.width === 0) return { pageWidth: 0, pageHeight: 0 };

    const hMargin = isMobile ? 10 : 80;
    const vMargin = isMobile ? 20 : 100;

    const availW = containerSize.width - hMargin;
    const availH = containerSize.height - vMargin;

    const visiblePages = isMobile ? 1 : 2;
    const wByH = availH / pdfRatio;
    const wByW = availW / visiblePages;

    const finalW = Math.round(Math.min(wByH, wByW));
    const finalH = Math.round(finalW * pdfRatio);

    return { pageWidth: finalW, pageHeight: finalH };
  }, [containerSize, isMobile, pdfRatio]);

  const onDocumentLoadSuccess = (pdf: any) => {
    setNumPages(pdf.numPages);
    pdf
      .getPage(1)
      .then((page: any) => {
        const vp = page.getViewport({ scale: 1 });
        setPdfRatio(vp.height / vp.width);
        setIsLoaded(true); // 🥇 Trigger the view ONLY when ratio is detected
      })
      .catch(() => {
        setIsLoaded(true); // Fallback
      });
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[150] flex items-center justify-center bg-[#050505] select-none">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex h-screen w-full flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="z-30 flex items-center justify-between bg-black/90 px-4 md:px-8 py-4 backdrop-blur-xl border-b border-white/5">
              <div className="flex items-center gap-3">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#009945] text-white">
                  <Maximize size={16} />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-white uppercase tracking-tight">
                    Print Catalog
                  </h3>
                  <p className="text-[10px] font-bold text-[#009945] uppercase tracking-widest pt-0.5">
                    {currentPage} / {numPages || "..."}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <button
                  onClick={onClose}
                  className="h-9 w-9 flex items-center justify-center rounded-full bg-white/5 text-white/60 hover:bg-red-500 hover:text-white transition-all shadow-lg"
                >
                  <X size={18} />
                </button>
              </div>
            </div>

            {/* Viewer Workspace */}
            <div
              ref={containerRef}
              className="relative flex-1 bg-[#0a0a0a] flex items-center justify-center overflow-hidden"
            >
              {/* Force rendering the Document so it actually LOADS */}
              <div
                className={`transition-opacity duration-700 ${isLoaded ? "opacity-100" : "opacity-0"}`}
              >
                <Document
                  file={pdfFile}
                  onLoadSuccess={onDocumentLoadSuccess}
                  onLoadError={(e) => setLoadError(e.message)}
                  loading=""
                  className="flex h-full w-full items-center justify-center"
                >
                  {isLoaded && numPages > 0 && pageWidth > 0 && (
                    <div className="relative shadow-[0_50px_100px_rgba(0,0,0,0.9)]">
                      <HTMLFlipBook
                        key={`${pageWidth}-${pdfRatio}`}
                        ref={flipBookRef as any}
                        width={pageWidth}
                        height={pageHeight}
                        size="fixed"
                        minWidth={pageWidth}
                        maxWidth={pageWidth}
                        minHeight={pageHeight}
                        maxHeight={pageHeight}
                        drawShadow={true}
                        flippingTime={1000}
                        usePortrait={isMobile}
                        startZIndex={0}
                        autoSize={false}
                        maxShadowOpacity={0.6}
                        showCover={true}
                        mobileScrollSupport={true}
                        onFlip={(e: { data: number }) =>
                          setCurrentPage(e.data + 1)
                        }
                        className="catalog-flipbook"
                        style={{ margin: "0 auto" }}
                      >
                        {Array.from({ length: numPages }, (_, index) => (
                          <FlipPage
                            key={`page_${index + 1}-${pageWidth}`}
                            pageNumber={index + 1}
                            renderWidth={pageWidth}
                            renderHeight={pageHeight}
                          />
                        ))}
                      </HTMLFlipBook>
                    </div>
                  )}
                </Document>
              </div>

              {/* Navigation Controls - Bottom Center */}
              {isLoaded && numPages > 0 && (
                <div className="absolute bottom-6 left-1/2 z-40 flex -translate-x-1/2 items-center gap-2 rounded-full bg-black/60 p-1.5 backdrop-blur-md ring-1 ring-white/20 shadow-2xl">
                  <button
                    onClick={() => flipBookRef.current?.pageFlip().flipPrev()}
                    className="flex items-center justify-center rounded-full p-2 text-white/60 transition-all hover:bg-white/10 hover:text-white"
                    aria-label="Previous Page"
                  >
                    <ChevronLeft size={24} />
                  </button>
                  <button
                    onClick={() => flipBookRef.current?.pageFlip().flipNext()}
                    className="flex items-center justify-center rounded-full p-2 text-white/60 transition-all hover:bg-white/10 hover:text-white"
                    aria-label="Next Page"
                  >
                    <ChevronRight size={24} />
                  </button>
                </div>
              )}

              {/* Explicit Loader Overlay - only shows while isLoaded is false */}
              {!isLoaded && !loadError && (
                <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-[#0a0a0a]">
                  <Loader2 className="h-10 w-10 animate-spin text-[#009945]" />
                  <p className="text-[9px] font-bold text-white/30 uppercase tracking-[0.4em] mt-4">
                    Initializing PDF Engine...
                  </p>
                </div>
              )}

              {loadError && (
                <div className="z-50 px-8 py-5 bg-red-500/10 border border-red-500/20 rounded-2xl text-center max-w-sm">
                  <p className="text-red-500 text-xs font-bold leading-relaxed">
                    {loadError}
                  </p>
                  <button
                    onClick={() => window.location.reload()}
                    className="mt-4 text-[10px] text-white/40 hover:text-white uppercase tracking-widest border-b border-white/20"
                  >
                    Restart Application
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default PdfFlipbookModal;
