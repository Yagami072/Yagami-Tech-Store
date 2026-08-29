import { motion, AnimatePresence } from 'motion/react';
import { Check } from 'lucide-react';

interface ToastNotificationProps {
  toastMessage: string | null;
}

export function ToastNotification({ toastMessage }: ToastNotificationProps) {
  return (
    <AnimatePresence>
      
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="fixed bottom-24 left-1/2 -translate-x-1/2 z-50 flex items-center gap-2 bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 px-4 py-2.5 rounded-full shadow-xl font-medium text-sm"
          >
            <Check className="w-4 h-4 text-emerald-400 dark:text-emerald-600" />
            {toastMessage}
          </motion.div>
        )}
      
    </AnimatePresence>
  );
}
