import { motion } from "motion/react";
import { bundles } from "../data";
import { Smartphone, Zap } from "lucide-react";
import { useState } from "react";
import { useStore } from "../context/StoreContext";

export function Bundles() {
  const [isProcessing, setIsProcessing] = useState<number | null>(null);
  const { user, setSignInOpen } = useStore();

  const handleCheckout = (bundleId: number) => {
    if(!user) {
      setSignInOpen(true);
      return;
    }
    
    setIsProcessing(bundleId);
    setTimeout(() => {
      alert("Bundle Mock M-Pesa Checkout Initiated! Thanks for testing.");
      setIsProcessing(null);
    }, 1500);
  }

  return (
    <section className="py-24 bg-[#F40009] text-white relative border-t border-white/10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 md:px-12 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-4xl md:text-5xl lg:text-7xl font-black tracking-tighter uppercase leading-none mb-4 text-white">
              Quick Purchase
            </h2>
            <p className="text-lg text-white/80 max-w-md font-sans font-medium">
              Exclusive online bundles. Order now with M-Pesa one-tap checkout.
            </p>
          </div>
          <div className="px-3 py-1 bg-black text-white text-[10px] font-bold uppercase tracking-widest flex items-center space-x-2">
            <Zap size={12} className="text-[#00ff00]" />
            <span>Fast Checkout</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {bundles.map((bundle, index) => (
            <motion.div
              key={bundle.id}
              initial={{ opacity: 0, x: index === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-white/10 backdrop-blur-md border border-white/20 p-8 rounded-3xl hover:bg-white/20 transition-all group hover:scale-[1.01]"
            >
              <div className="flex justify-between items-start mb-8">
                <div>
                  <h3 className="text-3xl font-black uppercase tracking-tighter text-white mb-2">{bundle.name}</h3>
                  <div className="text-xs uppercase font-bold tracking-widest text-white/70">{bundle.desc}</div>
                </div>
                <div className="text-right">
                  <span className="block text-4xl font-black tracking-tighter">{bundle.price}</span>
                  <span className="text-sm font-bold uppercase tracking-widest text-white/50 line-through">{bundle.oldPrice}</span>
                </div>
              </div>

              <div className="pt-6 border-t border-white/20">
                <button 
                  onClick={() => handleCheckout(bundle.id)}
                  disabled={isProcessing === bundle.id}
                  className="w-full relative overflow-hidden group-hover:scale-[1.02] bg-[#00A167] text-white font-black uppercase tracking-widest text-sm py-5 rounded-full flex items-center justify-center space-x-2 transition-all shadow-xl hover:bg-[#008f5a] disabled:opacity-70 disabled:hover:scale-100"
                >
                  <Smartphone className="w-5 h-5 z-10" />
                  <span className="z-10 relative">{isProcessing === bundle.id ? "Processing..." : "Pay with M-Pesa"}</span>
                  <div className="absolute inset-0 bg-white/20 transform -translate-x-full group-hover:animate-[shimmer_1s_forwards]"></div>
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
      <div className="absolute right-0 bottom-0 w-1/2 h-1/2 bg-white/5 rounded-[100%] blur-3xl pointer-events-none transform translate-x-1/4 translate-y-1/4"></div>
    </section>
  );
}
