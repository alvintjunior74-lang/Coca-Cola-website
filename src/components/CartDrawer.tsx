import { motion, AnimatePresence } from 'motion/react';
import { X, Trash2, Smartphone } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { useState } from 'react';

export function CartDrawer() {
  const { isCartOpen, setCartOpen, cart, removeFromCart, user, setSignInOpen } = useStore();
  const [isCheckingOut, setIsCheckingOut] = useState(false);

  const total = cart.reduce((acc, item) => acc + parseFloat(item.price.replace('$', '')), 0);

  const handleCheckout = () => {
    if (!user) {
      setCartOpen(false);
      setSignInOpen(true);
      return;
    }
    
    setIsCheckingOut(true);
    setTimeout(() => {
      alert("Mock M-Pesa Checkout Initiated to your details!");
      setIsCheckingOut(false);
    }, 1500);
  };

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setCartOpen(false)}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[200]"
          />
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-y-0 right-0 w-full md:w-96 bg-white shadow-2xl z-[200] flex flex-col p-6 text-black"
          >
            <div className="flex justify-between items-center mb-8 border-b border-black/10 pb-4">
              <h2 className="text-2xl font-black italic tracking-tighter uppercase text-[#F40009]">Your Cart</h2>
              <button onClick={() => setCartOpen(false)} className="hover:opacity-50">
                <X size={24} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto space-y-4">
              {cart.length === 0 ? (
                <div className="text-center text-black/50 font-bold uppercase tracking-widest text-xs mt-10">Cart is empty</div>
              ) : (
                cart.map((item, index) => (
                  <div key={index} className="flex justify-between items-center bg-black/5 p-4 rounded-xl">
                    <div>
                      <div className="font-black uppercase tracking-tighter text-sm">{item.name}</div>
                      <div className="text-[#F40009] font-bold mt-1 text-xs">{item.price} - {item.tagline}</div>
                    </div>
                    <button onClick={() => removeFromCart(index)} className="text-black/40 hover:text-red-500 transition-colors">
                      <Trash2 size={16} />
                    </button>
                  </div>
                ))
              )}
            </div>

            {cart.length > 0 && (
              <div className="mt-auto pt-6 border-t border-black/10">
                 <div className="flex justify-between font-black uppercase text-xl mb-6">
                    <span>Total</span>
                    <span>${total.toFixed(2)}</span>
                 </div>
                 <button 
                  onClick={handleCheckout}
                  disabled={isCheckingOut}
                  className="w-full relative overflow-hidden group hover:scale-[1.02] bg-[#00A167] text-white font-black uppercase tracking-widest text-sm py-4 rounded-full flex items-center justify-center space-x-2 transition-transform shadow-xl disabled:opacity-70"
                 >
                  <Smartphone className="w-5 h-5 z-10" />
                  <span className="z-10 relative">{isCheckingOut ? 'Processing...' : 'Pay with M-Pesa'}</span>
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
