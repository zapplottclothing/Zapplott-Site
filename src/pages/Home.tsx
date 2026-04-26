import { Link } from 'react-router-dom';
import { ArrowRight, MessageCircle, Star, Shield, Zap, TrendingUp, Send, CheckCircle, Package } from 'lucide-react';

export default function Home() {
  return (
    <div className="flex flex-col">
      {/* Section 1: Hero */}
      <section className="relative pt-12 pb-24 md:pt-24 md:pb-32 px-4 overflow-hidden min-h-[90vh] flex flex-col justify-center">
        {/* Background Video/Image treatment */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-r from-true-black via-true-black/90 to-transparent z-10" />
          <img 
            src="https://images.unsplash.com/photo-1549469502-0db8e42f9b1f?auto=format&fit=crop&q=80&w=2600" 
            alt="Jersey textures background" 
            className="w-full h-full object-cover object-right opacity-40 grayscale"
          />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto w-full flex flex-col md:flex-row items-center gap-12">
          <div className="flex-1 space-y-6">
            <div>
              <div className="inline-block px-3 py-1 bg-volt-yellow text-true-black text-[10px] font-black uppercase tracking-[0.2em] mb-2">TikTok's #1 Custom Shop</div>
              <h1 className="text-[60px] md:text-[100px] font-heading leading-[0.85] uppercase tracking-tight">
                YOUR SQUAD. <br />
                <span className="text-volt-yellow">YOUR DESIGN.</span>
              </h1>
            </div>
            <p className="max-w-md text-lg text-white/60 font-medium leading-relaxed">
              Premium jerseys, poloshirts, and hoodies. Quality <span className="text-white italic">na pang-malakasan</span>. Shipped nationwide from the Philippines.
            </p>
            <div className="pt-4 flex flex-col sm:flex-row gap-4 items-start sm:items-center">
              <Link 
                to="/order"
                className="bg-volt-yellow text-true-black px-10 py-5 font-heading text-xl uppercase tracking-wider flex items-center justify-center gap-3 transition-transform group"
              >
                GET YOUR FREE MOCKUP <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              
              <div className="flex flex-col gap-1 mt-4 sm:mt-0">
                <div className="flex -space-x-2">
                  <div className="w-8 h-8 rounded-full bg-gray-600 border-2 border-true-black"></div>
                  <div className="w-8 h-8 rounded-full bg-gray-500 border-2 border-true-black"></div>
                  <div className="w-8 h-8 rounded-full bg-gray-400 border-2 border-true-black"></div>
                </div>
                <span className="text-[10px] uppercase font-bold text-white/40 tracking-wider">500+ Teams Served</span>
              </div>
            </div>
          </div>
          
          <div className="hidden md:flex flex-1 justify-center relative">
            {/* Abstract floating elements representing apparel design */}
            <div className="w-[300px] h-[450px] bg-gradient-to-tr from-deep-gunmetal to-true-black border border-white/10 rounded-xl shadow-2xl overflow-hidden relative rotate-3">
              <div className="absolute top-4 left-4 flex gap-2">
                <div className="w-3 h-3 rounded-full bg-tiktok-pink"></div>
                <div className="w-3 h-3 rounded-full bg-tiktok-cyan"></div>
              </div>
              <img src="https://images.unsplash.com/photo-1550983556-9199d7da9ff6?w=800&auto=format&fit=crop" className="w-full h-full object-cover mt-12 opacity-80" alt="Jersey Mockup render" />
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Trust Bar */}
      <div className="bg-deep-gunmetal border-y border-white/5 py-4 overflow-hidden relative flex">
        <div className="flex whitespace-nowrap animate-marquee">
          {[...Array(2)].map((_, i) => (
             <div key={i} className="flex items-center gap-12 px-6">
                <span className="font-heading text-xl text-gray-400 flex items-center gap-2"><Shield size={20}/> TRUSTED BY 500+ TEAMS</span>
                <span className="font-heading text-xl text-gray-400 flex items-center gap-2"><Zap size={20}/> 100% NO-FADE SUBLIMATION</span>
                <span className="font-heading text-xl text-gray-400 flex items-center gap-2"><Star size={20}/> PREMIUM FABRIC</span>
                <span className="font-heading text-xl text-gray-400 flex items-center gap-2"><TrendingUp size={20}/> NATIONWIDE SHIPPING</span>
             </div>
          ))}
        </div>
      </div>

      {/* Section 3: How to Order */}
      <section className="py-24 px-4 bg-true-black border-t border-white/10">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-12">
          <div className="flex-1">
            <h3 className="font-heading text-xl text-volt-yellow uppercase tracking-widest mb-1">How it works</h3>
            <p className="text-xs text-white/40 uppercase font-bold tracking-widest mb-12">3 Steps to Glory</p>
            
            <div className="space-y-8">
              {[
                { num: "01", title: "Send Your Idea", desc: "DM us your peg or rough sketch. We'll chat about the vision." },
                { num: "02", title: "Approve Mockup", desc: "Our designers create a 3D digital mockup. FREE for 10+ pcs." },
                { num: "03", title: "Fast Production", desc: "10-14 days turnaround time. Pulido ang tahi, no-fade prints." }
              ].map((step, idx) => (
                <div key={idx} className="flex gap-4 items-start">
                  <div className="font-heading text-4xl opacity-20">{step.num}</div>
                  <div>
                    <h4 className="font-bold text-sm uppercase mb-1">{step.title}</h4>
                    <p className="text-xs text-white/50 leading-relaxed max-w-sm">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-12">
               <Link to="/order" className="inline-block px-10 py-4 border border-white text-sm font-bold uppercase tracking-widest hover:bg-volt-yellow hover:text-true-black hover:border-transparent transition-all">
                  START MY DESIGN
               </Link>
            </div>
          </div>
          <div className="flex-1 hidden md:block">
            {/* Keeping it right-heavy for balance */}
          </div>
        </div>
      </section>

      {/* Payment methods section mimicking the wireframe */}
      <div className="h-40 bg-white/5 p-8 border-y border-white/10 flex items-center justify-center">
        <div className="text-center">
          <div className="text-[10px] uppercase font-black text-white/30 mb-4 tracking-[0.3em]">Payment Methods</div>
          <div className="flex gap-8 grayscale opacity-40 group hover:grayscale-0 transition-all justify-center flex-wrap">
            <span className="text-sm font-bold tracking-widest">GCASH</span>
            <span className="text-sm font-bold tracking-widest">BDO</span>
            <span className="text-sm font-bold tracking-widest">PAYMAYA</span>
            <span className="text-sm font-bold tracking-widest">LBC</span>
          </div>
        </div>
      </div>

      {/* Section 4: Featured Categories */}
      <section className="py-24 px-4 bg-[#050505]">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div>
              <h2 className="text-[50px] md:text-[80px] font-heading leading-tight uppercase tracking-tight text-white mb-2">CHOOSE YOUR <br className="hidden md:block"/><span className="text-volt-yellow">ARSENAL</span></h2>
              <p className="text-gray-400 font-sans">Premium blanks and full prints ready for your branding.</p>
            </div>
            <Link to="/shop" className="text-volt-yellow font-heading text-lg flex items-center gap-1 hover:underline">
              VIEW ALL CATALOG <ArrowRight className="w-4 h-4"/>
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-8">
            {[
              { name: "Full Subli Jerseys", img: "https://images.unsplash.com/photo-1518002171953-a080ee817e1f?w=600&auto=format&fit=crop" },
              { name: "Premium Polos", img: "https://images.unsplash.com/photo-1554568218-0f1715e72254?w=600&auto=format&fit=crop" },
              { name: "Streetwear Hoodies", img: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=600&auto=format&fit=crop" },
              { name: "Event Shirts", img: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&auto=format&fit=crop" }
            ].map((cat, idx) => (
              <div key={idx} className="group relative aspect-video md:aspect-[4/3] rounded-xl overflow-hidden bg-deep-gunmetal">
                <img src={cat.img} alt={cat.name} className="w-full h-full object-cover opacity-60 group-hover:opacity-80 group-hover:scale-105 transition-all duration-500 grayscale group-hover:grayscale-0" />
                <div className="absolute inset-0 flex flex-col justify-end p-6 bg-gradient-to-t from-true-black via-transparent to-transparent">
                  <h3 className="font-heading text-3xl text-white mb-2">{cat.name}</h3>
                  <Link to="/shop" className="w-fit bg-white/10 backdrop-blur-md border border-white/20 text-white font-heading px-4 py-2 text-sm uppercase tracking-wider hover:bg-white hover:text-true-black transition-colors rounded-sm">
                    View Specs
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 5: TikTok Integration */}
      <section className="py-24 px-4 bg-true-black">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-[50px] md:text-[80px] font-heading leading-[0.85] tracking-tight text-white mb-4 uppercase">Trending on <br/><span className="text-[#00F2FE]">@Zapplott</span><span className="text-[#FF0050]">Clothing</span></h2>
          <p className="text-gray-400 font-sans mb-16 max-w-2xl mx-auto">Join the community. Follow us for daily drops and BTS.</p>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            <div className="aspect-[9/16] bg-deep-gunmetal rounded-xl border border-white/10 overflow-hidden relative group">
               <img src="https://images.unsplash.com/photo-1618354691796-d98c9f086202?w=500&auto=format&fit=crop" className="w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-opacity" />
               <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-12 h-12 bg-black/60 rounded-full flex items-center justify-center backdrop-blur-sm border border-white/20">
                     <svg className="w-6 h-6 text-white ml-1" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z" /></svg>
                  </div>
               </div>
            </div>
            <div className="aspect-[9/16] bg-deep-gunmetal rounded-xl border border-white/10 overflow-hidden relative group hidden sm:block">
               <img src="https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=500&auto=format&fit=crop" className="w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-opacity" />
               <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-12 h-12 bg-black/60 rounded-full flex items-center justify-center backdrop-blur-sm border border-white/20">
                     <svg className="w-6 h-6 text-white ml-1" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z" /></svg>
                  </div>
               </div>
            </div>
            <div className="aspect-[9/16] bg-deep-gunmetal rounded-xl border border-white/10 overflow-hidden relative group hidden md:block">
               <img src="https://images.unsplash.com/photo-1550983556-9199d7da9ff6?w=500&auto=format&fit=crop" className="w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-opacity" />
               <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-12 h-12 bg-black/60 rounded-full flex items-center justify-center backdrop-blur-sm border border-white/20">
                     <svg className="w-6 h-6 text-white ml-1" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z" /></svg>
                  </div>
               </div>
            </div>
          </div>
          
          <div className="mt-12">
            <a href="https://tiktok.com/@ZapplottClothing" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-[#111] text-white border border-white/20 font-heading text-lg px-6 py-3 rounded-sm hover:-translate-y-1 hover:border-white transition-all uppercase tracking-widest">
              Follow Us on TikTok
            </a>
          </div>
        </div>
      </section>

      {/* Section 6: Social Proof (The Flex) */}
      <section className="py-24 px-4 bg-true-black border-y border-white/5">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-[50px] md:text-[80px] font-heading leading-tight text-center uppercase tracking-tight text-white mb-16">REAL TEAMS. <br/><span className="text-volt-yellow">REAL FLEX.</span></h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
            {[
              { quote: "Solid ng tela at pulido ang tahi! Definitely ordering again for our next liga.", author: "Mark D.", role: "Basketball Captain" },
              { quote: "Zapplott brought our brand vision to life. Fast transaction and accommodating staff.", author: "Sarah M.", role: "Event Organizer" },
              { quote: "The vibrant colors on the sublimation are insane. Highly recommended!", author: "Jayson R.", role: "Esports Team Mngr" }
            ].map((rev, idx) => (
              <div key={idx} className="bg-deep-gunmetal p-8 rounded-xl relative border border-white/10">
                <div className="flex gap-1 mb-4 text-volt-yellow">
                  {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
                </div>
                <p className="font-sans text-gray-300 mb-6 italic">"{rev.quote}"</p>
                <div>
                  <p className="font-heading text-white text-lg">{rev.author}</p>
                  <p className="font-sans text-xs text-gray-500 uppercase tracking-wider">{rev.role}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center">
            <Link to="/portfolio" className="text-gray-400 hover:text-white font-heading tracking-wide uppercase text-lg border-b border-gray-600 hover:border-white transition-colors pb-1">
              SEE MORE FROM OUR PORTFOLIO
            </Link>
          </div>
        </div>
      </section>

      {/* Section 7: Final Conversion */}
      <section className="relative py-32 px-4 flex justify-center items-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-deep-gunmetal to-true-black z-0" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-lg h-full max-h-lg bg-volt-yellow/10 blur-[120px] rounded-full point-events-none" />
        
        <div className="relative z-10 w-full max-w-3xl mx-auto text-center">
          <h2 className="text-[60px] md:text-[90px] font-heading leading-[0.85] tracking-tight uppercase mb-6">
            READY TO UPGRADE <br/> YOUR SQUAD?
          </h2>
          <p className="text-lg md:text-xl text-gray-400 font-sans mb-10 max-w-xl mx-auto">
            Stop wearing basic. Message us today and let's build your dream apparel.
          </p>
          
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <a href="https://m.me/ZapplottClothing" target="_blank" rel="noopener noreferrer" className="bg-messenger-blue text-white px-10 py-5 font-heading text-xl uppercase tracking-wider flex items-center justify-center gap-3 hover:-translate-y-1 transition-transform group">
              <MessageCircle className="w-6 h-6 fill-current" /> CHAT ON MESSENGER
            </a>
            <Link to="/order" className="border border-white text-white px-10 py-5 font-heading text-xl uppercase tracking-wider flex items-center justify-center gap-3 hover:bg-volt-yellow hover:text-true-black hover:border-transparent transition-all">
              GET A FREE QUOTE
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}
