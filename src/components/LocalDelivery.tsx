import { motion } from "motion/react";
import { Phone, MessageSquare, MapPin, Navigation, Mic, MicOff } from "lucide-react";
import { useState, useRef } from "react";

export function LocalDelivery() {
  const [locationStatus, setLocationStatus] = useState<string>("Finding your location is optional.");
  const [isRecording, setIsRecording] = useState(false);
  const [voiceTranscript, setVoiceTranscript] = useState("Tap microphone to start speaking...");
  const [textOrder, setTextOrder] = useState("");
  const recognitionRef = useRef<any>(null);

  const handleLocateMe = () => {
    setLocationStatus("Locating...");
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setLocationStatus(`Location found! Distributing from nearest hub.`);
        },
        (error) => {
          setLocationStatus("Could not get location. Please call or text instead.");
        }
      );
    } else {
      setLocationStatus("Geolocation is not supported by your browser.");
    }
  };

  const toggleVoiceRecording = () => {
    if (isRecording) {
      setIsRecording(false);
      if (recognitionRef.current) {
        recognitionRef.current.stop();
      }
      return;
    }

    if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
      alert("Speech recognition is not supported in your browser.");
      return;
    }

    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    recognitionRef.current = new SpeechRecognition();
    recognitionRef.current.continuous = false; 
    recognitionRef.current.interimResults = true;
    recognitionRef.current.lang = 'en-US';

    recognitionRef.current.onstart = () => {
      setIsRecording(true);
      setVoiceTranscript("Listening...");
    };

    recognitionRef.current.onresult = (event: any) => {
      const transcript = event.results[0][0].transcript;
      setVoiceTranscript(transcript);
    };

    recognitionRef.current.onerror = (event: any) => {
      console.error("Speech recognition error", event.error);
      setIsRecording(false);
      if (event.error === 'network') {
        setVoiceTranscript("Network error. Tap to try again or type manually.");
      } else if (event.error === 'not-allowed') {
        setVoiceTranscript("Microphone access denied. Please enable it in browser settings.");
      } else {
        setVoiceTranscript(`Error: ${event.error}. Please try again.`);
      }
    };

    recognitionRef.current.onend = () => {
      setIsRecording(false);
      if (voiceTranscript && voiceTranscript !== "Listening..." && voiceTranscript !== "Tap microphone to start speaking...") {
        // Only alert if we actually Got something
        if (voiceTranscript.length > 5) {
           setTimeout(() => alert("Mock Order Recognized: " + voiceTranscript), 300);
        }
      }
    };

    try {
      recognitionRef.current.start();
    } catch(e) {
      console.log(e);
      setIsRecording(false);
    }
  };

  return (
    <section className="py-24 bg-white text-black relative border-t border-black/10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 md:px-12 relative z-10">
        <div className="mb-16 text-center">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl lg:text-7xl font-black tracking-tighter uppercase leading-none mb-4 text-[#F40009]"
          >
            Express Delivery
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg text-black/60 max-w-2xl mx-auto font-sans font-bold uppercase tracking-widest text-xs"
          >
            Direct to your door. Call, text, or just say what you want.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Map Area */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="md:col-span-7 space-y-6"
          >
            <div className="bg-black/5 rounded-[2rem] p-4 border border-black/10 h-[400px] relative overflow-hidden flex flex-col items-center justify-center group">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d127640.40798150495!2d36.7380963!3d-1.2920659!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x182f1172d84d49a7%3A0xf7cf0254b297924c!2sNairobi%2C%20Kenya!5e0!3m2!1sen!2sus!4v1714000000000!5m2!1sen!2sus" 
                className="absolute inset-0 w-full h-full border-0 opacity-80 group-hover:opacity-100 transition-opacity grayscale group-hover:grayscale-0 duration-700"
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
              
              <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 bg-white/90 backdrop-blur-md px-6 py-4 rounded-full shadow-2xl border border-black/10 text-center w-[90%] max-w-sm">
                <p className="text-[10px] font-bold uppercase tracking-widest text-[#F40009] mb-2">{locationStatus}</p>
                <button onClick={handleLocateMe} className="bg-black text-white w-full py-3 rounded-full text-xs font-black uppercase tracking-widest hover:bg-[#F40009] transition-colors flex items-center justify-center space-x-2">
                  <Navigation size={14} />
                  <span>Find My Location</span>
                </button>
              </div>
            </div>

            {/* Voice Command Section */}
            <div className={`p-8 rounded-[2rem] border transition-all duration-300 ${isRecording ? 'border-[#F40009] bg-[#F40009]/5 shadow-[0_0_40px_rgba(244,0,9,0.2)]' : 'border-black/10 bg-black/5 shadow-sm'}`}>
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="text-2xl font-black italic uppercase tracking-tighter text-[#F40009]">Order by Voice</h3>
                  <p className="text-[10px] font-bold uppercase tracking-widest text-black/50">"I'd like two classic cokes and one sprite"</p>
                </div>
                <button 
                  onClick={toggleVoiceRecording}
                  className={`w-16 h-16 rounded-full flex items-center justify-center shadow-xl transition-all shrink-0 ${isRecording ? 'bg-[#F40009] text-white animate-pulse scale-110' : 'bg-black text-white hover:bg-[#F40009]'}`}
                >
                  {isRecording ? <MicOff size={24} /> : <Mic size={24} />}
                </button>
              </div>
              <div className="bg-white p-5 rounded-2xl border border-black/10 shadow-inner flex items-center space-x-3">
                 <input 
                  type="text"
                  value={voiceTranscript === "Tap microphone to start speaking..." || isRecording ? "" : voiceTranscript}
                  onChange={(e) => setVoiceTranscript(e.target.value)}
                  placeholder={isRecording ? "Listening..." : "Tap mic or type manually..."}
                  className="flex-1 font-mono text-sm border-none focus:ring-0 text-black placeholder-black/30 bg-transparent min-w-0"
                />
                <button 
                  onClick={() => {
                    if (voiceTranscript && voiceTranscript.length > 2 && voiceTranscript !== "Tap microphone to start speaking...") {
                      alert("Order Sent Successfully: " + voiceTranscript);
                      setVoiceTranscript("Tap microphone to start speaking...");
                    }
                  }}
                  className="bg-[#F40009] text-white px-4 py-2 rounded-xl font-black uppercase text-[10px] tracking-widest hover:bg-black transition-colors shrink-0"
                >
                  Send
                </button>
              </div>
            </div>
            
          </motion.div>

          {/* Contact Actions Area */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="md:col-span-5 flex flex-col space-y-6"
          >
            <div className="bg-[#F40009] text-white p-8 rounded-3xl shadow-2xl relative overflow-hidden group">
               <div className="absolute -right-10 -top-10 text-white/10 group-hover:scale-110 transition-transform duration-500"><Phone size={150} /></div>
               <h3 className="text-3xl font-black italic uppercase tracking-tighter mb-2 relative z-10">Call to Order</h3>
               <p className="text-xs font-bold uppercase tracking-widest text-white/80 mb-8 relative z-10">Speak to an agent immediately</p>
               <a href="tel:+254700000000" className="inline-flex items-center space-x-3 bg-white text-[#F40009] px-6 py-4 rounded-full font-black uppercase text-xs tracking-widest shadow-xl hover:scale-105 active:scale-95 transition-transform relative z-10">
                 <Phone size={16} />
                 <span>+254 700 000 000</span>
               </a>
            </div>

            <div className="bg-black text-white p-8 rounded-3xl shadow-2xl relative overflow-hidden group">
               <div className="absolute -right-10 -top-10 text-white/10 group-hover:scale-110 transition-transform duration-500"><MessageSquare size={150} /></div>
               <h3 className="text-3xl font-black italic uppercase tracking-tighter mb-2 relative z-10">Text Request</h3>
               <p className="text-xs font-bold uppercase tracking-widest text-white/80 mb-6 relative z-10">Fastest way to get your coke</p>
               
               <div className="relative z-10 space-y-3">
                 <input 
                  type="text" 
                  placeholder="Type your order details..."
                  className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-sm font-sans placeholder-white/30 focus:outline-none focus:border-white/50"
                  value={textOrder}
                  onChange={(e) => setTextOrder(e.target.value)}
                 />
                 <button 
                  onClick={() => {
                    if (textOrder.length > 2) {
                      alert("Text Order Received: " + textOrder);
                      setTextOrder("");
                    }
                  }}
                  className="w-full bg-white text-black py-4 rounded-full font-black uppercase text-xs tracking-widest hover:bg-[#F40009] hover:text-white transition-all transform active:scale-95 flex items-center justify-center space-x-2 shadow-xl"
                 >
                   <MessageSquare size={16} />
                   <span>Send Request</span>
                 </button>
               </div>
            </div>
            
            <div className="flex items-center space-x-4 px-4 py-2 border border-black/10 rounded-2xl bg-black/5">
              <div className="w-10 h-10 bg-[#F40009]/10 rounded-full flex items-center justify-center text-[#F40009]">
                <MapPin size={20} />
              </div>
              <div>
                <div className="text-[10px] font-bold uppercase tracking-widest text-black/50">Main Hub</div>
                <div className="text-sm font-black uppercase tracking-tighter">Nairobi CBD, Kenya</div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
