import { Link } from 'react-router-dom';
import { ShieldCheck, Zap, Scissors } from 'lucide-react';

export default function About() {
  return (
    <div className="bg-true-black min-h-screen pt-12 pb-24 px-4 font-sans text-white">
      <div className="max-w-7xl mx-auto">
        
        {/* Header & Main Image */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-24">
          <div>
            <div className="inline-block px-3 py-1 bg-volt-yellow text-true-black text-[10px] font-black uppercase tracking-[0.2em] mb-4">Behind The Scenes</div>
            <h1 className="text-[60px] md:text-[100px] font-heading leading-[0.85] uppercase tracking-tight mb-6">We Are <br/><span className="text-volt-yellow">Zapplott.</span></h1>
            <div className="space-y-6 text-gray-300 text-lg leading-relaxed">
              <p>
                Born from a passion for streetwear and team culture, Zapplott Clothing isn't just a printing shop. We are creators.
              </p>
              <p>
                Whether you're building a brand, gearing up for the finals, or organizing a massive event, we deliver premium custom garments built to last. No shortcuts. Just pure, high-quality sublimation and expert tailoring.
              </p>
              <p className="border-l-4 border-volt-yellow pl-4 italic text-white font-medium">
                "Quality na pang-malakasan. We treat every order, big or small, like it's going on a billboard."
              </p>
            </div>
            <div className="mt-8">
              <Link to="/order" className="bg-white text-true-black font-heading text-xl px-8 py-4 rounded-sm hover:-translate-y-1 transition-transform inline-block">
                JOIN THE MOVEMENT
              </Link>
            </div>
          </div>

          <div className="relative">
            <div className="aspect-[4/5] object-cover rounded-xl overflow-hidden bg-deep-gunmetal">
              <img 
                 src="https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=800&auto=format&fit=crop" 
                 alt="Zapplott Quality Apparel" 
                 className="w-full h-full object-cover grayscale opacity-80"
              />
            </div>
            {/* Overlay badge */}
            <div className="absolute -bottom-6 -left-6 bg-deep-gunmetal border border-white/10 p-6 rounded-lg shadow-2xl">
              <p className="font-heading text-3xl text-volt-yellow mb-1">100%</p>
              <p className="text-xs uppercase tracking-widest text-gray-400">Premium Sublimation</p>
            </div>
          </div>
        </div>

        {/* Core Values */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 py-16 border-t border-white/10">
          <div className="bg-deep-gunmetal p-8 rounded-xl border border-white/5">
            <ShieldCheck className="w-12 h-12 text-volt-yellow mb-6" />
            <h3 className="font-heading text-2xl mb-4 tracking-wide text-white uppercase">Unmatched Quality</h3>
            <p className="text-gray-400 leading-relaxed text-sm">
              Premium fabrics that breathe and stretch. Our sublimation process ensures zero fading, even after 100 washes.
            </p>
          </div>

          <div className="bg-deep-gunmetal p-8 rounded-xl border border-white/5">
            <Zap className="w-12 h-12 text-volt-yellow mb-6" />
            <h3 className="font-heading text-2xl mb-4 tracking-wide text-white uppercase">Speed & Precision</h3>
            <p className="text-gray-400 leading-relaxed text-sm">
              Fast turnaround without sacrificing detail. We stick to our timeline so you can stick to yours.
            </p>
          </div>

          <div className="bg-deep-gunmetal p-8 rounded-xl border border-white/5">
            <Scissors className="w-12 h-12 text-volt-yellow mb-6" />
            <h3 className="font-heading text-2xl mb-4 tracking-wide text-white uppercase">Made for Filipinos</h3>
            <p className="text-gray-400 leading-relaxed text-sm">
              Proudly local, world-class execution. Tailored fit designed specifically for the Asian market structure.
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}
