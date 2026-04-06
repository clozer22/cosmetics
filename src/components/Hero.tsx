"use client";

import { motion } from "framer-motion";
import { ChevronRight } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-24 overflow-hidden bg-[#FDFCF0]">
      {/* Decorative Elements */}
      <div className="absolute top-0 right-0 w-[60%] h-full opacity-20 pointer-events-none">
        <div className="absolute top-[20%] right-[-10%] w-[800px] h-[800px] bg-rose/20 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] left-0 w-[600px] h-[600px] bg-accent/10 rounded-full blur-[100px]" />
      </div>

      <div className="container mx-auto px-8 relative z-10">
        <div className="max-w-4xl">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            className="inline-block"
          >
            <span className="font-calligraphy text-4xl md:text-6xl text-rose mb-6 block">Timeless Essence</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="font-luxury text-6xl md:text-8xl lg:text-[10rem] leading-[0.9] tracking-tight mb-12"
          >
            PURE RADIANCE, <br />
            <span className="italic font-light">UNVEILED.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="text-primary/60 text-lg md:text-xl font-light max-w-xl leading-relaxed mb-16 uppercase tracking-widest"
          >
            Handcrafted luxury cosmetics designed to highlight your natural aura. Sustainable, vegan, and undeniably you.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.8 }}
            className="flex flex-col sm:flex-row items-center gap-10"
          >
            <button className="btn-luxury group">
              Explore Collection
              <ChevronRight className="inline-block ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
            
            <div className="flex items-center gap-4">
              <div className="h-[1px] w-12 bg-primary/20" />
              <span className="font-calligraphy text-2xl text-primary/40 italic">Signature Rituals</span>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Side Brand Text */}
      <div className="absolute right-12 bottom-24 hidden lg:block overflow-hidden">
        <motion.div
          animate={{ x: [0, -100] }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="whitespace-nowrap font-luxury text-[15rem] leading-none opacity-[0.02] uppercase tracking-[0.2em] font-black"
        >
          AURA BEAUTY AURA BEAUTY AURA BEAUTY
        </motion.div>
      </div>
    </section>
  );
}
