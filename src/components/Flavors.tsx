"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ShoppingCart } from "lucide-react";
import { useCartStore } from "@/store/cartStore";

const flavors = [
  { id: 1, name: "Pineapple", desc: "Fresh tropical pineapple chunks layered with our light, fluffy vanilla cream." },
  { id: 2, name: "Chocolate", desc: "Our classic rich cocoa sponge with a velvety milk chocolate frosting." },
  { id: 3, name: "Dark Fantasy", desc: "Intense dark chocolate layers packed with a dreamy, gooey truffle center." },
  { id: 4, name: "Chocochip", desc: "Our soft, buttery vanilla base studded with dark chocolate chips and caramel." },
  { id: 5, name: "Black Forest", desc: "Our cherry-soaked chocolate sponge covered with airy, cloud-like whipped cream." },
  { id: 6, name: "Blueberry", desc: "Sweet and tangy blueberry compote folded into our extra creamy white chocolate." },
  { id: 7, name: "Red Velvet", desc: "Our iconic crimson cake with a signature velvety smooth cream cheese frosting." },
  { id: 8, name: "Rasmalai", desc: "Our cardamom-spiced sponge infused with a dreamy, rich saffron milk." },
  { id: 9, name: "Kajukatli", desc: "Our festive cashew fudge layered inside a fragrant, buttery vanilla sponge." },
];

const Confetti = () => {
  return (
    <motion.div className="absolute inset-0 pointer-events-none flex items-center justify-center">
      {[...Array(8)].map((_, i) => (
        <motion.div
          key={i}
          initial={{ scale: 0, opacity: 1, x: 0, y: 0 }}
          animate={{
            scale: [0, 1, 0],
            opacity: [1, 1, 0],
            x: (Math.random() - 0.5) * 60,
            y: (Math.random() - 0.5) * 60,
          }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="absolute w-2 h-2 rounded-full"
          style={{
            backgroundColor: ["#FFD6C1", "#C8F6E8", "#E6D5F5", "#FFF3B0", "#FFB7C5"][
              Math.floor(Math.random() * 5)
            ],
          }}
        />
      ))}
    </motion.div>
  );
};

const AnimatedPriceFrame = ({ price }: { price: number }) => {
  return (
    <div className="flex font-serif text-2xl font-bold text-brand-chocolate overflow-hidden h-8">
      $
      <AnimatePresence mode="popLayout">
        <motion.span
          key={price}
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -20, opacity: 0 }}
          transition={{ duration: 0.3, type: "spring", bounce: 0.2 }}
        >
          {price}
        </motion.span>
      </AnimatePresence>
    </div>
  );
};

const ProductCard = ({ flavor, index }: { flavor: typeof flavors[0]; index: number }) => {
  const [size, setSize] = useState<"0.5" | "1">("0.5");
  const [isAdded, setIsAdded] = useState(false);
  const addItem = useCartStore((state) => state.addItem);

  const price = size === "0.5" ? 28 : 48;

  const handleAddToCart = () => {
    if (isAdded) return;
    setIsAdded(true);
    addItem();
    setTimeout(() => {
      setIsAdded(false);
    }, 2000);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6, ease: "easeOut", delay: index * 0.1 }}
      whileHover={{ y: -8 }}
      className="bg-white rounded-[2rem] p-6 shadow-sm hover:shadow-xl transition-shadow duration-300 border border-brand-cream flex flex-col group relative"
    >
      {/* Image Container */}
      <div className="relative w-full aspect-square rounded-2xl overflow-hidden bg-brand-cream/50 mb-6 flex items-center justify-center">
        <motion.div 
          className="w-full h-full relative"
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.4 }}
        >
          <Image
            src="/images/product-cake.png"
            alt={`${flavor.name} Cake`}
            fill
            className="object-contain p-4 drop-shadow-md"
            sizes="(max-width: 768px) 100vw, 33vw"
          />
        </motion.div>
      </div>

      <div className="flex-1 flex flex-col">
        <h3 className="font-serif text-3xl font-bold text-brand-chocolate mb-2">{flavor.name}</h3>
        <p className="text-brand-cinnamon font-sans text-sm line-clamp-2 min-h-[40px] mb-6">
          {flavor.desc}
        </p>

        {/* Size Toggle */}
        <div className="bg-brand-cream p-1 rounded-full flex relative mb-6">
          <motion.div
            className="absolute top-1 bottom-1 w-[calc(50%-4px)] bg-white rounded-full shadow-sm"
            animate={{ left: size === "0.5" ? "4px" : "calc(50%)" }}
            transition={{ type: "spring", stiffness: 400, damping: 30 }}
          />
          <button
            onClick={() => setSize("0.5")}
            className={`flex-1 min-h-[48px] py-2 text-sm font-medium z-10 transition-colors ${
              size === "0.5" ? "text-brand-chocolate" : "text-brand-cinnamon hover:text-brand-chocolate"
            }`}
          >
            0.5 kg <span className="text-xs opacity-70 ml-1 hidden sm:inline">({size === "0.5" ? "Serves 4-6" : ""})</span>
          </button>
          <button
            onClick={() => setSize("1")}
            className={`flex-1 min-h-[48px] py-2 text-sm font-medium z-10 transition-colors ${
              size === "1" ? "text-brand-chocolate" : "text-brand-cinnamon hover:text-brand-chocolate"
            }`}
          >
            1 kg <span className="text-xs opacity-70 ml-1 hidden sm:inline">({size === "1" ? "Serves 8-10" : ""})</span>
          </button>
        </div>

        {/* Footer Area */}
        <div className="mt-auto flex items-end justify-between">
          <div>
            <p className="text-xs text-brand-cinnamon font-medium mb-1">Price</p>
            <AnimatedPriceFrame price={price} />
          </div>

          <button
            onClick={handleAddToCart}
            disabled={isAdded}
            className={`relative h-12 rounded-full flex items-center justify-center transition-all duration-300 font-bold will-change-transform ${
              isAdded 
                ? "w-12 bg-brand-mint text-brand-chocolate" 
                : "w-32 bg-brand-strawberry text-brand-chocolate hover:bg-brand-strawberry/90 hover:shadow-lg hover:shadow-brand-strawberry/20"
            }`}
          >
            <AnimatePresence mode="wait">
              {isAdded ? (
                <motion.div
                  key="check"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  exit={{ scale: 0 }}
                  transition={{ type: "spring", stiffness: 400, damping: 20 }}
                  className="relative"
                >
                  <motion.svg 
                    xmlns="http://www.w3.org/2000/svg" 
                    width="20" height="20" viewBox="0 0 24 24" fill="none" 
                    stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"
                    className="text-brand-chocolate z-10 relative"
                  >
                    <motion.path
                      d="M20 6 9 17l-5-5"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 0.4, ease: "easeOut", delay: 0.1 }}
                    />
                  </motion.svg>
                  <Confetti />
                </motion.div>
              ) : (
                <motion.div
                  key="cart"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex items-center gap-2"
                >
                  <ShoppingCart className="w-4 h-4" />
                  <span>Add</span>
                </motion.div>
              )}
            </AnimatePresence>
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default function Flavors() {
  return (
    <section className="py-24 bg-white relative">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-serif text-4xl md:text-5xl font-bold text-brand-chocolate mb-4"
          >
            Our Signature Flavors 🎂
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-brand-cinnamon text-lg"
          >
            Our nine carefully crafted recipes are baked fresh daily in our kitchen with premium ingredients and a whole lot of love.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12">
          {flavors.map((flavor, index) => (
            <ProductCard key={flavor.id} flavor={flavor} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
