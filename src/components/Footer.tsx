"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, MapPin, Mail, Phone, Instagram, Facebook, Twitter, Heart, Send } from "lucide-react";
import { CakeSlice } from "lucide-react";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [isFocused, setIsFocused] = useState(false);
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setIsSubscribed(true);
    setTimeout(() => {
      setEmail("");
      setIsSubscribed(false);
    }, 3000);
  };

  const quickLinks = [
    { name: "Our Story", href: "/about" },
    { name: "Cake Menu", href: "/cakes" },
    { name: "Custom Orders", href: "/custom" },
    { name: "FAQ", href: "/faq" },
    { name: "Contact Us", href: "/contact" },
  ];

  return (
    <footer className="relative bg-brand-chocolate text-brand-cream pt-24 pb-12 overflow-hidden mt-12 rounded-t-[3rem] md:rounded-t-[5rem]">
      {/* Decorative SVG background shapes */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-brand-cinnamon/20 rounded-full blur-3xl translate-x-1/2 -translate-y-1/2 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-brand-peach/10 rounded-full blur-3xl -translate-x-1/3 translate-y-1/3 pointer-events-none" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-16">
          
          {/* Brand Column */}
          <div className="space-y-6">
            <Link href="/" className="flex items-center gap-2 group w-max">
              <motion.div
                whileHover={{ rotate: -10, scale: 1.1 }}
                transition={{ type: "spring", stiffness: 400, damping: 10 }}
              >
                <CakeSlice className="w-8 h-8 text-brand-strawberry" />
              </motion.div>
              <span className="font-serif text-2xl font-bold text-white">
                Crumb & Co.
              </span>
            </Link>
            <p className="text-brand-cream/80 text-sm leading-relaxed max-w-xs">
              Artisan whole cakes baked from scratch daily in our cozy local kitchen. Sweetening up your celebrations one crumb at a time.
            </p>
            {/* Social Icons */}
            <div className="flex gap-4 pt-2">
              {[Instagram, Facebook, Twitter].map((Icon, idx) => (
                <motion.a
                  key={idx}
                  href="#"
                  aria-label={Icon.displayName || `Social Media Link ${idx + 1}`}
                  whileHover={{ y: -5, scale: 1.1, color: "#FFB7C5" }} // strawberry hover
                  whileTap={{ scale: 0.95 }}
                  className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white transition-colors"
                >
                  <Icon className="w-5 h-5" />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Quick Links Column */}
          <div>
            <h4 className="font-serif text-xl font-bold text-white mb-6">Quick Links</h4>
            <ul className="space-y-4">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="flex items-center gap-2 group text-brand-cream/80 hover:text-white transition-colors">
                    <motion.span
                      initial={{ x: -5, opacity: 0 }}
                      whileHover={{ x: 0, opacity: 1 }}
                      className="text-brand-strawberry opacity-0"
                    >
                      <ArrowRight className="w-4 h-4" />
                    </motion.span>
                    <span className="group-hover:translate-x-1 transition-transform">{link.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h4 className="font-serif text-xl font-bold text-white mb-6">Visit Us</h4>
            <ul className="space-y-5 text-brand-cream/80 text-sm">
              <li className="flex items-start gap-3 group">
                <motion.div whileHover={{ y: -3, scale: 1.1 }} className="mt-0.5 text-brand-mint">
                  <MapPin className="w-5 h-5" />
                </motion.div>
                <span>123 Baker Street,<br/>Sweet District, SW 12345</span>
              </li>
              <li className="flex items-center gap-3 group">
                <motion.div whileHover={{ scale: 1.1, rotate: 10 }} className="text-brand-peach">
                  <Phone className="w-5 h-5" />
                </motion.div>
                <span>(555) 123-4567</span>
              </li>
              <li className="flex items-center gap-3 group">
                <motion.div whileHover={{ scale: 1.1, rotate: -10 }} className="text-brand-yellow">
                  <Mail className="w-5 h-5" />
                </motion.div>
                <span>hello@crumbandco.com</span>
              </li>
            </ul>
          </div>

          {/* Newsletter Form */}
          <div>
            <h4 className="font-serif text-xl font-bold text-white mb-6">Sweet Updates ✨</h4>
            <p className="text-brand-cream/80 text-sm mb-6">
              Join our family for exclusive flavor drops and a sweet 10% off your first cake order.
            </p>
            
            <form onSubmit={handleSubscribe} className="relative max-w-sm">
              <div className="relative">
                {/* Floating Label */}
                <motion.label
                  animate={{
                    y: isFocused || email ? -24 : 14,
                    scale: isFocused || email ? 0.85 : 1,
                    color: isFocused || email ? "#FFB7C5" : "rgba(255, 248, 240, 0.6)",
                  }}
                  className="absolute left-4 origin-left pointer-events-none transition-colors"
                >
                  Email Address
                </motion.label>
                
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  onFocus={() => setIsFocused(true)}
                  onBlur={() => setIsFocused(false)}
                  className="w-full bg-white/5 border border-white/20 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-brand-strawberry focus:bg-white/10 transition-all font-sans"
                  required
                />
                
                {/* Submit Button */}
                <button
                  type="submit"
                  aria-label="Subscribe to newsletter"
                  disabled={isSubscribed || !email}
                  className={`absolute right-1 top-1 bottom-1 px-4 rounded-lg font-medium transition-all ${
                    isSubscribed 
                      ? "bg-brand-mint text-brand-chocolate" 
                      : "bg-brand-strawberry text-white hover:bg-brand-strawberry/90 disabled:opacity-50 disabled:hover:bg-brand-strawberry"
                  }`}
                >
                  <AnimatePresence mode="wait">
                    {isSubscribed ? (
                      <motion.div
                        key="check"
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="flex flex-col items-center justify-center transform"
                      >
                        <motion.span animate={{ y: [0, -5, 0] }} transition={{ duration: 0.5 }}>✓</motion.span>
                      </motion.div>
                    ) : (
                      <motion.div
                        key="send"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                      >
                        <Send className="w-4 h-4" />
                      </motion.div>
                    )}
                  </AnimatePresence>
                </button>
              </div>
            </form>
          </div>

        </div>

        {/* Copyright Area */}
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-brand-cream/60">
          <p>© {new Date().getFullYear()} Crumb & Co. Artisan Bakery. All rights reserved.</p>
          <p className="flex items-center gap-1.5 font-medium">
            Baked with 
            <motion.span
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
            >
              <Heart className="w-4 h-4 text-brand-strawberry fill-brand-strawberry" />
            </motion.span>
            in our hometown.
          </p>
        </div>
      </div>
    </footer>
  );
}
