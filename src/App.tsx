import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Products } from './components/Products';
import { AiCampaign } from './components/AiCampaign';
import { Bundles } from './components/Bundles';
import { LocalDelivery } from './components/LocalDelivery';
import { Footer } from './components/Footer';
import { SignInModal } from './components/SignInModal';
import { CartDrawer } from './components/CartDrawer';

export default function App() {
  return (
    <div className="min-h-screen bg-[#F40009] font-sans antialiased text-white selection:bg-white selection:text-[#F40009]">
      <div className="fixed inset-0 border-[12px] border-white/10 pointer-events-none z-[100]"></div>
      <Navbar />
      <SignInModal />
      <CartDrawer />
      <main>
        <Hero />
        <Products />
        <Bundles />
        <LocalDelivery />
        <AiCampaign />
      </main>
      <Footer />
    </div>
  );
}


