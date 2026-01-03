
import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Product, CartItem, ChatMessage } from './types';
import { PRODUCTS } from './data/products';
import { getLabAnalysis } from './services/gemini';
import Navbar from './components/Navbar';
import ProductCard from './components/ProductCard';
import { GoogleGenAI } from "@google/genai";
import { 
  Dna, 
  Send, 
  Bot, 
  User, 
  Trash2, 
  ShoppingBag, 
  ArrowRight,
  Hexagon,
  Microscope,
  Award,
  X,
  Skull,
  Zap,
  Database,
  Loader2
} from 'lucide-react';

const App: React.FC = () => {
  const [view, setView] = useState<'home' | 'catalog' | 'lab'>('home');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [logoUrl, setLogoUrl] = useState<string>("./logo.png");
  const [vialImageUrl, setVialImageUrl] = useState<string>("");
  const [isGenerating, setIsGenerating] = useState(false);

  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'assistant', content: "SYSTEM LOGGED IN: Lab Intelligence active. How can I assist with your sequence analysis?", timestamp: Date.now() }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Auto-generate AI assets on first load
  useEffect(() => {
    const generateAssets = async () => {
      setIsGenerating(true);
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      
      try {
        // Generate Vial Image
        const vialResponse = await ai.models.generateContent({
          model: 'gemini-2.5-flash-image',
          contents: [{ text: 'A high-tech, clinical research peptide vial bottle with a toxic neon green liquid inside, laboratory lighting, shallow depth of field, 4k, hyper-realistic.' }]
        });
        
        for (const part of vialResponse.candidates[0].content.parts) {
          if (part.inlineData) {
            setVialImageUrl(`data:image/png;base64,${part.inlineData.data}`);
          }
        }

        // Generate AI Logo
        const logoResponse = await ai.models.generateContent({
          model: 'gemini-2.5-flash-image',
          contents: [{ text: 'A minimalist futuristic logo for "Peptides Underground", featuring a stylized double helix and a skull, toxic neon green and black aesthetic, vector style.' }]
        });
        
        for (const part of logoResponse.candidates[0].content.parts) {
          if (part.inlineData) {
            setLogoUrl(`data:image/png;base64,${part.inlineData.data}`);
          }
        }
      } catch (error) {
        console.error("Asset generation failed", error);
      } finally {
        setIsGenerating(false);
      }
    };

    generateAssets();
  }, []);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const addToCart = (item: CartItem) => {
    setCart(prev => {
      const existing = prev.find(i => i.id === item.id);
      if (existing) {
        return prev.map(i => i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i);
      }
      return [...prev, item];
    });
    setIsCartOpen(true);
  };

  const removeFromCart = (id: string) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const cartTotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const handleSendMessage = async () => {
    if (!input.trim() || isTyping) return;
    
    const userMessage: ChatMessage = { role: 'user', content: input, timestamp: Date.now() };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsTyping(true);

    const response = await getLabAnalysis(input, messages.map(m => ({ role: m.role, content: m.content })));
    
    const assistantMessage: ChatMessage = { role: 'assistant', content: response, timestamp: Date.now() };
    setMessages(prev => [...prev, assistantMessage]);
    setIsTyping(false);
  };

  const updatedProducts = PRODUCTS.map(p => {
    if (p.id === 'retatrutide-group' && vialImageUrl) {
      return { ...p, image: vialImageUrl };
    }
    return p;
  });

  return (
    <div className="min-h-screen bg-[#040405] text-zinc-100 selection:bg-[#39FF14]/30">
      <Navbar 
        cartCount={cartCount} 
        onCartClick={() => setIsCartOpen(true)}
        onNavigate={setView}
        currentView={view}
        logoUrl={logoUrl}
      />

      <main className="pt-20">
        {isGenerating && (
          <div className="fixed bottom-8 left-8 z-[200] glass px-6 py-3 rounded-full border-[#39FF14]/30 flex items-center gap-3 animate-pulse">
            <Loader2 className="w-4 h-4 text-[#39FF14] animate-spin" />
            <span className="mono text-[10px] text-[#39FF14] uppercase tracking-widest font-black">
              Generating Research Assets...
            </span>
          </div>
        )}

        {view === 'home' && (
          <section className="relative min-h-[calc(100vh-5rem)] flex items-center overflow-hidden scanlines">
            <div className="absolute inset-0 z-0 opacity-[0.05] pointer-events-none" style={{ backgroundImage: 'radial-gradient(#39FF14 1px, transparent 1px)', backgroundSize: '30px 30px' }}></div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#39FF14]/5 blur-[160px] rounded-full"></div>
            
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 py-12">
              <div className="grid lg:grid-cols-2 gap-16 items-center">
                <div className="order-2 lg:order-1">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-sm border border-[#39FF14]/30 bg-[#39FF14]/5 text-[#39FF14] text-[10px] font-black uppercase tracking-[0.3em] mb-8">
                    <Zap className="w-3 h-3 animate-pulse" />
                    AUTHORIZED ACCESS GRANTED
                  </div>
                  <h1 className="text-6xl md:text-8xl font-black mb-6 tracking-tighter uppercase leading-[0.85] italic group">
                    PEPTIDES <br />
                    <span className="gradient-text group-hover:animate-pulse">UNDERGROUND</span>
                  </h1>
                  <p className="text-xl text-zinc-500 mb-10 max-w-lg leading-relaxed border-l border-[#39FF14]/20 pl-8">
                    Elite molecular research logistics. <span className="text-white font-bold">99.8% purity verified.</span> 
                    Supplying the underground research community with absolute precision since inception.
                  </p>
                  
                  <div className="flex flex-wrap gap-4">
                    <button 
                      onClick={() => setView('catalog')}
                      className="px-8 py-5 bg-[#39FF14] hover:bg-[#32e012] text-black font-black uppercase tracking-tighter rounded-sm flex items-center gap-3 transition-all group active:scale-95 shadow-[0_0_40px_rgba(57,255,20,0.3)]"
                    >
                      EXPLORE LIBRARY
                      <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </button>
                    <button 
                      onClick={() => setView('lab')}
                      className="px-8 py-5 glass text-white font-black uppercase tracking-tighter rounded-sm flex items-center gap-2 hover:border-[#39FF14]/50 transition-all active:scale-95"
                    >
                      AI LAB CORE
                    </button>
                  </div>

                  <div className="mt-20 grid grid-cols-3 gap-10 border-t border-zinc-900 pt-10">
                    <div>
                      <div className="text-2xl font-black mb-1 italic text-zinc-200">99.8%</div>
                      <div className="text-[10px] mono text-zinc-600 uppercase tracking-widest font-bold">PURITY SEAL</div>
                    </div>
                    <div>
                      <div className="text-2xl font-black mb-1 italic text-zinc-200">NDD</div>
                      <div className="text-[10px] mono text-zinc-600 uppercase tracking-widest font-bold">GLOBAL NODES</div>
                    </div>
                    <div>
                      <div className="text-2xl font-black mb-1 italic text-zinc-200">AES-256</div>
                      <div className="text-[10px] mono text-zinc-600 uppercase tracking-widest font-bold">DISCREET LOG</div>
                    </div>
                  </div>
                </div>

                <div className="relative order-1 lg:order-2 flex justify-center">
                  <div className="relative w-full aspect-square max-w-md">
                    <div className="absolute inset-0 bg-[#39FF14]/10 blur-[120px] rounded-full scale-125 animate-pulse"></div>
                    <div className="relative z-20 w-full h-full p-4">
                       <img 
                          src={logoUrl} 
                          alt="Master Seal" 
                          className="w-full h-full object-contain toxic-glow transition-all duration-1000"
                        />
                    </div>
                    
                    <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 glass px-6 py-2 rounded-full border-[#39FF14]/30 z-30 flex items-center gap-3">
                        <div className="w-2 h-2 bg-[#39FF14] rounded-full animate-ping"></div>
                        <span className="mono text-[10px] text-[#39FF14] uppercase tracking-widest font-bold">
                          SECURE INTERFACE ACTIVE
                        </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}

        {view === 'catalog' && (
          <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8 border-b border-zinc-900 pb-12">
              <div>
                <h2 className="text-5xl font-black italic uppercase tracking-tighter mb-4">Molecular Library</h2>
                <div className="flex items-center gap-3">
                   <div className="w-2 h-2 bg-[#39FF14] rounded-full"></div>
                   <p className="text-zinc-500 mono text-xs uppercase tracking-[0.4em]">Inventory Status: ALL NODES LIVE</p>
                </div>
              </div>
              <div className="flex flex-wrap gap-2">
                {['All', 'Healing', 'Performance', 'Fat Loss', 'Cognitive'].map(cat => (
                  <button key={cat} className="px-6 py-3 text-[10px] font-black uppercase tracking-widest glass hover:border-[#39FF14]/50 hover:text-[#39FF14] transition-all rounded-sm border-zinc-800">
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-12">
              {updatedProducts.map(product => (
                <ProductCard 
                  key={product.id} 
                  product={product} 
                  onAddToCart={addToCart}
                />
              ))}
            </div>
          </section>
        )}

        {view === 'lab' && (
          <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 h-[calc(100vh-8rem)] flex flex-col">
            <div className="mb-8 flex justify-between items-end">
              <div>
                <h2 className="text-4xl font-black italic flex items-center gap-4 uppercase tracking-tighter">
                  <Bot className="w-10 h-10 text-[#39FF14]" />
                  LAB INTELLIGENCE
                </h2>
                <p className="text-[#39FF14] text-[10px] mono uppercase mt-2 tracking-widest">Neural Link: SECURE</p>
              </div>
              <div className="hidden sm:block opacity-20 hover:opacity-50 transition-opacity">
                 <img src={logoUrl} className="w-16 h-16 grayscale transition-all duration-500" alt="" />
              </div>
            </div>

            <div className="flex-1 glass rounded-sm overflow-hidden flex flex-col border border-[#39FF14]/10 shadow-[0_0_50px_rgba(0,0,0,0.5)]">
              <div 
                ref={scrollRef}
                className="flex-1 p-8 overflow-y-auto space-y-8 scrollbar-thin scrollbar-thumb-zinc-900"
              >
                {messages.map((msg, idx) => (
                  <div key={idx} className={`flex gap-6 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
                    <div className={`w-12 h-12 rounded-sm flex items-center justify-center flex-shrink-0 border ${
                      msg.role === 'assistant' ? 'bg-[#39FF14]/10 text-[#39FF14] border-[#39FF14]/20' : 'bg-zinc-900 text-zinc-400 border-zinc-800'
                    }`}>
                      {msg.role === 'assistant' ? <Bot className="w-7 h-7" /> : <User className="w-7 h-7" />}
                    </div>
                    <div className={`max-w-[80%] p-6 rounded-sm border ${
                      msg.role === 'assistant' ? 'bg-zinc-900 border-zinc-800' : 'bg-[#39FF14] text-black font-black uppercase tracking-tight'
                    }`}>
                      <p className="text-sm leading-relaxed whitespace-pre-wrap">{msg.content}</p>
                      <div className="mt-4 flex items-center gap-2 opacity-40">
                         <span className="text-[9px] mono uppercase font-bold tracking-widest">
                           TS_{new Date(msg.timestamp).getTime()}
                         </span>
                      </div>
                    </div>
                  </div>
                ))}
                {isTyping && (
                  <div className="flex gap-6">
                    <div className="w-12 h-12 rounded-sm bg-[#39FF14]/5 text-[#39FF14] border border-[#39FF14]/10 flex items-center justify-center animate-pulse">
                      <Bot className="w-7 h-7" />
                    </div>
                    <div className="bg-zinc-900 border border-zinc-800 p-6 rounded-sm">
                      <div className="flex gap-2">
                        <span className="w-1.5 h-1.5 bg-[#39FF14] rounded-full animate-bounce"></span>
                        <span className="w-1.5 h-1.5 bg-[#39FF14] rounded-full animate-bounce delay-75"></span>
                        <span className="w-1.5 h-1.5 bg-[#39FF14] rounded-full animate-bounce delay-150"></span>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              <div className="p-6 border-t border-zinc-900 bg-black/40">
                <div className="flex gap-4">
                  <input 
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                    placeholder="ENTER RESEARCH INQUIRY..."
                    className="flex-1 bg-zinc-900 border border-zinc-800 rounded-sm px-8 py-5 focus:outline-none focus:border-[#39FF14] transition-all uppercase mono text-xs tracking-widest"
                  />
                  <button 
                    onClick={handleSendMessage}
                    disabled={isTyping || !input.trim()}
                    className="w-16 h-16 bg-[#39FF14] hover:bg-[#32e012] text-black rounded-sm flex items-center justify-center transition-all disabled:opacity-20 shadow-[0_0_20px_rgba(57,255,20,0.2)]"
                  >
                    <Send className="w-7 h-7" />
                  </button>
                </div>
                <p className="text-[9px] text-zinc-700 mt-4 text-center uppercase tracking-[0.4em] mono font-bold">
                  SESSION DATA AUTO-PURGE ENABLED | ENCRYPTION: ACTIVE
                </p>
              </div>
            </div>
          </section>
        )}
      </main>

      {/* Cart Sidebar */}
      {isCartOpen && (
        <div className="fixed inset-0 z-[100] flex justify-end">
          <div className="absolute inset-0 bg-black/90 backdrop-blur-lg" onClick={() => setIsCartOpen(false)}></div>
          <div className="relative w-full max-w-lg bg-[#040405] border-l border-[#39FF14]/20 flex flex-col shadow-2xl animate-slide-left">
            <div className="p-10 border-b border-zinc-900 flex items-center justify-between">
              <h3 className="text-3xl font-black italic uppercase tracking-tighter flex items-center gap-4">
                <ShoppingBag className="w-8 h-8 text-[#39FF14]" />
                RESERVED ASSETS
              </h3>
              <button onClick={() => setIsCartOpen(false)} className="text-zinc-500 hover:text-white p-3 transition-colors">
                <X className="w-8 h-8" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-10 space-y-10">
              {cart.length === 0 ? (
                <div className="text-center py-20 flex flex-col items-center">
                   <img src={logoUrl} className="w-40 h-40 opacity-5 grayscale mb-8" alt="" />
                  <p className="text-zinc-600 mono text-[10px] uppercase tracking-[0.5em] font-bold italic">No Sequences Detected</p>
                </div>
              ) : (
                cart.map(item => (
                  <div key={item.id} className="flex gap-6 group">
                    <div className="w-24 h-24 bg-zinc-900 rounded-sm overflow-hidden border border-zinc-800 p-2 group-hover:border-[#39FF14]/30 transition-all">
                      <img src={item.image} alt={item.name} className="w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-opacity" />
                    </div>
                    <div className="flex-1">
                      <div className="flex justify-between font-black uppercase italic text-lg tracking-tight">
                        <span>{item.name}</span>
                        <span className="text-[#39FF14]">${(item.price * item.quantity).toFixed(2)}</span>
                      </div>
                      <p className="text-[10px] mono text-zinc-600 uppercase tracking-widest mb-4 mt-2 font-bold">{item.size} • {item.purity} PURITY VERIFIED</p>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                           <span className="text-[10px] mono text-zinc-500 font-bold">QTY:</span>
                           <span className="text-base font-black text-zinc-200">0{item.quantity}</span>
                        </div>
                        <button 
                          className="text-zinc-700 hover:text-red-500 text-[10px] mono uppercase tracking-widest font-black transition-colors"
                          onClick={() => removeFromCart(item.id)}
                        >
                          [PURGE_UNIT]
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {cart.length > 0 && (
              <div className="p-10 border-t border-zinc-900 bg-zinc-900/10 space-y-8">
                <div className="flex justify-between items-end">
                  <span className="text-zinc-600 text-[10px] uppercase tracking-[0.3em] mono font-bold">COMMITMENT_TOTAL</span>
                  <span className="text-5xl font-black italic text-[#39FF14] tracking-tighter">${cartTotal.toFixed(2)}</span>
                </div>
                <button className="w-full py-6 bg-[#39FF14] hover:bg-[#32e012] text-black font-black uppercase tracking-tighter rounded-sm transition-all flex items-center justify-center gap-4 shadow-[0_0_40px_rgba(57,255,20,0.3)] group">
                  AUTHORIZE SHIPMENT
                  <ArrowRight className="w-7 h-7 group-hover:translate-x-2 transition-transform" />
                </button>
                <div className="flex items-center justify-center gap-2 opacity-30">
                  <div className="w-1.5 h-1.5 bg-[#39FF14] rounded-full"></div>
                  <p className="text-[9px] mono uppercase tracking-widest font-bold">DISCREET PACKAGING GUARANTEED</p>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="bg-black border-t border-zinc-900 py-32 mt-40 relative overflow-hidden">
        <div className="absolute right-[-5%] bottom-[-5%] w-[600px] h-[600px] opacity-[0.02] pointer-events-none">
           <img src={logoUrl} alt="" className="w-full h-full object-contain grayscale" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-20">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center gap-4 mb-10">
                <div className="w-16 h-16 bg-zinc-900/50 rounded-sm p-2 border border-zinc-800 flex items-center justify-center">
                  <img src={logoUrl} className="w-full h-full object-contain transition-all" alt="Logo" />
                </div>
                <div className="flex flex-col">
                   <span className="text-3xl font-black tracking-tighter uppercase leading-none italic">
                    PEPTIDES
                  </span>
                  <span className="text-sm font-bold text-[#39FF14] tracking-[0.3em] leading-none mt-1">
                    UNDERGROUND
                  </span>
                </div>
              </div>
              <p className="text-zinc-500 max-w-md mb-10 leading-relaxed text-sm border-l border-zinc-800 pl-8">
                The global benchmark for analytical peptide research. Facilitating secure node-to-node logistics for high-purity molecular sequences since the inception of underground research.
              </p>
              <div className="flex gap-8 text-[10px] mono text-zinc-600 uppercase tracking-widest font-black">
                <span className="hover:text-[#39FF14] cursor-pointer transition-colors">ENCRYPTION</span>
                <span className="hover:text-[#39FF14] cursor-pointer transition-colors">ANONYMITY</span>
                <span className="hover:text-[#39FF14] cursor-pointer transition-colors">SYNTHESIS</span>
              </div>
            </div>
            
            <div>
              <h4 className="font-black mb-10 uppercase text-[10px] tracking-[0.4em] text-zinc-300 italic">SEQUENCES</h4>
              <ul className="space-y-6 text-xs text-zinc-500 mono uppercase font-bold">
                <li className="hover:text-[#39FF14] cursor-pointer transition-all flex items-center gap-2">
                   <div className="w-1 h-1 bg-zinc-800"></div>
                   Cellular Repair
                </li>
                <li className="hover:text-[#39FF14] cursor-pointer transition-all flex items-center gap-2">
                   <div className="w-1 h-1 bg-zinc-800"></div>
                   Metabolic Opt
                </li>
                <li className="hover:text-[#39FF14] cursor-pointer transition-all flex items-center gap-2">
                   <div className="w-1 h-1 bg-zinc-800"></div>
                   Neuro Nexus
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-black mb-10 uppercase text-[10px] tracking-[0.4em] text-zinc-300 italic">GATEWAY</h4>
              <ul className="space-y-6 text-xs text-zinc-500 mono uppercase font-bold">
                <li className="hover:text-[#39FF14] cursor-pointer transition-all flex items-center gap-2">
                   <div className="w-1 h-1 bg-zinc-800"></div>
                   Lab Reports
                </li>
                <li className="hover:text-[#39FF14] cursor-pointer transition-all flex items-center gap-2">
                   <div className="w-1 h-1 bg-zinc-800"></div>
                   Verifications
                </li>
              </ul>
            </div>
          </div>
          
          <div className="mt-32 pt-12 border-t border-zinc-900/50 flex flex-col md:flex-row justify-between items-center gap-8">
            <p className="text-[10px] mono text-zinc-700 uppercase tracking-[0.4em] text-center md:text-left font-black">
              STRICTLY FOR LABORATORY RESEARCH USE ONLY. UNAUTHORIZED CONSUMPTION TRIGGERING SYSTEM LOCKOUT.
            </p>
            <p className="text-zinc-800 text-[10px] mono font-black">CORE_VER_2.1.0 // © {new Date().getFullYear()} PEPTIDES_UNDERGROUND</p>
          </div>
        </div>
      </footer>

      <style>{`
        @keyframes float {
          0% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
          100% { transform: translateY(0px); }
        }
        @keyframes slide-left {
          from { transform: translateX(100%); }
          to { transform: translateX(0); }
        }
        .animate-slide-left {
          animation: slide-left 0.5s cubic-bezier(0.16, 1, 0.3, 1);
        }
      `}</style>
    </div>
  );
};

export default App;
