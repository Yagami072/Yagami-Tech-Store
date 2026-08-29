import { motion } from 'motion/react';
import { MessageCircle } from 'lucide-react';

interface SupportWhatsAppButtonProps {
  controls: any;
}

export function SupportWhatsAppButton({ controls }: SupportWhatsAppButtonProps) {
  return (
    <motion.div
        className="fixed bottom-4 left-4 sm:bottom-6 sm:left-6 z-40"
        initial={{ y: 0, opacity: 1 }}
        animate={controls}
        transition={{ duration: 0.25, ease: "easeOut" }}
      >
        <a
          href="https://wa.me/?text=Hola%2C%20tengo%20una%20duda%20sobre%20sus%20productos"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-white dark:bg-[#111111] text-zinc-600 dark:text-zinc-400 hover:text-emerald-500 dark:hover:text-emerald-400 border border-zinc-200 dark:border-zinc-800 p-3 sm:p-4 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 group flex  hw-accelerate items-center justify-center hover:-translate-y-1 active:scale-95"
          title="Atención al cliente"
        >
          <MessageCircle className="w-5 h-5 sm:w-6 sm:h-6 transition-colors duration-300" />
          <span className="hidden lg:block absolute left-[115%] top-1/2 -translate-y-1/2 bg-white dark:bg-[#111111] text-zinc-700 dark:text-zinc-300 text-[11px] sm:text-xs font-medium px-3 sm:px-4 py-2 rounded-xl shadow-lg whitespace-nowrap opacity-0 -translate-x-2 lg:group-hover:opacity-100 lg:group-hover:translate-x-0 transition-all duration-300 pointer-events-none border border-zinc-200 dark:border-zinc-800 tracking-wide">
            ¿Dudas? Escríbenos
          </span>
        </a>
      </motion.div>
  );
}
