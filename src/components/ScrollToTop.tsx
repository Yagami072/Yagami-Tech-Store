import { motion, AnimatePresence } from 'motion/react';
import { ArrowUp } from 'lucide-react';

interface ScrollToTopProps {
  showScrollTop: boolean;
}

export function ScrollToTop({ showScrollTop }: ScrollToTopProps) {
  return (
    <AnimatePresence>
      
        {showScrollTop && (
          <motion.button
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40 bg-black/20 hover:bg-black/40 dark:bg-white/20 dark:hover:bg-white/40 md:backdrop-blur-md text-zinc-800 dark:text-white p-2.5 rounded-full shadow-sm transition-colors flex  hw-accelerate items-center justify-center border border-black/5 dark:border-white/10 group"
            title="Ir arriba"
          >
            <ArrowUp className="w-5 h-5 group-hover:-translate-y-1 transition-transform" />
          </motion.button>
        )}
      
    </AnimatePresence>
  );
}
