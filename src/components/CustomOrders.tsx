"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Check, ArrowRight, X, Calendar, Camera } from "lucide-react";

const features = [
  "Same 9 delicious signature flavors",
  "Custom designs, toppers, & messages",
  "Dietary accommodations (eggless, gluten-free)",
  "Please give us 72 hours notice to craft your custom cake",
];

const flavors = [
  "Pineapple", "Chocolate", "Dark Fantasy", "Chocochip", 
  "Black Forest", "Blueberry", "Red Velvet", "Rasmalai", "Kajukatli"
];

// Multi-step Form Modal Component
const CustomOrderModal = ({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) => {
  const [step, setStep] = useState(1);
  const [selectedFlavor, setSelectedFlavor] = useState("");
  const [designNotes, setDesignNotes] = useState("");
  const [date, setDate] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Get date 3 days from now for min attribute
  const minDate = new Date();
  minDate.setDate(minDate.getDate() + 3);
  const minDateString = minDate.toISOString().split('T')[0];

  const handleNext = () => setStep(s => Math.min(s + 1, 4));
  const handleBack = () => setStep(s => Math.max(s - 1, 1));
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setStep(5); // Success step
    }, 1500);
  };

  const resetAndClose = () => {
    setTimeout(() => {
      setStep(1);
      setSelectedFlavor("");
      setDesignNotes("");
      setDate("");
    }, 300); // Wait for modal close animation
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-brand-chocolate/40 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto"
            onClick={resetAndClose}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-3xl shadow-2xl w-full max-w-2xl overflow-hidden relative"
            >
              {/* Header */}
              <div className="bg-brand-cream border-b border-brand-peach/50 px-6 py-4 flex items-center justify-between">
                <h3 className="font-serif text-2xl font-bold text-brand-chocolate">Custom Order</h3>
                <button onClick={resetAndClose} aria-label="Close modal" className="p-2 text-brand-cinnamon hover:text-brand-strawberry bg-white rounded-full transition-colors">
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Progress Bar */}
              {step < 5 && (
                <div className="h-1 bg-brand-cream w-full">
                  <motion.div 
                    className="h-full bg-brand-strawberry"
                    initial={{ width: `${((step - 1) / 4) * 100}%` }}
                    animate={{ width: `${(step / 4) * 100}%` }}
                    transition={{ duration: 0.3 }}
                  />
                </div>
              )}

              {/* Content area */}
              <div className="p-6 md:p-8 min-h-[400px]">
                <AnimatePresence mode="wait">
                  
                  {/* Step 1: Flavor Selection */}
                  {step === 1 && (
                    <motion.div key="step1" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-6">
                      <h4 className="font-sans text-xl font-bold text-brand-chocolate">1. Choose a Base Flavor</h4>
                      <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                        {flavors.map(flavor => (
                          <button
                            key={flavor}
                            onClick={() => setSelectedFlavor(flavor)}
                            className={`p-4 rounded-xl border-2 text-sm font-medium transition-all ${
                              selectedFlavor === flavor 
                                ? "border-brand-strawberry bg-brand-strawberry/5 text-brand-strawberry" 
                                : "border-brand-cream text-brand-cinnamon hover:border-brand-peach hover:bg-brand-cream"
                            }`}
                          >
                            {flavor}
                          </button>
                        ))}
                      </div>
                      <div className="flex justify-end pt-4">
                        <button 
                          onClick={handleNext} 
                          disabled={!selectedFlavor}
                          className="px-6 py-3 bg-brand-chocolate text-white rounded-full font-medium disabled:opacity-50 disabled:cursor-not-allowed hover:bg-brand-chocolate/90 flex items-center gap-2 transition-all"
                        >
                          Next Step <ArrowRight className="w-4 h-4" />
                        </button>
                      </div>
                    </motion.div>
                  )}

                  {/* Step 2: Custom Design */}
                  {step === 2 && (
                    <motion.div key="step2" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-6">
                      <h4 className="font-sans text-xl font-bold text-brand-chocolate">2. Design & Details</h4>
                      <div className="space-y-4">
                        <div>
                          <label className="block text-sm font-medium text-brand-cinnamon mb-2">Describe your vision (colors, theme, message)</label>
                          <textarea 
                            value={designNotes}
                            onChange={(e) => setDesignNotes(e.target.value)}
                            rows={4}
                            className="w-full border-2 border-brand-cream rounded-xl p-4 focus:outline-none focus:border-brand-peach text-brand-chocolate resize-none"
                            placeholder="I'd love a pastel magical theme with 'Happy 5th Birthday Mia' written on top..."
                          />
                        </div>
                        <div className="border-2 border-dashed border-brand-cream rounded-xl p-6 text-center hover:bg-brand-cream/50 transition-colors cursor-pointer group">
                          <Camera className="w-8 h-8 text-brand-peach mx-auto mb-2 group-hover:text-brand-strawberry transition-colors" />
                          <p className="text-sm font-medium text-brand-cinnamon">Upload reference images</p>
                          <p className="text-xs text-brand-cinnamon/60 mt-1">PNG, JPG up to 5MB (Optional)</p>
                        </div>
                      </div>
                      <div className="flex justify-between pt-4">
                        <button onClick={handleBack} className="px-6 py-3 text-brand-cinnamon hover:text-brand-chocolate font-medium transition-colors">Back</button>
                        <button 
                          onClick={handleNext} 
                          disabled={!designNotes.trim()}
                          className="px-6 py-3 bg-brand-chocolate text-white rounded-full font-medium disabled:opacity-50 hover:bg-brand-chocolate/90 flex items-center gap-2 transition-all"
                        >
                          Next Step <ArrowRight className="w-4 h-4" />
                        </button>
                      </div>
                    </motion.div>
                  )}

                  {/* Step 3: Pickup Details */}
                  {step === 3 && (
                    <motion.div key="step3" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-6">
                      <h4 className="font-sans text-xl font-bold text-brand-chocolate">3. Pickup Date</h4>
                      <p className="text-sm text-brand-cinnamon bg-brand-yellow/20 p-3 rounded-lg border border-brand-yellow/30 flex gap-2">
                        <span>ℹ️</span> We need a little extra time for custom magic. Please allow at least 72 hours notice.
                      </p>
                      <div>
                        <label className="block text-sm font-medium text-brand-cinnamon mb-2">Select Date</label>
                        <div className="relative">
                          <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-peach w-5 h-5 pointer-events-none" />
                          <input 
                            type="date"
                            min={minDateString}
                            value={date}
                            onChange={(e) => setDate(e.target.value)}
                            className="w-full border-2 border-brand-cream rounded-xl pl-12 pr-4 py-4 focus:outline-none focus:border-brand-peach text-brand-chocolate"
                          />
                        </div>
                      </div>
                      <div className="flex justify-between pt-10">
                        <button onClick={handleBack} className="px-6 py-3 text-brand-cinnamon hover:text-brand-chocolate font-medium transition-colors">Back</button>
                        <button 
                          onClick={handleNext} 
                          disabled={!date}
                          className="px-6 py-3 bg-brand-chocolate text-white rounded-full font-medium disabled:opacity-50 hover:bg-brand-chocolate/90 flex items-center gap-2 transition-all"
                        >
                          Review <ArrowRight className="w-4 h-4" />
                        </button>
                      </div>
                    </motion.div>
                  )}

                  {/* Step 4: Review */}
                  {step === 4 && (
                    <motion.div key="step4" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-6 h-full flex flex-col">
                      <h4 className="font-sans text-xl font-bold text-brand-chocolate">4. Review Request</h4>
                      
                      <div className="bg-brand-cream/50 rounded-2xl p-6 space-y-4 flex-1 border border-brand-cream">
                        <div className="flex justify-between border-b border-white pb-3">
                          <span className="text-brand-cinnamon text-sm">Base Flavor</span>
                          <span className="font-bold text-brand-chocolate">{selectedFlavor}</span>
                        </div>
                        <div className="flex justify-between border-b border-white pb-3">
                          <span className="text-brand-cinnamon text-sm">Pickup Date</span>
                          <span className="font-bold text-brand-chocolate">{new Date(date).toLocaleDateString()}</span>
                        </div>
                        <div>
                          <span className="text-brand-cinnamon text-sm block mb-1">Design Notes</span>
                          <p className="text-sm text-brand-chocolate p-3 bg-white rounded-lg italic border border-brand-peach/30">&quot;{designNotes}&quot;</p>
                        </div>
                      </div>

                      <div className="flex justify-between pt-4">
                        <button onClick={handleBack} disabled={isSubmitting} className="px-6 py-3 text-brand-cinnamon hover:text-brand-chocolate font-medium transition-colors">Back</button>
                        <button 
                          onClick={handleSubmit} 
                          disabled={isSubmitting}
                          className="px-8 py-3 bg-brand-strawberry tracking-wide text-brand-chocolate rounded-full font-bold hover:bg-brand-strawberry/90 hover:shadow-lg hover:shadow-brand-strawberry/20 flex items-center justify-center min-w-[160px] transition-all will-change-transform"
                        >
                          {isSubmitting ? (
                            <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                          ) : (
                            "Submit Request"
                          )}
                        </button>
                      </div>
                    </motion.div>
                  )}

                  {/* Step 5: Success */}
                  {step === 5 && (
                    <motion.div key="step5" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="flex flex-col items-center justify-center py-10 text-center space-y-4">
                      <motion.div 
                        initial={{ scale: 0 }} 
                        animate={{ scale: 1, rotate: [0, 10, -10, 0] }} 
                        transition={{ type: "spring", bounce: 0.5, delay: 0.2 }}
                        className="w-20 h-20 bg-brand-mint text-brand-chocolate rounded-full flex items-center justify-center mb-4 shadow-xl shadow-brand-mint/30"
                      >
                        <Check className="w-10 h-10" />
                      </motion.div>
                      <h4 className="font-serif text-3xl font-bold text-brand-chocolate">Request Received! ✨</h4>
                      <p className="text-brand-cinnamon max-w-sm">
                        We&apos;ve received your beautiful request! Our head baker will review the details and get back to you within 24 hours to plan your dreamy cake.
                      </p>
                      <button 
                        onClick={resetAndClose}
                        className="mt-8 px-8 py-3 bg-brand-chocolate text-white rounded-full font-medium hover:bg-brand-chocolate/90 transition-all"
                      >
                        Done
                      </button>
                    </motion.div>
                  )}

                </AnimatePresence>
              </div>
            </motion.div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default function CustomOrders() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <section className="py-24 bg-brand-cream relative overflow-hidden">
      {/* Decorative Blob */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-brand-peach/20 rounded-l-full mix-blend-multiply blur-3xl pointer-events-none" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="flex flex-col-reverse lg:flex-row items-center gap-16">
          
          {/* Left: Illustration */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="w-full lg:w-1/2 relative"
          >
            <div className="relative aspect-square max-w-lg mx-auto">
              <div className="absolute inset-0 bg-white rounded-full scale-[0.8] shadow-2xl opacity-50 blur-lg" />
              <Image 
                src="/images/baker.png" 
                alt="Baker decorating custom cake" 
                fill 
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-contain relative z-10 drop-shadow-xl"
              />
              
              {/* Floating decorators */}
              <motion.div 
                animate={{ y: [-10, 10, -10] }} 
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-10 right-10 z-20"
              >
                <div className="bg-brand-strawberry text-white p-3 rounded-full shadow-lg">✨</div>
              </motion.div>
              <motion.div 
                animate={{ y: [10, -10, 10] }} 
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="absolute bottom-20 left-10 z-20"
              >
                <div className="bg-brand-mint text-brand-chocolate p-3 rounded-full shadow-lg">🎨</div>
              </motion.div>
            </div>
          </motion.div>

          {/* Right: Content */}
          <div className="w-full lg:w-1/2 space-y-8 text-center lg:text-left">
            <div>
              <motion.h2 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="font-serif text-4xl md:text-5xl font-bold text-brand-chocolate mb-6"
              >
                Make It Yours ✨
              </motion.h2>
              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="text-lg text-brand-cinnamon leading-relaxed"
              >
                Love our dreamy flavors but want your own design? We happily accept custom orders with any of our 9 signature flavors. Choose your style, and we&apos;ll bake the magic into a velvety masterpiece.
              </motion.p>
            </div>

            <motion.ul 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={{
                hidden: { opacity: 0 },
                visible: { opacity: 1, transition: { staggerChildren: 0.15 } }
              }}
              className="space-y-4 max-w-md mx-auto lg:mx-0 text-left"
            >
              {features.map((feature, i) => (
                <motion.li 
                  key={i} 
                  variants={{
                    hidden: { opacity: 0, x: -20 },
                    visible: { opacity: 1, x: 0, transition: { type: "spring" } }
                  }}
                  className="flex items-center gap-4 bg-white/50 p-4 rounded-2xl border border-white backdrop-blur-sm"
                >
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-brand-mint flex items-center justify-center text-brand-chocolate shadow-sm">
                    <Check className="w-4 h-4" />
                  </div>
                  <span className="font-medium text-brand-chocolate">{feature}</span>
                </motion.li>
              ))}
            </motion.ul>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="pt-4"
            >
              <button 
                onClick={() => setIsModalOpen(true)}
                className="px-8 py-4 bg-brand-strawberry text-brand-chocolate rounded-full font-bold shadow-lg shadow-brand-strawberry/30 hover:shadow-brand-strawberry/50 hover:-translate-y-1 transition-all inline-flex items-center gap-2 group will-change-transform"
              >
                Start Custom Order
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
            </motion.div>
          </div>

        </div>
      </div>

      <CustomOrderModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </section>
  );
}
