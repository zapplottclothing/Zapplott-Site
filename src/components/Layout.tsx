import { Link, Outlet, useLocation } from 'react-router-dom';
import { Menu, X, MessageCircle, ShoppingBag, ShieldCheck, Zap } from 'lucide-react';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';

export default function Layout() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setIsMenuOpen(false);
    window.scrollTo(0, 0);
  }, [location]);

  return (
    <div className="relative min-h-screen flex flex-col bg-true-black text-light-ash">
      <div className="grain fixed inset-0 z-0"></div>

      {/* Announcement Bar */}
      <div className="bg-volt-yellow text-true-black font-semibold text-xs py-2 px-4 text-center">
        🔥 FREE Design Mockup for orders of 10+ pcs! Nationwide Shipping.
      </div>

      {/* Navbar */}
      <nav className="relative z-50 flex justify-between items-center px-4 md:px-10 py-6 border-b border-white/10 glass">
        <div className="max-w-7xl mx-auto w-full flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-10 h-10 bg-volt-yellow flex items-center justify-center font-black text-2xl font-heading italic text-true-black">Z</div>
            <span className="font-heading text-2xl tracking-tighter text-white">ZAPPLOTT<span className="text-volt-yellow underline">CLOTHING</span></span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8 text-xs font-bold uppercase tracking-widest text-white/80">
            <Link to="/portfolio" className="hover:text-volt-yellow transition-colors">Portfolio</Link>
            <Link to="/shop" className="hover:text-volt-yellow transition-colors">Shop</Link>
            <Link to="/faq" className="hover:text-volt-yellow transition-colors">FAQ</Link>
            <Link to="/about" className="hover:text-volt-yellow transition-colors">About</Link>
            <Link to="/order" className="px-6 py-2 border border-white text-xs font-bold uppercase tracking-widest hover:bg-volt-yellow hover:text-true-black hover:border-transparent transition-all">
              Get Free Quote
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden p-2 text-white"
            onClick={() => setIsMenuOpen(true)}
          >
            <Menu className="h-6 w-6" />
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-0 z-50 bg-true-black flex flex-col pt-20 px-6 glass"
          >
            <div className="grain fixed inset-0 z-0"></div>
            <button 
              className="absolute top-6 right-6 p-2 text-white z-10"
              onClick={() => setIsMenuOpen(false)}
            >
              <X className="h-8 w-8" />
            </button>
            <div className="flex flex-col gap-6 text-2xl font-heading uppercase tracking-tighter z-10">
              <Link to="/portfolio" className="hover:text-volt-yellow">Portfolio</Link>
              <Link to="/shop" className="hover:text-volt-yellow">Shop</Link>
              <Link to="/faq" className="hover:text-volt-yellow">FAQ</Link>
              <Link to="/about" className="hover:text-volt-yellow">About</Link>
            </div>
            <Link 
              to="/order" 
              className="mt-auto mb-20 bg-volt-yellow text-true-black font-heading text-3xl py-4 rounded-sm text-center uppercase tracking-tight z-10"
            >
              GET FREE QUOTE
            </Link>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <main className="relative z-10 flex-1 flex flex-col">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="bg-deep-gunmetal border-t border-white/5 py-12 px-4 pb-28 md:pb-12">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Zap className="h-6 w-6 text-volt-yellow" />
              <span className="font-heading text-2xl tracking-wide text-white">ZAPPLOTT</span>
            </div>
            <p className="text-sm text-gray-400 mb-6 font-sans">
              Premium custom apparel for teams, brands, and events. Proudly made in the Philippines.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-volt-yellow hover:text-true-black transition-colors">
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M22.675 0h-21.35C.597 0 0 .597 0 1.325v21.351C0 23.403.597 24 1.325 24H12.82v-9.294H9.692v-3.622h3.128V8.413c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.313h3.587l-.467 3.622h-3.12V24h6.116c.73 0 1.323-.597 1.323-1.325V1.325C24 .597 23.403 0 22.675 0z"/></svg>
              </a>
              <a href="https://tiktok.com/@ZapplottClothing" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-tiktok-pink hover:text-white transition-colors">
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/></svg>
              </a>
            </div>
          </div>
          
          <div>
            <h3 className="font-heading tracking-wide text-white mb-4 text-xl">Quick Links</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><Link to="/shop" className="hover:text-volt-yellow transition-colors">The Archive</Link></li>
              <li><Link to="/portfolio" className="hover:text-volt-yellow transition-colors">Portfolio</Link></li>
              <li><Link to="/faq" className="hover:text-volt-yellow transition-colors">FAQ</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-heading tracking-wide text-white mb-4 text-xl">Contact</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>Message us on Facebook or TikTok</li>
              <li>Mon - Sat: 9AM - 6PM</li>
            </ul>
          </div>

          <div>
            <h3 className="font-heading tracking-wide text-white mb-4 text-xl">We Accept</h3>
            <div className="flex flex-wrap gap-2">
              <span className="text-xs border border-white/20 rounded-sm px-2 py-1 text-gray-300">GCash</span>
              <span className="text-xs border border-white/20 rounded-sm px-2 py-1 text-gray-300">Maya</span>
              <span className="text-xs border border-white/20 rounded-sm px-2 py-1 text-gray-300">BDO/BPI</span>
            </div>
          </div>
        </div>
        
        <div className="flex flex-col md:flex-row justify-between items-center max-w-7xl mx-auto mt-12 pt-8 border-t border-white/5 text-xs text-gray-500">
          <p>© {new Date().getFullYear()} Zapplott Clothing. All rights reserved.</p>
          <div className="flex items-center gap-1 mt-2 md:mt-0 font-medium">
            <ShieldCheck className="w-4 h-4" /> DTI Registered
          </div>
        </div>
      </footer>

      {/* Sticky Mobile CTA */}
      <div className="fixed bottom-0 left-0 right-0 p-4 md:hidden z-40 bg-gradient-to-t from-true-black via-true-black to-transparent">
        <a 
          href="https://m.me/ZapplottClothing" 
          target="_blank" 
          rel="noopener noreferrer"
          className="bg-messenger-blue text-white font-heading text-xl w-full py-4 rounded-full flex items-center justify-center gap-2 shadow-xl shadow-messenger-blue/20"
        >
          <MessageCircle className="w-5 h-5 fill-current" />
          CHAT ON MESSENGER
        </a>
      </div>
    </div>
  );
}
