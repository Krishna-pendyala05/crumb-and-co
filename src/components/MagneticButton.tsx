"use client";

import { useRef, useState } from "react";
import { HTMLMotionProps, motion } from "framer-motion";

type ButtonProps = HTMLMotionProps<"button"> & {
  variant?: "primary" | "secondary";
  children: React.ReactNode;
};

export default function MagneticButton({ variant = "primary", children, className = "", ...props }: ButtonProps) {
  const ref = useRef<HTMLButtonElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouse = (e: React.MouseEvent<HTMLButtonElement>) => {
    const { clientX, clientY } = e;
    const { height, width, left, top } = ref.current!.getBoundingClientRect();
    const middleX = clientX - (left + width / 2);
    const middleY = clientY - (top + height / 2);
    // Move slightly towards the mouse pointer (magnetic effect)
    setPosition({ x: middleX * 0.2, y: middleY * 0.2 });
  };

  const reset = () => {
    setPosition({ x: 0, y: 0 });
  };

  if (variant === "secondary") {
    // Secondary Button mapping based on design request
    return (
      <motion.button
        ref={ref}
        onMouseMove={handleMouse}
        onMouseLeave={reset}
        animate={{ x: position.x, y: position.y }}
        transition={{ type: "spring", stiffness: 150, damping: 15, mass: 0.1 }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className={`relative overflow-hidden px-8 py-4 border-2 border-brand-chocolate text-brand-chocolate rounded-full font-medium transition-colors group z-10 will-change-transform ${className}`}
        {...props}
      >
        <span className="relative z-10 flex items-center justify-center gap-2 group-hover:text-white transition-colors duration-300">
          {children}
        </span>
        {/* Clip path background fill from left to right */}
        <motion.div className="absolute inset-0 bg-brand-chocolate -z-10"
          initial={{ clipPath: "polygon(0 0, 0 100%, 0 100%, 0 0)" }}
          whileHover={{ clipPath: "polygon(0 0, 0 100%, 100% 100%, 100% 0)" }}
          transition={{ duration: 0.4, ease: "easeOut" }}
        />
      </motion.button>
    );
  }

  // Primary Button mapping
  return (
    <motion.button
      ref={ref}
      onMouseMove={handleMouse}
      onMouseLeave={reset}
      animate={{ 
        x: position.x, 
        y: position.y === 0 ? [-2, 2, -2] : position.y // Idle floating animation merged with magnetic
      }}
      transition={
        position.x === 0 
          ? { y: { duration: 3, repeat: Infinity, ease: "easeInOut" } } 
          : { type: "spring", stiffness: 150, damping: 15, mass: 0.1 }
      }
      whileHover={{ scale: 1.05, backgroundColor: "#FFC5D0" }} // strawberry lightens
      whileTap={{ scale: 0.95 }}
      className={`px-8 py-4 bg-brand-strawberry text-brand-chocolate rounded-full font-bold shadow-lg shadow-brand-strawberry/30 hover:shadow-brand-strawberry/50 hover:shadow-xl transition-all flex items-center justify-center gap-2 group z-10 will-change-transform ${className}`}
      {...props}
    >
      {children}
    </motion.button>
  );
}
