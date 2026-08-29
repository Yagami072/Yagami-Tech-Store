import React, { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform, Variants } from "motion/react";

interface TiltCardProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  variants?: Variants;
  layout?: boolean | "position" | "size";
}

export function TiltCard({ children, className, onClick, variants, layout }: TiltCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  
  const x = useMotionValue(0.5);
  const y = useMotionValue(0.5);
  
  const springConfig = { damping: 30, stiffness: 400, mass: 0.5 };
  const mouseXSpring = useSpring(x, springConfig);
  const mouseYSpring = useSpring(y, springConfig);
  
  const rotateX = useTransform(mouseYSpring, [0, 1], [15, -15]);
  const rotateY = useTransform(mouseXSpring, [0, 1], [-15, 15]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    // Only tilt on desktop
    if (window.matchMedia("(pointer: coarse)").matches) return;
    
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    
    x.set(mouseX / width);
    y.set(mouseY / height);
  };

  const handleMouseLeave = () => {
    x.set(0.5);
    y.set(0.5);
  };

  const isMobile = typeof window !== "undefined" && window.matchMedia("(pointer: coarse)").matches;

  return (
    <motion.div
      ref={cardRef}
      className={`${className || ""}  `}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      variants={variants}
      layout={layout}
      whileHover={isMobile ? undefined : { scale: 1.02 }}
      whileTap={isMobile ? undefined : { scale: 0.98 }}
      style={isMobile ? {} : {
        rotateX,
        rotateY,
        transformPerspective: 1000,
        transformStyle: "preserve-3d"
      }}
    >
      <div 
        style={{ transform: isMobile ? "none" : "translateZ(30px)", width: "100%", height: "100%", display: "flex", flexDirection: "column" }}
      >
        {children}
      </div>
    </motion.div>
  );
}
