"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Products from "@/components/Products";
import { motion } from "framer-motion";

export default function ProductsPage() {
  return (
    <main className="bg-[#FDFCF0] min-h-screen">
      <Navbar />
      <div className="pt-40 pb-20 container mx-auto px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-24"
        >
          <span className="font-calligraphy text-4xl text-rose mb-4 block">The Full Collection</span>
          <h1 className="font-luxury text-6xl md:text-8xl uppercase tracking-tight">Ethereal Beauty.</h1>
        </motion.div>

        <Products />

        <div className="mt-32 max-w-4xl mx-auto glass-beauty p-12 md:p-24 rounded-[3rem] text-center border border-primary/5">
          <span className="font-calligraphy text-3xl text-rose mb-6 block">Personalized Rituals</span>
          <h2 className="font-luxury text-4xl mb-8 uppercase tracking-widest">Find Your Glow</h2>
          <p className="text-primary/40 font-luxury uppercase tracking-[0.2em] text-xs leading-loose mb-12">
            Book a digital consultation with our global beauty concierge to discover the products perfectly suited for your unique aura.
          </p>
          <button className="btn-luxury">Consult with an expert</button>
        </div>
      </div>
      <Footer />
    </main>
  );
}
