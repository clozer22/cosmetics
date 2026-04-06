"use client";

import { motion } from "framer-motion";
import { Plus, Heart, Droplets, Sparkles, SunDim, Flower2 } from "lucide-react";
import { useCart } from "@/context/CartContext";

const products = [
  {
    id: 1,
    name: "VELVET PETAL",
    category: "Lip Serum",
    price: "$48.00",
    color: "Soft Rose",
    accent: "bg-[#E76F51]",
    icon: Droplets
  },
  {
    id: 2,
    name: "GOLDEN HOUR",
    category: "Luminous Oil",
    price: "$72.00",
    color: "Champagne Gold",
    accent: "bg-[#E9C46A]",
    icon: SunDim
  },
  {
    id: 3,
    name: "NIGHT MAGIC",
    category: "Restorative Cream",
    price: "$85.00",
    color: "Moonlight",
    accent: "bg-slate-300",
    icon: Sparkles
  },
  {
    id: 4,
    name: "ETHEREAL GLOW",
    category: "Hydration Mist",
    price: "$42.00",
    color: "Pearl White",
    accent: "bg-pink-200",
    icon: Flower2
  }
];

export default function Products() {
  const { addToCart } = useCart();
  
  return (
    <section className="py-32 bg-white" id="products">
      <div className="container mx-auto px-8">
        <div className="flex flex-col md:flex-row justify-between items-baseline mb-24 gap-8">
          <div className="max-w-2xl">
            <motion.span
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              className="text-rose font-calligraphy text-3xl mb-4 block"
            >
              The Collection
            </motion.span>
            <h2 className="font-luxury text-5xl md:text-7xl tracking-tight leading-none mb-8">CURATED <br />ELEGANCE.</h2>
          </div>
          <p className="text-primary/40 font-luxury uppercase tracking-[0.3em] text-xs max-w-xs leading-loose">
            Exploration of texture and light. Each piece is a masterpiece of botanical science.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
          {products.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.8 }}
              className="group"
            >
              <div className="relative aspect-[3/4] bg-[#FDFCF0] rounded-beauty overflow-hidden mb-8 border border-[#2D2D2D08] transition-all duration-700 group-hover:shadow-[0_20px_40px_rgba(45,45,45,0.05)]">
                <div className="absolute inset-0 bg-gradient-to-b from-transparent to-rose/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                
                {/* Abstract Product Representation */}
                <div className="absolute inset-0 flex items-center justify-center p-12">
                   <div className={`w-32 h-48 ${product.accent} opacity-20 blur-3xl group-hover:scale-125 transition-transform duration-1000 absolute`} />
                   
                   <div className="relative z-10 flex items-center justify-center transform group-hover:scale-110 transition-transform duration-700">
                     <product.icon className="w-32 h-32 text-primary/60" strokeWidth={1} />
                   </div>
                </div>

                <div className="absolute top-6 right-6 flex flex-col gap-4 opacity-0 group-hover:opacity-100 translate-x-4 group-hover:translate-x-0 transition-all duration-500">
                  <button className="w-10 h-10 rounded-full bg-white flex items-center justify-center shadow-md hover:bg-rose hover:text-white transition-colors">
                    <Heart className="w-4 h-4" />
                  </button>
                  <button 
                    onClick={() => addToCart(product)}
                    className="w-10 h-10 rounded-full bg-white flex items-center justify-center shadow-md hover:bg-primary hover:text-cream transition-colors"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="flex justify-between items-start">
                <div>
                  <span className="text-[10px] uppercase tracking-[0.3em] text-primary/30 mb-2 block font-medium">{product.category}</span>
                  <h3 className="font-luxury text-2xl tracking-wide group-hover:text-rose transition-colors duration-300">{product.name}</h3>
                </div>
                <span className="font-luxury text-xl text-primary/60">{product.price}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
