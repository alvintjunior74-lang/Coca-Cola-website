import { motion } from "motion/react";
import { products } from "../data";
import { ShoppingCart } from "lucide-react";

export function Products() {
  return (
    <section className="py-24 bg-[#F40009] text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-12">
        <div className="mb-16 text-center md:text-left">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl lg:text-7xl font-black tracking-tighter leading-none mb-4 uppercase"
          >
            Find Your Flavor
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg text-white/80 max-w-2xl mx-auto md:mx-0 font-sans font-medium"
          >
            From original taste to zero sugar, there's a perfect refreshment for everyone.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product, index) => {
            const isFanta = product.name.includes("Fanta");
            const isSprite = product.name.includes("Sprite");
            const isZero = product.name.includes("Zero");
            
            let bgGradient = "from-[#F40009] to-black";
            let borderColor = "border-white/20";
            if (isZero) { bgGradient = "from-[#111] to-black"; borderColor = "border-red-600"; }
            else if (isFanta) { bgGradient = "from-[#FFA500] to-[#FF4500]"; borderColor = "border-white/30"; }
            else if (isSprite) { bgGradient = "from-[#00A859] to-[#004A27]"; borderColor = "border-white/30"; }

            const rotationClass = index % 2 === 0 ? '-rotate-2 hover:rotate-0 translate-y-4 hover:translate-y-0' : 'rotate-2 hover:rotate-0';

            return (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                className={`bg-white/10 backdrop-blur-md border border-white/20 p-6 rounded-3xl flex flex-col items-center justify-between transition-all cursor-pointer hover:bg-white/20 ${rotationClass}`}
              >
                <div className={`w-28 h-56 bg-gradient-to-b ${bgGradient} rounded-t-full rounded-b-lg shadow-xl relative block`}>
                  <div className={`absolute inset-2 border-r-2 ${borderColor} rounded-full`}></div>
                </div>
                
                <div className="text-center mt-6 w-full">
                  <div className="font-black uppercase text-xl md:text-2xl tracking-tighter mb-1 leading-tight">{product.name}</div>
                  <div className="text-[10px] opacity-60 uppercase font-bold mt-1 tracking-widest mb-6">{product.tagline}</div>
                  
                  <div className="flex items-center justify-between pt-4 border-t border-white/20">
                    <span className="text-2xl font-black">{product.price}</span>
                    <button className="bg-white text-[#F40009] w-10 h-10 rounded-full flex items-center justify-center hover:scale-110 active:scale-95 transition-transform shadow-xl">
                      <ShoppingCart size={16} />
                    </button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
