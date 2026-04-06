"use client";

import { motion } from "framer-motion";

export default function Footer() {
  return (
    <footer className="py-24 bg-[#FDFCF0] border-t border-primary/5">
      <div className="container mx-auto px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-16 mb-24">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-8">
              <span className="font-luxury text-3xl tracking-[0.2em] font-light">AURA</span>
              <span className="font-calligraphy text-3xl text-rose -ml-1 mt-1">Beauty</span>
            </div>
            <p className="text-primary/40 text-sm font-light max-w-sm leading-relaxed uppercase tracking-[0.2em] mb-12">
              Defining the new standard of conscious luxury. Botanical science meets high-fashion artistry.
            </p>
            <div className="flex gap-8 text-[10px] font-black uppercase tracking-[0.3em] text-primary/60">
              <a href="#" className="hover:text-rose transition-colors">Instagram</a>
              <a href="#" className="hover:text-rose transition-colors">Pinterest</a>
              <a href="#" className="hover:text-rose transition-colors">Vogue</a>
            </div>
          </div>

          <div>
            <h4 className="font-luxury text-xs uppercase tracking-[0.4em] text-primary mb-8">Experience</h4>
            <ul className="space-y-4 text-[10px] font-medium uppercase tracking-[0.2em] text-primary/40">
              <li><a href="#" className="hover:text-rose transition-colors">The Essence</a></li>
              <li><a href="#" className="hover:text-rose transition-colors">Global Boutiques</a></li>
              <li><a href="#" className="hover:text-rose transition-colors">Virtual Rituals</a></li>
              <li><a href="#" className="hover:text-rose transition-colors">Sustainability</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-luxury text-xs uppercase tracking-[0.4em] text-primary mb-8">Concierge</h4>
            <ul className="space-y-4 text-[10px] font-medium uppercase tracking-[0.2em] text-primary/40">
              <li><a href="#" className="hover:text-rose transition-colors">Orders & Returns</a></li>
              <li><a href="#" className="hover:text-rose transition-colors">Size Guide</a></li>
              <li><a href="#" className="hover:text-rose transition-colors">Ingredients</a></li>
              <li><a href="#" className="hover:text-rose transition-colors">Contact Us</a></li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center gap-8 pt-12 border-t border-primary/5">
          <p className="text-[10px] text-primary/30 uppercase tracking-[0.2em]">© 2026 AURA Beauty International. All Rights Reserved.</p>
          <div className="font-calligraphy text-2xl text-primary/20 italic">Designed with love for the feminine spirit</div>
        </div>
      </div>
    </footer>
  );
}
