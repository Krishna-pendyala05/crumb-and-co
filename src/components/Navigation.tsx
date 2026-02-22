"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { ShoppingBag, Menu, X, CakeSlice } from "lucide-react";
import { useCartStore } from "@/store/cartStore";

const links = [
  { href: "/", label: "Home" },
  { href: "/#cakes", label: "Our Cakes" },
  { href: "/#custom", label: "Custom Orders" },
  { href: "/#about", label: "About" },
  { href: "/#contact", label: "Contact" },
];

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const [clickedSection, setClickedSection] = useState<string | null>(null);
  const pathname = usePathname();
  const { items, isAnimating, resetAnimation } = useCartStore();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);

    // Setup IntersectionObserver for active link highlighting
    const observer = new IntersectionObserver((entries) => {
      // Find the intersecting entry with the highest intersection ratio
      const visibleEntries = entries.filter(entry => entry.isIntersecting);
      
      if (visibleEntries.length > 0) {
        // Sort by how much of the element is visible
        visibleEntries.sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        const mostVisible = visibleEntries[0];
        
        // Only update if we haven't recently clicked a link (prevents jumping during scroll)
        if (!clickedSection) {
          setActiveSection(`/#${mostVisible.target.id}`);
        }
      }
    }, { 
      threshold: [0.1, 0.5, 0.9], // Trigger at multiple visibility points
      rootMargin: "-20% 0px -40% 0px" // Adjusted to trigger earlier when scrolling down
    });

    // Try observing all the section ids
    const sectionIds = ["home", "cakes", "custom", "about", "contact"];
    sectionIds.forEach(id => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
      observer.disconnect();
    };
  }, [pathname, clickedSection]);

  // Reset clicked section after smooth scrolling finishes
  useEffect(() => {
    if (clickedSection) {
      const timeout = setTimeout(() => {
        setClickedSection(null);
      }, 1000); // Wait 1 second for scroll to complete
      return () => clearTimeout(timeout);
    }
  }, [clickedSection]);

  // Use framer motion to shake context when cart animates
  return (
    <header
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-brand-cream/80 backdrop-blur-md shadow-sm py-4"
          : "bg-transparent py-6"
      }`}
    >
      <div className="container mx-auto px-4 flex items-center justify-between relative">
        {/* Logo */}
        <div className="flex-1 flex justify-start">
          <Link href="/" className="flex items-center gap-2 group w-max">
            <motion.div
              whileHover={{ rotate: -10, scale: 1.1 }}
              transition={{ type: "spring", stiffness: 400, damping: 10 }}
            >
              <CakeSlice className="w-8 h-8 text-brand-strawberry" />
            </motion.div>
            <span className="font-serif text-2xl font-bold text-brand-chocolate whitespace-nowrap">
              Crumb & Co.
            </span>
          </Link>
        </div>

        {/* Desktop Links (Absolutely Centered for perfect alignment) */}
        <nav className="absolute left-1/2 -translate-x-1/2 hidden md:flex items-center gap-8 w-max">
          {links.map((link) => {
            // Determine if active: 
            // - If it's the home link ("/") and activeSection is "/#home" or we are at top
            // - Placed links directly match activeSection
            const isActive = link.href === "/" ? activeSection === "/#home" || activeSection === "" : activeSection === link.href;

            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => {
                  setActiveSection(link.href);
                  setClickedSection(link.href);
                }}
                className={`relative font-sans transition-colors group py-2 font-medium ${
                  isActive ? "text-brand-chocolate" : "text-brand-chocolate/80 hover:text-brand-chocolate"
                }`}
              >
                {link.label}
                {/* Grow from center underline effect */}
                <span
                  className={`absolute bottom-0 left-1/2 -translate-x-1/2 h-0.5 bg-brand-strawberry transition-all duration-300 ${
                    isActive ? "w-full" : "w-0 group-hover:w-full"
                  }`}
                />
              </Link>
            )
          })}
        </nav>

        {/* Action Area */}
        <div className="flex-1 flex justify-end items-center gap-4">
          {/* Cart Icon */}
          <motion.button
            className="relative p-2 text-brand-chocolate hover:text-brand-strawberry transition-colors"
            animate={isAnimating ? { rotate: [0, -10, 10, -10, 10, 0] } : {}}
            transition={{ duration: 0.5 }}
            onAnimationComplete={resetAnimation}
            aria-label="Cart"
          >
            <ShoppingBag className="w-6 h-6" />
            <AnimatePresence>
              {items > 0 && (
                <motion.span
                  key="cart-badge"
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0, opacity: 0 }}
                  className="absolute -top-1 -right-1 bg-brand-strawberry text-white text-xs font-bold w-5 h-5 flex items-center justify-center rounded-full"
                >
                  {items}
                </motion.span>
              )}
            </AnimatePresence>
          </motion.button>

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden p-2 text-brand-chocolate"
            onClick={() => setIsMobileMenuOpen(true)}
            aria-label="Open Menu"
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-brand-chocolate/50 z-40 md:hidden"
              onClick={() => setIsMobileMenuOpen(false)}
            />
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", bounce: 0, duration: 0.4 }}
              className="fixed bottom-0 left-0 w-full bg-brand-cream rounded-t-[2rem] border-t border-brand-peach z-50 shadow-[0_-10px_40px_rgba(0,0,0,0.1)] md:hidden overflow-hidden"
            >
              <div className="p-4 flex justify-end pb-0">
                <button
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="p-3 bg-white/50 rounded-full text-brand-chocolate hover:text-brand-strawberry hover:bg-white transition-colors"
                  aria-label="Close Menu"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
              <nav className="flex flex-col px-8 py-6 pb-12 gap-6 items-center">
                {links.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="font-serif text-3xl font-bold text-brand-chocolate hover:text-brand-strawberry transition-colors w-full text-center"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
