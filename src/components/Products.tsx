import { motion } from "motion/react";
import { products } from "../data";
import { ShoppingCart } from "lucide-react";
import { useStore } from "../context/StoreContext";

export function Products() {
  const { addToCart, setCartOpen } = useStore();

  const handleAddToCart = (product: any, e: React.MouseEvent) => {
    e.stopPropagation();
    addToCart(product);
    setCartOpen(true);
  };

  return (
    <section id="products" className="py-24 bg-[#F40009] text-white overflow-hidden border-t border-white/10 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-12 relative z-10">
        <div className="mb-16 text-center md:text-left flex flex-col md:flex-row justify-between items-end">
          <div>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-6xl lg:text-7xl font-black tracking-tighter leading-none mb-4 uppercase drop-shadow-sm"
            >
              Classic Collection
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-lg text-white/80 max-w-2xl mx-auto md:mx-0 font-sans font-medium"
            >
              2026 Edition. From original taste to zero sugar, discover the magic of the full Coca-Cola lineup.
            </motion.p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {products.map((product, index) => {
            let bgGradient = "from-[#F40009] to-red-950";
            let borderColor = "border-white/20";
            
            switch (product.type) {
              case 'Zero': 
                bgGradient = "from-[#1a1a1a] to-black"; 
                borderColor = "border-red-600"; 
                break;
              case 'Diet': 
                bgGradient = "from-[#d4d4d4] to-[#737373]"; 
                borderColor = "border-red-500/50"; 
                break;
              case 'Sprite': 
                bgGradient = "from-[#00A859] to-[#004A27]"; 
                borderColor = "border-white/30"; 
                break;
              case 'Fanta': 
                bgGradient = "from-[#FFA500] to-[#FF4500]"; 
                borderColor = "border-white/30"; 
                break;
              case 'Cherry': 
                bgGradient = "from-[#800020] to-[#3b000f]"; 
                borderColor = "border-white/30"; 
                break;
              case 'Vanilla': 
                bgGradient = "from-[#F3E5AB] to-[#cca744]"; 
                borderColor = "border-white/50"; 
                break;
              case 'Barqs': 
                bgGradient = "from-[#2C3539] to-[#111]"; 
                borderColor = "border-blue-500/50"; 
                break;
            }

            const rotationClass = index % 2 === 0 ? '-rotate-1 hover:rotate-0 translate-y-2 hover:translate-y-0' : 'rotate-1 hover:rotate-0 -translate-y-2 hover:-translate-y-4';

            return (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                className={`bg-white/10 backdrop-blur-md border border-white/20 p-6 rounded-3xl flex flex-col items-center justify-between transition-all duration-300 hover:bg-white/20 hover:shadow-2xl ${rotationClass}`}
              >
                <div className={`w-28 h-56 bg-gradient-to-b ${bgGradient} rounded-t-full rounded-b-lg shadow-xl relative block overflow-hidden mt-2 group`}>
                  <div className={`absolute inset-2 border-r-2 ${borderColor} rounded-full`}></div>
                  <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-10 transition-opacity"></div>
                </div>
                
                <div className="text-center mt-6 w-full">
                  <div className="font-black uppercase text-xl md:text-2xl tracking-tighter mb-1 leading-tight">{product.name}</div>
                  <div className="text-[10px] opacity-70 uppercase font-bold mt-1 tracking-widest mb-6 min-h-[30px]">{product.tagline}</div>
                  
                  <div className="flex items-center justify-between pt-4 border-t border-white/20">
                    <span className="text-2xl font-black">{product.price}</span>
                    <button onClick={(e) => handleAddToCart(product, e)} className="bg-white text-[#F40009] w-10 h-10 rounded-full flex items-center justify-center hover:scale-110 active:scale-95 transition-transform shadow-xl relative z-20 group">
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
