import { motion, AnimatePresence } from 'motion/react';
import { X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { useState } from 'react';

export function SignInModal() {
  const { isSignInOpen, setSignInOpen, setUser } = useStore();
  const [email, setEmail] = useState('');

  const handleSignIn = (e: React.FormEvent) => {
    e.preventDefault();
    if(email) {
      setUser({ name: email.split('@')[0], email });
      setSignInOpen(false);
    }
  };

  return (
    <AnimatePresence>
      {isSignInOpen && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSignInOpen(false)}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative w-full max-w-md bg-white border border-white/20 p-8 rounded-3xl shadow-2xl flex flex-col items-center"
          >
            <button 
              onClick={() => setSignInOpen(false)}
              className="absolute top-4 right-4 text-black hover:opacity-50"
            >
              <X size={20} />
            </button>
            <h2 className="text-3xl font-black font-serif italic tracking-tighter uppercase text-[#F40009] mb-2">Welcome Back</h2>
            <p className="text-black/60 text-xs font-bold uppercase tracking-widest mb-8 text-center">Sign in for exclusive drops and magic</p>
            
            <form onSubmit={handleSignIn} className="w-full flex flex-col space-y-4">
              <input 
                type="email" 
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="EMAIL ADDRESS"
                required
                className="w-full bg-black/5 border border-black/10 text-black px-4 py-3 text-xs uppercase font-bold tracking-widest rounded-full focus:outline-none focus:border-[#F40009] transition-colors"
              />
              <input 
                type="password" 
                placeholder="PASSWORD - ANY WORKS"
                required
                className="w-full bg-black/5 border border-black/10 text-black px-4 py-3 text-xs uppercase font-bold tracking-widest rounded-full focus:outline-none focus:border-[#F40009] transition-colors"
              />
              <button 
                type="submit"
                className="w-full bg-[#F40009] text-white font-black uppercase tracking-widest text-xs px-4 py-4 rounded-full mt-2 hover:bg-black transition-colors"
              >
                Sign In
              </button>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
