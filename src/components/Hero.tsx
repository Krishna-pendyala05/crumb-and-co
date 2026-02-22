"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence, Variants, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";

import MagneticButton from "@/components/MagneticButton";

export default function Hero() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isLoaded, setIsLoaded] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth - 0.5) * 20,
        y: (e.clientY / window.innerHeight - 0.5) * 20,
      });
    };

    window.addEventListener("mousemove", handleMouseMove);
    // Simulate slight loading delay for skeleton effect
    const timer = setTimeout(() => setIsLoaded(true), 1500);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      clearTimeout(timer);
    };
  }, []);

  // Stagger variants for text reveal
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } },
  };

  return (
    <section className="relative min-h-[90vh] flex items-center pt-24 pb-16 overflow-hidden bg-gradient-to-br from-brand-cream to-brand-peach/30">
      {/* Background grain texture (simulated with CSS) */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none mix-blend-multiply" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.65%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E")' }}></div>

      {/* Floating Blobs (Parallax) */}
      <motion.div
        className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-brand-mint/40 rounded-full mix-blend-multiply filter blur-3xl opacity-50"
        animate={shouldReduceMotion ? { x: 0, y: 0, scale: 1 } : {
          x: mousePosition.x * -1.5,
          y: mousePosition.y * -1.5,
          scale: [1, 1.1, 1],
        }}
        transition={shouldReduceMotion ? {} : { scale: { duration: 8, repeat: Infinity, ease: "easeInOut" }, x: { type: "spring", stiffness: 50 }, y: { type: "spring", stiffness: 50 } }}
      />
      <motion.div
        className="absolute top-1/3 right-1/4 w-[400px] h-[400px] bg-brand-lavender/40 rounded-full mix-blend-multiply filter blur-3xl opacity-50 hidden md:block"
        animate={shouldReduceMotion ? { x: 0, y: 0, scale: 1 } : {
          x: mousePosition.x * 2,
          y: mousePosition.y * 2,
          scale: [1, 1.2, 0.9, 1],
        }}
        transition={shouldReduceMotion ? {} : { scale: { duration: 10, repeat: Infinity, ease: "easeInOut" }, x: { type: "spring", stiffness: 40 }, y: { type: "spring", stiffness: 40 } }}
      />

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          
          {/* Left Content Area */}
          <div className="max-w-xl mx-auto lg:mx-0 text-center lg:text-left">
            <AnimatePresence mode="wait">
              {!isLoaded ? (
                // Skeleton Loader
                <motion.div
                  key="skeleton"
                  initial={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="space-y-6"
                >
                  <div className="h-4 w-48 bg-brand-cinnamon/20 rounded-full animate-pulse mx-auto lg:mx-0"></div>
                  <div className="space-y-4">
                    <div className="h-16 w-full bg-brand-chocolate/10 rounded-2xl animate-pulse"></div>
                    <div className="h-16 w-3/4 bg-brand-chocolate/10 rounded-2xl animate-pulse mx-auto lg:mx-0"></div>
                  </div>
                  <div className="h-20 w-full bg-brand-cinnamon/10 rounded-xl animate-pulse"></div>
                  <div className="flex gap-4 justify-center lg:justify-start pt-4">
                    <div className="h-14 w-40 bg-brand-strawberry/20 rounded-full animate-pulse"></div>
                    <div className="h-14 w-40 bg-brand-chocolate/10 rounded-full animate-pulse"></div>
                  </div>
                </motion.div>
              ) : (
                // Actual Content
                <motion.div
                  key="content"
                  variants={containerVariants}
                  initial="hidden"
                  animate="visible"
                >
                  <motion.div variants={itemVariants} className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/50 backdrop-blur-sm border border-brand-peach mb-6 shadow-sm">
                    <span className="w-2 h-2 rounded-full bg-brand-mint animate-pulse" />
                    <span className="text-sm font-medium text-brand-cinnamon tracking-wide">
                      Baked fresh daily in our kitchen • Please order 48hrs ahead 💕
                    </span>
                  </motion.div>

                  <motion.h1 variants={itemVariants} className="text-5xl md:text-6xl lg:text-7xl font-serif font-bold text-brand-chocolate leading-[1.1] mb-6 shadow-sm">
                    Baked with Love, <br/>
                    <span className="text-brand-strawberry relative inline-block">
                      Served with Joy
                      {/* Decorative underline */}
                      <svg className="absolute w-full h-4 -bottom-2 left-0 text-brand-yellow/60 -z-10" viewBox="0 0 100 20" preserveAspectRatio="none">
                        <path d="M0 10 Q 50 20 100 10" fill="none" stroke="currentColor" strokeWidth="8" strokeLinecap="round" />
                      </svg>
                    </span>
                  </motion.h1>

                  <motion.p variants={itemVariants} className="text-lg md:text-xl text-brand-cinnamon mb-10 text-balance leading-relaxed">
                    Our artisan whole cakes come in 9 dreamy flavors. From our oven to your celebration, we craft fluffy, buttery memories one delicious crumb at a time.
                  </motion.p>

                  <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start pt-4 relative z-20">
                    <MagneticButton variant="primary">
                      Order Now
                      <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </MagneticButton>
                    
                    <MagneticButton variant="secondary">
                      View Flavors
                    </MagneticButton>
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Right Image Area */}
          <div className="relative h-[400px] md:h-[500px] lg:h-[600px] w-full flex items-center justify-center">
            <AnimatePresence mode="wait">
              {!isLoaded ? (
                <motion.div
                  key="skeleton-image"
                  initial={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="absolute inset-0 m-auto w-3/4 h-3/4 bg-brand-chocolate/5 rounded-full animate-pulse shadow-2xl"
                />
              ) : (
                <motion.div
                  key="hero-image"
                  initial={{ opacity: 0, scale: 0.8, rotate: -10 }}
                  animate={{ opacity: 1, scale: 1, rotate: 0 }}
                  transition={{ duration: 1, type: "spring", bounce: 0.4, delay: 0.4 }}
                  className="relative w-full h-full"
                  style={{
                    x: mousePosition.x * 0.5,
                    y: mousePosition.y * 0.5,
                  }}
                >
                  <div className="absolute inset-0 bg-brand-yellow/20 rounded-full blur-3xl transform -translate-y-10 scale-90" />
                  <Image
                    src="/images/hero-cake.png"
                    alt="Delicious layered artisan cake"
                    fill
                    className="object-contain drop-shadow-2xl hover:scale-105 transition-transform duration-700"
                    priority
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                  
                  {/* Floating Elements */}
                  <motion.div 
                    animate={{ y: [0, -15, 0], rotate: [0, 10, 0] }} 
                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute -top-4 right-10 md:right-20 bg-white p-3 rounded-2xl shadow-xl border border-brand-cream"
                  >
                    <span className="text-2xl">✨</span>
                  </motion.div>
                  
                  <motion.div 
                    animate={{ y: [0, 20, 0], rotate: [0, -15, 0] }} 
                    transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                    className="absolute bottom-10 -left-4 md:left-10 bg-white/90 backdrop-blur p-4 rounded-2xl shadow-xl flex items-center gap-3 border border-brand-cream"
                  >
                    <div className="w-10 h-10 rounded-full bg-brand-mint flex items-center justify-center text-xl">🎂</div>
                    <div>
                      <p className="text-xs text-brand-cinnamon font-medium uppercase tracking-wider">Our specialties</p>
                      <p className="text-sm font-bold text-brand-chocolate">9 Dreamy flavors</p>
                    </div>
                  </motion.div>

                </motion.div>
              )}
            </AnimatePresence>
          </div>
          
        </div>
      </div>
    </section>
  );
}
