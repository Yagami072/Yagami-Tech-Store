import { useEffect, useState } from 'react';
import { motion } from 'motion/react';

interface FlyingCartItemProps {
  imgUrl: string;
  startX: number;
  startY: number;
  onComplete: () => void;
}

export function FlyingCartItem({ imgUrl, startX, startY, onComplete }: FlyingCartItemProps) {
  const [endPos, setEndPos] = useState({ x: startX, y: startY });
  
  useEffect(() => {
    // Find target button
    const isMobile = window.innerWidth < 640; // sm breakpoint in tailwind
    const targetId = isMobile ? 'mobile-quote-btn' : 'desktop-quote-btn';
    const targetBtn = document.getElementById(targetId) || document.getElementById('mobile-quote-btn') || document.getElementById('desktop-quote-btn');
    
    if (targetBtn) {
      const rect = targetBtn.getBoundingClientRect();
      setEndPos({
        x: rect.left + rect.width / 2,
        y: rect.top + rect.height / 2
      });
    }
  }, []);

  return (
    <motion.div
      className="fixed z-50 pointer-events-none rounded-full overflow-hidden border-2 border-indigo-500 shadow-xl bg-white"
      initial={{ 
        x: startX - 24, 
        y: startY - 24,
        scale: 0.5,
        opacity: 1
      }}
      animate={{ 
        x: endPos.x - 24, 
        y: endPos.y - 24,
        scale: [0.5, 1.2, 0.2],
        opacity: [1, 1, 0]
      }}
      transition={{ 
        duration: 0.8, 
        ease: "easeInOut",
        times: [0, 0.4, 1] 
      }}
      onAnimationComplete={onComplete}
      style={{ width: 48, height: 48 }}
    >
      <img src={imgUrl} className="w-full h-full object-cover" alt="Flying item" />
    </motion.div>
  );
}
