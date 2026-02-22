"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function About() {
  return (
    <section className="py-32 bg-brand-cream relative overflow-hidden">
      {/* Background Pattern - Whisk/Rolling Pin Subtle Texture */}
      <div 
        className="absolute inset-0 opacity-[0.05] pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M54.627 0l.83.83-53.797 53.797-.83-.83L54.627 0zM3.86 0l53.797 53.797-.83.83L3.03 1.66 3.86 0zM0 3.86l53.797 53.797-.83.83L0 4.69V3.86z' fill='%235D4037' fill-opacity='1' fill-rule='evenodd'/%3E%3C/svg%3E")`,
        }}
      />

      <div className="container mx-auto px-4 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
          
          {/* Left: Content/Storytelling */}
          <div className="w-full lg:w-1/2 space-y-8 text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-block px-4 py-2 rounded-full bg-brand-yellow/30 border border-brand-yellow/50 text-brand-cinnamon text-sm font-medium mb-4"
            >
              Our Story
            </motion.div>
            
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-brand-chocolate leading-tight"
            >
              Small Batch,<br/>
              <span className="text-brand-strawberry relative">
                Big Heart.
                <svg className="absolute w-full h-3 -bottom-1 left-0 text-brand-mint -z-10" viewBox="0 0 100 20" preserveAspectRatio="none">
                  <path d="M0 10 Q 50 20 100 10" fill="none" stroke="currentColor" strokeWidth="8" strokeLinecap="round" />
                </svg>
              </span>
            </motion.h2>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="space-y-6 text-lg text-brand-cinnamon leading-relaxed"
            >
              <p>
                What started in our cozy home kitchen has blossomed into a beautiful community staple. At Crumb & Co., we believe that every celebration deserves a buttery, fluffy cake that looks as magical as it tastes.
              </p>
              <p>
                We bake everything in small batches daily. This means when you cut into one of our dreamy signature flavors, you&apos;re experiencing the freshest ingredients and the softest, most velvety crumb possible.
              </p>
              
              <ul className="grid grid-cols-2 gap-4 pt-4 text-base">
                <li className="flex items-center gap-2">
                  <span className="text-brand-strawberry">✦</span> Quality Ingredients
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-brand-mint">✦</span> 100% Eggless Options
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-brand-peach">✦</span> Community Focused
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-brand-lavender">✦</span> Sustainable Packaging
                </li>
              </ul>
            </motion.div>

            {/* Signature Area */}
            <motion.div 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="pt-8"
            >
              <p className="font-sans text-brand-chocolate font-bold">Chef Mia</p>
              <p className="font-script text-3xl text-brand-strawberry mt-1 -rotate-2">
                Mia Crumb
              </p>
            </motion.div>
          </div>

          {/* Right: Polaroid Visuals */}
          <div className="w-full lg:w-1/2 relative h-[500px] md:h-[600px] flex items-center justify-center pointer-events-none lg:pointer-events-auto">
            {/* Background decorative blob */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-brand-mint/30 rounded-full blur-3xl" />
            
            <motion.div 
              initial={{ opacity: 0, rotate: -15, x: -50, y: 50 }}
              whileInView={{ opacity: 1, rotate: -6, x: -40, y: 20 }}
              viewport={{ once: true }}
              transition={{ type: "spring", bounce: 0.4, duration: 1.5 }}
              whileHover={{ rotate: 0, scale: 1.05, zIndex: 30 }}
              className="absolute w-64 md:w-80 bg-white p-4 pb-12 rounded-lg shadow-xl cursor-pointer pointer-events-auto transition-transform duration-300 left-4 md:left-10 z-10"
            >
              <div className="relative aspect-square w-full bg-brand-cream overflow-hidden">
                <Image 
                  src="/images/ingredients-polaroid.png"
                  alt="Fresh local ingredients"
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover"
                />
              </div>
              <p className="font-script text-xl text-center text-brand-chocolate/80 mt-6 absolute w-full left-0 bottom-4">
                Fresh daily ✨
              </p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, rotate: 15, x: 50, y: -50 }}
              whileInView={{ opacity: 1, rotate: 6, x: 40, y: -20 }}
              viewport={{ once: true }}
              transition={{ type: "spring", bounce: 0.4, duration: 1.5, delay: 0.2 }}
              whileHover={{ rotate: 0, scale: 1.05, zIndex: 30 }}
              className="absolute w-64 md:w-80 bg-white p-4 pb-12 rounded-lg shadow-xl cursor-pointer pointer-events-auto transition-transform duration-300 right-4 md:right-10 z-20"
            >
              <div className="relative aspect-[4/5] w-full bg-brand-cream overflow-hidden">
                <Image 
                  src="/images/baker-polaroid.png"
                  alt="Head baker at work"
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover"
                />
              </div>
              <p className="font-script text-xl text-center text-brand-chocolate/80 mt-6 absolute w-full left-0 bottom-4">
                Where the magic happens
              </p>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
