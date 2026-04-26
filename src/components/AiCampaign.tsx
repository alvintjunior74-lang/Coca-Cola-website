import { useState } from 'react';
import { motion } from 'motion/react';
import { GoogleGenAI } from '@google/genai';
import { Sparkles, Loader2 } from 'lucide-react';

export function AiCampaign() {
  const [slogan, setSlogan] = useState("Share a Coke, share a smile.");
  const [isLoading, setIsLoading] = useState(false);

  const generateSlogan = async () => {
    if (!process.env.GEMINI_API_KEY) {
      alert("Please configure the GEMINI_API_KEY environment variable to use AI generation.");
      return;
    }

    setIsLoading(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: 'Generate a short, very punchy, highly emotional advertising slogan (max 8 words) for a Coca-Cola marketing campaign. Do not include quotes. Make it sound like it belongs on a billboard.',
      });
      
      if (response.text) {
        setSlogan(response.text);
      }
    } catch (error) {
      console.error("AI Generation failed:", error);
      setSlogan("Refreshment that brings us together.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section className="py-24 bg-[#F40009] relative overflow-hidden text-white border-t border-white/10">
      {/* Dynamic Background */}
      <div className="absolute inset-0 bg-black/5"></div>
      <div className="absolute -left-20 top-20 w-80 h-80 bg-white/5 rounded-full blur-3xl pointer-events-none"></div>
      
      <div className="max-w-4xl mx-auto px-4 md:px-12 relative z-10 text-center">
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true }}
          className="bg-white/10 backdrop-blur-md border border-white/20 rounded-[3rem] p-8 md:p-16"
        >
          <div className="inline-block px-3 py-1 bg-black text-white text-[10px] font-bold uppercase tracking-widest w-fit mb-8 mx-auto">
            <span className="flex items-center space-x-2">
              <Sparkles size={12} className="inline mr-2" />
              <span>AI Studio Magic</span>
            </span>
          </div>
          
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-white mb-12 tracking-tighter leading-none uppercase">
            Create Your Campaign
          </h2>

          <div className="min-h-[120px] flex items-center justify-center mb-10 border-y border-white/20 py-8 relative">
             <div className="absolute left-0 w-8 h-8 font-serif text-6xl text-white/20 -top-4 leading-none">"</div>
             <div className="absolute right-0 w-8 h-8 font-serif text-6xl text-white/20 -bottom-8 leading-none">"</div>
            <motion.h3 
              key={slogan}
              initial={{ y: 20, opacity: 0, filter: "blur(4px)" }}
              animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
              className="text-3xl md:text-5xl font-black font-serif italic tracking-tighter text-white leading-tight px-4 uppercase"
            >
              {slogan}
            </motion.h3>
          </div>

          <button 
            onClick={generateSlogan}
            disabled={isLoading}
            className="group px-10 py-5 bg-white text-[#F40009] font-black uppercase text-sm tracking-widest shadow-2xl rounded-full hover:scale-105 active:scale-95 transition-transform disabled:opacity-70 disabled:hover:scale-100 mx-auto flex items-center space-x-3"
          >
            {isLoading ? (
              <Loader2 className="w-5 h-5 animate-spin" />
            ) : (
              <Sparkles className="w-5 h-5 group-hover:animate-pulse" />
            )}
            <span>{isLoading ? 'Generating Magic...' : 'Generate New Slogan'}</span>
          </button>
        </motion.div>
      </div>
    </section>
  );
}
