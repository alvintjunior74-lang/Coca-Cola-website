import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { useStore } from "../context/StoreContext";

export function Hero() {
  const { setCartOpen } = useStore();

  const scrollToProducts = () => {
    const productsEl = document.getElementById('products');
    if(productsEl) {
      productsEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative h-screen w-full bg-[#F40009] overflow-hidden flex items-center justify-center select-none pt-20">
      <div className="absolute -left-16 top-1/2 -translate-y-1/2 opacity-20 pointer-events-none hidden lg:block">
        <h1 className="text-[280px] font-black leading-none rotate-90 origin-center tracking-tighter text-white">
          REAL MAGIC
        </h1>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto w-full px-6 sm:px-12 grid grid-cols-1 md:grid-cols-12 h-full items-center">
        <div className="col-span-1 md:col-span-6 flex flex-col justify-center pr-0 md:pr-12 text-center md:text-left mt-20 md:mt-0">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="mb-4 inline-block px-3 py-1 bg-black text-white text-[10px] font-bold uppercase tracking-widest w-fit rounded-sm shadow-md">2026 Edition</div>
            <h2 className="text-6xl md:text-7xl lg:text-8xl font-black tracking-tighter leading-[0.85] mb-8 uppercase text-white drop-shadow-sm">
              OPEN<br/>HAPPINESS
            </h2>
          </motion.div>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="text-lg leading-relaxed mb-10 text-white/90 max-w-md mx-auto md:mx-0 font-medium"
          >
            Experience the refreshing taste that has sparked magic for generations. The classic, reborn for 2026.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
            className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 justify-center md:justify-start"
          >
            <button onClick={() => setCartOpen(true)} className="bg-white text-[#F40009] px-10 py-5 rounded-full font-black uppercase text-sm tracking-widest shadow-2xl hover:scale-105 active:scale-95 transition-transform flex items-center justify-center space-x-2">
              <span>View Cart</span>
            </button>
            <button onClick={scrollToProducts} className="border border-white/40 text-white px-10 py-5 rounded-full font-black uppercase text-sm tracking-widest hover:bg-white/10 transition-colors flex items-center justify-center backdrop-blur-sm">
              Explore Flavors
            </button>
          </motion.div>
        </div>

        <div className="col-span-1 md:col-span-6 relative h-[600px] hidden md:block">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.5, ease: "easeOut" }}
            className="absolute right-0 top-1/2 -translate-y-1/2 w-[120%] lg:w-[130%] -mr-12"
          >
            <div className="grid grid-cols-2 gap-6 p-10">
              <div className="bg-white/10 backdrop-blur-md border border-white/20 p-8 rounded-[2rem] flex flex-col items-center justify-between transform -rotate-6 transition-all duration-500 cursor-pointer hover:rotate-0 hover:bg-white/20 hover:scale-105 hover:z-10 shadow-2xl relative translate-y-8">
                <div className="w-24 h-48 bg-gradient-to-b from-[#F40009] to-black rounded-t-full rounded-b-lg shadow-inner relative overflow-hidden">
                  <div className="absolute inset-x-2 top-2 bottom-4 border-r-4 border-white/20 rounded-full blur-[2px]"></div>
                </div>
              </div>
              <div className="bg-black/20 backdrop-blur-lg border border-red-500/30 p-8 rounded-[2rem] flex flex-col items-center justify-between transform rotate-6 transition-all duration-500 cursor-pointer hover:rotate-0 hover:bg-black/30 hover:scale-105 hover:z-10 shadow-2xl relative -translate-y-8">
                <div className="w-24 h-48 bg-gradient-to-b from-[#111] to-black rounded-t-full rounded-b-lg shadow-inner relative overflow-hidden">
                   <div className="absolute inset-x-2 top-2 bottom-4 border-r-4 border-red-500/30 rounded-full blur-[2px]"></div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
      <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-white/10 rounded-full blur-3xl pointer-events-none"></div>
    </section>
  );
}
