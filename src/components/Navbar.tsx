import { ShoppingBag, Search, User, Menu } from "lucide-react";
import { motion } from "motion/react";
import { useStore } from "../context/StoreContext";

export function Navbar() {
  const { cart, setSignInOpen, setCartOpen, user } = useStore();

  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="absolute top-0 w-full px-6 sm:px-8 lg:px-12 py-8 flex justify-between items-center z-50 text-white"
    >
      <div className="max-w-7xl mx-auto w-full flex justify-between items-center">
        {/* Mobile Menu */}
        <div className="flex md:hidden items-center">
          <button className="text-white hover:opacity-70 transition-colors p-2 text-xl font-black tracking-widest pl-0">
            MENU
          </button>
        </div>

        {/* Logo */}
        <div className="flex-shrink-0 flex items-center justify-center cursor-pointer">
          <h1 className="text-2xl font-black font-serif italic text-white flex space-x-1 items-baseline">
            <span>Coca-Cola</span>
            <span className="text-[10px] font-sans font-bold uppercase tracking-widest text-[#F40009] bg-white px-2 py-0.5 rounded-full ml-2">App</span>
          </h1>
        </div>

        {/* Desktop Links */}
        <div className="hidden md:flex space-x-10 text-[10px] sm:text-xs font-bold uppercase tracking-widest">
          {["Products", "Campaigns", "Sustainability", "Shop"].map((link) => (
            <a key={link} href="#" className="hover:opacity-70 transition-opacity">
              {link}
            </a>
          ))}
        </div>

        {/* Icons & Sign In */}
        <div className="flex items-center space-x-4 md:space-x-8">
          <div className="hidden sm:flex items-center space-x-4">
            <button className="text-white hover:opacity-70 transition-opacity p-2 hidden">
              <Search size={18} />
            </button>
            <button onClick={() => setSignInOpen(true)} className="text-white hover:opacity-70 transition-opacity p-2">
              <User size={18} />
            </button>
            <button onClick={() => setCartOpen(true)} className="text-white hover:opacity-70 transition-opacity p-2 relative">
              <ShoppingBag size={18} />
              {cart.length > 0 && (
                <span className="absolute top-0 right-0 inline-flex items-center justify-center px-1.5 py-0.5 text-[8px] font-bold leading-none text-[#F40009] transform translate-x-1/4 -translate-y-1/4 bg-white rounded-full">
                  {cart.length}
                </span>
              )}
            </button>
          </div>
          
          {user ? (
            <div className="px-4 py-2 border border-white rounded-full text-[10px] font-bold uppercase tracking-widest text-[#F40009] bg-white hidden sm:block">
              {user.name}
            </div>
          ) : (
            <div onClick={() => setSignInOpen(true)} className="px-4 py-2 border border-white rounded-full text-[10px] font-bold uppercase tracking-widest cursor-pointer hover:bg-white hover:text-[#F40009] transition-colors">
              Sign In
            </div>
          )}
        </div>
      </div>
    </motion.nav>
  );
}
