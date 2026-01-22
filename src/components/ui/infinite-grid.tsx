"use client";

import React, { useRef } from "react";
import { cn } from "@/lib/utils";
import { 
  motion, 
  useMotionValue, 
  useMotionTemplate
} from "framer-motion";

interface InfiniteGridProps {
  children?: React.ReactNode;
  className?: string;
}

export const InfiniteGrid = ({ children, className }: InfiniteGridProps) => {
  const containerRef = useRef<HTMLDivElement>(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const { left, top } = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - left);
    mouseY.set(e.clientY - top);
  };

  const maskImage = useMotionTemplate`radial-gradient(300px circle at ${mouseX}px ${mouseY}px, black, transparent)`;

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      className={cn(
        "relative w-full flex flex-col items-center justify-center overflow-hidden bg-background",
        className
      )}
    >
      {/* CSS-animated grid pattern - no JS overhead */}
      <div className="absolute inset-0 z-0 opacity-[0.05] pointer-events-none">
        <GridPatternCSS />
      </div>
      <motion.div 
        className="absolute inset-0 z-0 opacity-40 pointer-events-none"
        style={{ maskImage, WebkitMaskImage: maskImage }}
      >
        <GridPatternCSS />
      </motion.div>

      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="absolute right-[-20%] top-[-20%] w-[40%] h-[40%] rounded-full bg-orange-500/40 dark:bg-orange-600/20 blur-[120px]" />
        <div className="absolute right-[10%] top-[-10%] w-[20%] h-[20%] rounded-full bg-teal-500/30 blur-[100px]" />
        <div className="absolute left-[-10%] bottom-[-20%] w-[40%] h-[40%] rounded-full bg-blue-500/40 dark:bg-blue-600/20 blur-[120px]" />
      </div>

      <div className="relative z-10 w-full">
        {children}
      </div>
    </div>
  );
};

// CSS-only grid pattern with animation - zero JS overhead
const GridPatternCSS = () => {
  return (
    <svg className="w-full h-full animate-grid-scroll">
      <defs>
        <pattern
          id="grid-pattern-css"
          width="40"
          height="40"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M 40 0 L 0 0 0 40"
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
            className="text-muted-foreground" 
          />
        </pattern>
      </defs>
      <rect width="200%" height="200%" fill="url(#grid-pattern-css)" />
    </svg>
  );
};
