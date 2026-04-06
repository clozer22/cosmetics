"use client";

import { useCart } from "@/context/CartContext";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import Link from "next/link";
import { X, Sparkles } from "lucide-react";

export default function CheckoutPage() {
  const { cart, removeFromCart, clearCart } = useCart();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const subtotal = cart.reduce((total, item) => total + (parseFloat(item.price.replace("$", "")) * item.quantity), 0);

  const handleCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate transaction
    setTimeout(() => {
      setIsSubmitting(false);
      setShowSuccess(true);
      clearCart();
    }, 2000);
  };

  return (
    <main className="bg-[#FDFCF0] min-h-screen flex flex-col">
      <Navbar />
      
      <div className="pt-40 pb-20 container mx-auto px-8 flex-grow">
        <div className="text-center mb-16">
          <span className="font-calligraphy text-4xl text-rose mb-4 block">Your Selection</span>
          <h1 className="font-luxury text-5xl md:text-6xl uppercase tracking-tight">Checkout</h1>
        </div>

        {cart.length === 0 && !showSuccess && (
          <div className="text-center py-20 glass-beauty max-w-2xl mx-auto rounded-[3rem]">
            <p className="text-primary/60 font-luxury text-xl mb-8">Your beauty bag is currently empty.</p>
            <Link href="/products">
              <button className="btn-luxury">Explore Collection</button>
            </Link>
          </div>
        )}

        {cart.length > 0 && !showSuccess && (
          <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Cart Items */}
            <div>
              <h2 className="font-luxury text-2xl uppercase tracking-widest mb-8 border-b border-primary/10 pb-4">Bag Details</h2>
              <div className="space-y-8">
                {cart.map((item) => (
                  <div key={item.id} className="flex justify-between items-center group">
                    <div>
                      <h4 className="font-luxury text-xl tracking-wide group-hover:text-rose transition-colors">{item.name}</h4>
                      <p className="text-xs text-primary/40 uppercase tracking-widest mt-1">Qty: {item.quantity}</p>
                    </div>
                    <div className="flex items-center gap-6">
                      <span className="font-luxury text-xl text-primary/80">${(parseFloat(item.price.replace("$", "")) * item.quantity).toFixed(2)}</span>
                      <button 
                        onClick={() => removeFromCart(item.id)}
                        className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-primary/40 hover:text-rose hover:bg-rose/10 transition-colors"
                      >
                         <X className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-12 pt-8 border-t border-primary/10 space-y-4 font-luxury">
                 <div className="flex justify-between text-primary/60 text-lg">
                   <span>Subtotal</span>
                   <span>${subtotal.toFixed(2)}</span>
                 </div>
                 <div className="flex justify-between text-primary/60 text-lg">
                   <span>Shipping</span>
                   <span>Complimentary</span>
                 </div>
                 <div className="flex justify-between text-3xl font-medium pt-4">
                   <span>Total</span>
                   <span>${subtotal.toFixed(2)}</span>
                 </div>
              </div>
            </div>

            {/* Fake Transaction Form */}
            <div className="glass-beauty p-8 md:p-12 rounded-[3rem]">
              <h2 className="font-luxury text-2xl uppercase tracking-widest mb-8 border-b border-primary/10 pb-4">Secure Payment</h2>
              <form onSubmit={handleCheckout} className="space-y-6">
                <div>
                  <label className="block text-[10px] uppercase tracking-[0.2em] text-primary/60 mb-2">Email Address</label>
                  <input type="email" required placeholder="concierge@aurabeauty.com" className="w-full bg-transparent border-b border-primary/20 pb-2 outline-none font-sans focus:border-rose transition-colors" />
                </div>
                
                <div className="pt-4">
                  <label className="block text-[10px] uppercase tracking-[0.2em] text-primary/60 mb-2">Card Details (Demo)</label>
                  <input type="text" placeholder="0000 0000 0000 0000" className="w-full bg-transparent border-b border-primary/20 pb-2 outline-none font-sans focus:border-rose transition-colors mb-6" />
                  
                  <div className="grid grid-cols-2 gap-6">
                    <input type="text" placeholder="MM/YY" className="bg-transparent border-b border-primary/20 pb-2 outline-none font-sans focus:border-rose transition-colors" />
                    <input type="text" placeholder="CVC" className="bg-transparent border-b border-primary/20 pb-2 outline-none font-sans focus:border-rose transition-colors" />
                  </div>
                </div>

                <div className="pt-8">
                  <button 
                    type="submit" 
                    disabled={isSubmitting}
                    className="btn-luxury w-full flex justify-center items-center gap-3"
                  >
                    {isSubmitting ? (
                      <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1, ease: "linear" }}>
                        <Sparkles className="w-5 h-5 text-cream" />
                      </motion.div>
                    ) : "Complete Purchase"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>

      <AnimatePresence>
        {showSuccess && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-primary/20 backdrop-blur-sm"
            />
            
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              className="relative glass-beauty p-12 md:p-20 rounded-[3rem] max-w-2xl w-full text-center shadow-2xl border border-white/50 bg-[#FDFCF0]/90"
            >
              <div className="w-20 h-20 bg-rose/10 flex justify-center items-center rounded-full mx-auto mb-8">
                 <Sparkles className="w-8 h-8 text-rose" />
              </div>
              <span className="font-calligraphy text-4xl text-rose mb-4 block">Elegance Reserved</span>
              <h2 className="font-luxury text-4xl uppercase tracking-widest mb-6">Payment Successful</h2>
              <p className="text-primary/60 font-sans leading-relaxed mb-10 max-w-sm mx-auto">
                Your bespoke selection has been confirmed. A receipt and tracking details will arrive in your ethereal inbox shortly.
              </p>
              
              <Link href="/">
                <button className="btn-luxury">Return to Homepage</button>
              </Link>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <Footer />
    </main>
  );
}
