import { useState, FormEvent } from 'react';
import { Send, MessageCircle } from 'lucide-react';

export default function Order() {
  const [formData, setFormData] = useState({
    name: '',
    type: 'Jersey',
    quantity: '10-20',
  });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    
    // Construct Messenger URL with pre-filled text
    const text = `Hi Zapplott! I'd like to get a free mockup/quote.\n\nName: ${formData.name}\nApparel Type: ${formData.type}\nEst. Quantity: ${formData.quantity}\n\nI have pegs ready to send.`;
    const messengerUrl = `https://m.me/ZapplottClothing?text=${encodeURIComponent(text)}`;
    
    // Redirect
    window.open(messengerUrl, '_blank');
  };

  return (
    <div className="bg-true-black min-h-[90vh] py-16 px-4 font-sans text-white flex items-center justify-center relative overflow-hidden">
      
      {/* Background Elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-volt-yellow/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-neon-orange/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="w-full max-w-2xl relative z-10">
        
        <div className="text-center mb-12">
          <div className="inline-block px-3 py-1 bg-volt-yellow text-true-black text-[10px] font-black uppercase tracking-[0.2em] mb-4">Start Your Order</div>
          <h1 className="text-[60px] md:text-[100px] font-heading leading-[0.85] uppercase tracking-tight mb-6">Let's Get to <br/><span className="text-volt-yellow">Work</span></h1>
          <p className="text-gray-400 text-lg">
            Fill out this quick form, and we’ll instantly connect with you on Messenger to finalize your free mockup.
          </p>
        </div>

        <div className="bg-deep-gunmetal p-6 md:p-10 rounded-2xl border border-white/10 shadow-2xl">
          <form onSubmit={handleSubmit} className="space-y-6">
            
            <div>
              <label className="block text-sm font-medium text-gray-400 mb-2 uppercase tracking-widest font-heading">Your Name / Team Name</label>
              <input 
                type="text" 
                required
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                className="w-full bg-true-black border border-white/20 rounded-md px-4 py-3 text-white focus:outline-none focus:border-volt-yellow focus:ring-1 focus:ring-volt-yellow transition-colors"
                placeholder="Juan Dela Cruz / Manila Kings"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2 uppercase tracking-widest font-heading">Apparel Type</label>
                <select 
                  value={formData.type}
                  onChange={(e) => setFormData({...formData, type: e.target.value})}
                  className="w-full bg-true-black border border-white/20 rounded-md px-4 py-3 text-white focus:outline-none focus:border-volt-yellow transition-colors appearance-none"
                >
                  <option>Full Sublimation Jersey</option>
                  <option>Premium Polo Shirt</option>
                  <option>Streetwear Hoodie / Jacket</option>
                  <option>Event / Corporate Shirt</option>
                  <option>Other (We'll discuss)</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2 uppercase tracking-widest font-heading">Estimated Quantity</label>
                <select 
                  value={formData.quantity}
                  onChange={(e) => setFormData({...formData, quantity: e.target.value})}
                  className="w-full bg-true-black border border-white/20 rounded-md px-4 py-3 text-white focus:outline-none focus:border-volt-yellow transition-colors appearance-none"
                >
                  <option>Less than 10 (Sample/Singles)</option>
                  <option>10 - 20 pieces (MOQ for free mockup)</option>
                  <option>21 - 50 pieces</option>
                  <option>50+ pieces (Bulk rates apply)</option>
                </select>
              </div>
            </div>

            <div className="bg-white/5 border border-white/10 border-dashed rounded-md p-6 text-center">
              <p className="text-sm text-gray-400 mb-2">Have a logo or a peg design?</p>
              <p className="text-volt-yellow text-sm font-medium">You can attach it directly in our Messenger chat next!</p>
            </div>

            <button 
              type="submit"
              className="w-full bg-messenger-blue text-white font-heading text-2xl py-4 rounded-sm hover:-translate-y-1 transition-transform flex items-center justify-center gap-3 shadow-xl"
            >
              SEND & CHAT ON MESSENGER <MessageCircle className="w-6 h-6 fill-current" />
            </button>
            <p className="text-center text-xs text-gray-500 font-sans mt-4">
              We process information quickly. No long email threads. Just direct, fast communication.
            </p>
          </form>
        </div>

        {/* Alternative options */}
        <div className="mt-12 text-center">
          <p className="text-gray-500 mb-6 font-heading tracking-widest uppercase">Or message us directly</p>
          <div className="flex flex-wrap justify-center gap-4">
            <a href="#" className="flex items-center gap-2 bg-[#25D366]/20 text-[#25D366] px-6 py-3 rounded-full hover:bg-[#25D366] hover:text-white transition-colors text-sm font-medium">
              WhatsApp
            </a>
            <a href="https://tiktok.com/@ZapplottClothing" className="flex items-center gap-2 bg-[#00F2FE]/20 text-[#00F2FE] px-6 py-3 rounded-full hover:bg-tiktok-pink hover:text-white transition-colors text-sm font-medium">
              TikTok DM
            </a>
          </div>
        </div>

      </div>
    </div>
  );
}
