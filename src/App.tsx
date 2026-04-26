import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Products } from './components/Products';
import { AiCampaign } from './components/AiCampaign';
import { Bundles } from './components/Bundles';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-[#F40009] font-sans antialiased text-white selection:bg-white selection:text-[#F40009]">
      <div className="fixed inset-0 border-[12px] border-white/10 pointer-events-none z-[100]"></div>
      <Navbar />
      <main>
        <Hero />
        <Products />
        <AiCampaign />
        <Bundles />
      </main>
      <Footer />
    </div>
  );
}

