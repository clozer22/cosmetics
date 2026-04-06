"use client";

import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { Menu, X, ShoppingBag } from "lucide-react";
import { useState } from "react";
import { useCart } from "@/context/CartContext";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { cart } = useCart();
  
  const totalItems = cart.reduce((total, item) => total + item.quantity, 0);

  return (
    <motion.nav
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      className="fixed top-0 left-0 right-0 z-50 flex justify-center pt-8 px-6"
    >
      <div className="container mx-auto flex items-center justify-between glass-beauty px-8 py-4 rounded-full border border-white/40 shadow-[0_8px_32px_rgba(45,45,45,0.05)]">
        <Link href="/" className="flex items-center gap-2">
          <span className="font-luxury text-2xl tracking-[0.2em] font-light">AURA</span>
          <span className="font-calligraphy text-2xl text-rose -ml-1 mt-1">Beauty</span>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-12 text-[10px] uppercase tracking-[0.3em] font-medium text-primary/60">
          <Link href="/" className="hover:text-rose transition-colors">Essence</Link>
          <Link href="/products" className="hover:text-rose transition-colors">Collection</Link>
          <Link href="#rituals" className="hover:text-rose transition-colors">Rituals</Link>
          <Link href="#concierge" className="hover:text-rose transition-colors">Concierge</Link>
        </div>

        <div className="flex items-center gap-6">
          <Link href="/checkout" className="relative group">
            <ShoppingBag className="w-5 h-5 text-primary/80 group-hover:text-rose transition-colors" />
            {totalItems > 0 && (
              <span className="absolute -top-1 -right-1 bg-rose text-[8px] text-cream w-3.5 h-3.5 flex items-center justify-center rounded-full">
                {totalItems}
              </span>
            )}
          </Link>
          
          <button 
            className="md:hidden text-primary/80"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="absolute top-full left-6 right-6 mt-4 glass-beauty rounded-3xl p-8 md:hidden shadow-2xl"
          >
            <div className="flex flex-col gap-6 text-xs uppercase tracking-[0.3em] font-medium text-center">
              <Link href="/" onClick={() => setIsOpen(false)}>Essence</Link>
              <Link href="#products" onClick={() => setIsOpen(false)}>Collection</Link>
              <Link href="#rituals" onClick={() => setIsOpen(false)}>Rituals</Link>
              <Link href="#concierge" onClick={() => setIsOpen(false)}>Concierge</Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
