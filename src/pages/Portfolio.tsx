import { useState, useRef, MouseEvent, TouchEvent } from 'react';
import { Play } from 'lucide-react';

export default function Portfolio() {
  const [sliderPosition, setSliderPosition] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);
  
  const handleDrag = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
    const percent = Math.max(0, Math.min((x / rect.width) * 100, 100));
    setSliderPosition(percent);
  };

  return (
    <div className="bg-true-black min-h-screen pt-12 pb-24 px-4 font-sans text-white">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="mb-16 text-center">
          <div className="inline-block px-3 py-1 bg-volt-yellow text-true-black text-[10px] font-black uppercase tracking-[0.2em] mb-4">Our Best Work</div>
          <h1 className="text-[60px] md:text-[100px] font-heading leading-[0.85] uppercase tracking-tight mb-6">Our Craft. <br className="hidden md:block"/><span className="text-volt-yellow">Our Pride.</span></h1>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            We don't just print; we engineer confidence. Check out our recent deployments and see how we turn rough ideas into reality.
          </p>
        </div>

        {/* Section 1: Sketch to Reality (Before/After Slider) */}
        <div className="mb-32">
          <h2 className="text-3xl font-heading mb-8 uppercase tracking-wide text-center">Sketch to Reality</h2>
          
          <div 
             ref={containerRef}
             className="relative w-full max-w-4xl mx-auto aspect-video md:aspect-[21/9] rounded-xl overflow-hidden cursor-ew-resize bg-deep-gunmetal border border-white/10"
             onMouseMove={(e: MouseEvent<HTMLDivElement>) => handleDrag(e.clientX)}
             onTouchMove={(e: TouchEvent<HTMLDivElement>) => handleDrag(e.touches[0].clientX)}
          >
            {/* "After" Image (Reality) */}
            <div className="absolute inset-0 w-full h-full">
               <div className="absolute top-4 right-4 bg-black/60 backdrop-blur px-3 py-1 text-xs font-heading tracking-widest rounded-sm z-10 border border-white/10 text-volt-yellow">REALITY</div>
               <img 
                 src="https://images.unsplash.com/photo-1515523110800-9415d13b84a8?w=1200&auto=format&fit=crop" 
                 alt="Final Product" 
                 className="w-full h-full object-cover"
                 draggable="false"
               />
            </div>

            {/* "Before" Image (Sketch/Peg) */}
            <div 
              className="absolute inset-y-0 left-0 overflow-hidden" 
              style={{ width: `${sliderPosition}%` }}
            >
              <div className="absolute top-4 left-4 bg-black/60 backdrop-blur px-3 py-1 text-xs font-heading tracking-widest rounded-sm z-10 border border-white/10 text-white">SKETCH / PEG</div>
              {/* Overlay simulating a sketch or flat design concept */}
              <img 
                 src="https://images.unsplash.com/photo-1549469502-0db8e42f9b1f?w=1200&auto=format&fit=crop" 
                 alt="Initial Sketch" 
                 className="w-full h-full object-cover max-w-[100vw] min-w-full opacity-80 mix-blend-luminosity"
                 style={{ width: '100vw', maxWidth: 'none', transform: 'translateX(0)' }} 
                 draggable="false"
               />
               <div className="absolute inset-0 bg-blue-900/20 mix-blend-color"></div>
            </div>

            {/* Slider Handle */}
            <div 
              className="absolute inset-y-0 w-1 bg-white shadow-[0_0_10px_rgba(255,255,255,0.5)] cursor-ew-resize -ml-0.5 flex items-center justify-center pointer-events-none"
              style={{ left: `${sliderPosition}%` }}
            >
              <div className="w-8 h-8 bg-volt-yellow rounded-full flex items-center justify-center shadow-lg transform -translate-x-[14px]">
                <div className="w-4 h-4 text-true-black flex items-center justify-center">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4"><path d="M8 9l-4 3 4 3M16 15l4-3-4-3"/></svg>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Section 2: Team Gallery */}
        <div>
          <h2 className="text-3xl font-heading mb-8 uppercase tracking-wide text-center">Team Deployments</h2>
          
          <div className="columns-1 md:columns-2 lg:columns-3 gap-4 space-y-4">
            {[
              "https://images.unsplash.com/photo-1511886929837-354d827aae26?w=600&auto=format&fit=crop",
              "https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?w=800&auto=format&fit=crop",
              "https://images.unsplash.com/photo-1614666008687-f8233d6b0597?w=600&auto=format&fit=crop",
              "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&auto=format&fit=crop",
              "https://images.unsplash.com/photo-1546422904-90eab23c3d7e?w=600&auto=format&fit=crop",
              "https://images.unsplash.com/photo-1518002171953-a080ee817e1f?w=800&auto=format&fit=crop",
            ].map((img, i) => (
              <div key={i} className="break-inside-avoid relative group rounded-lg overflow-hidden bg-deep-gunmetal">
                <img src={img} alt={`Gallery ${i}`} className="w-full object-cover grayscale opacity-70 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-500" loading="lazy" />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                   <div className="bg-white/10 backdrop-blur p-4 rounded-full">
                     <Play className="w-6 h-6 text-volt-yellow fill-volt-yellow" />
                   </div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
