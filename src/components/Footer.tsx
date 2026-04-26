import { Facebook, Instagram, Twitter, Youtube } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-black text-white pt-20 pb-10 relative overflow-hidden border-t border-white/20">
       <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-5 pointer-events-none w-full text-center overflow-hidden">
        <h1 className="text-[20vw] font-black leading-none tracking-tighter uppercase whitespace-nowrap">
          COCA-COLA
        </h1>
      </div>
      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="lg:col-span-1 border-white/20 border p-6 rounded-3xl bg-white/5 backdrop-blur-md">
            <h2 className="text-3xl font-black italic tracking-tighter uppercase text-white mb-6">Coca-Cola</h2>
            <p className="text-white/60 text-xs font-bold uppercase tracking-widest leading-relaxed mb-6">
              © 2026 The Coca-Cola Company. All rights reserved. A conceptual experience.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 border border-white/20 rounded-full flex items-center justify-center text-white/50 hover:bg-white/10 hover:text-white transition-colors">
                <Instagram size={16} />
              </a>
              <a href="#" className="w-10 h-10 border border-white/20 rounded-full flex items-center justify-center text-white/50 hover:bg-white/10 hover:text-white transition-colors">
                <Twitter size={16} />
              </a>
              <a href="#" className="w-10 h-10 border border-white/20 rounded-full flex items-center justify-center text-white/50 hover:bg-white/10 hover:text-white transition-colors">
                <Youtube size={16} />
              </a>
              <a href="#" className="w-10 h-10 border border-white/20 rounded-full flex items-center justify-center text-white/50 hover:bg-white/10 hover:text-white transition-colors">
                <Facebook size={16} />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-[10px] opacity-50 uppercase font-bold mb-6 tracking-widest">Explore</h3>
            <ul className="space-y-4">
              {['Home', 'Products', 'Our Story', 'Sustainability', 'Shop'].map((item) => (
                <li key={item}>
                  <a href="#" className="text-sm font-bold uppercase tracking-widest text-white hover:opacity-70 transition-opacity">{item}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
             <h3 className="text-[10px] opacity-50 uppercase font-bold mb-6 tracking-widest">Support</h3>
            <ul className="space-y-4">
              {['Contact Us', 'FAQ', 'Shipping Info', 'Returns', 'Locator'].map((item) => (
                <li key={item}>
                  <a href="#" className="text-sm font-bold uppercase tracking-widest text-white hover:opacity-70 transition-opacity">{item}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
             <h3 className="text-[10px] opacity-50 uppercase font-bold mb-6 tracking-widest">Join The Family</h3>
            <p className="text-xs uppercase font-bold tracking-widest text-white/50 mb-6">Subscribe for the latest drops, exclusive offers, and fresh vibes.</p>
            <form className="flex flex-col space-y-3" onSubmit={(e) => e.preventDefault()}>
              <input 
                type="email" 
                placeholder="EMAIL ADDRESS" 
                className="bg-white/5 border border-white/20 text-white px-4 py-3 text-xs uppercase font-bold tracking-widest rounded-full focus:outline-none focus:border-white transition-colors"
              />
              <button className="bg-white text-[#F40009] font-black uppercase tracking-widest text-[10px] px-4 py-3 rounded-full hover:bg-white/90 transition-colors">
                Subscribe
              </button>
            </form>
          </div>
        </div>

        <div className="border-t border-white/20 pt-8 flex flex-col md:flex-row justify-between items-center text-[10px] font-bold uppercase tracking-widest text-white/50">
          <div className="mb-4 md:mb-0 flex flex-wrap gap-x-6 gap-y-2 justify-center md:justify-start">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Use</a>
            <a href="#" className="hover:text-white transition-colors">Settings</a>
          </div>
          <div className="text-center md:text-right">
            <span>Powered by</span>
            <span className="text-white ml-2">Google AI Studio</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
