import { useState } from 'react';
import { Send } from 'lucide-react';

const CATEGORIES = ["All", "Basketball", "Esports", "Polos", "Streetwear"];

const ARCHIVE_ITEMS = [
  { id: "ZP-001", name: "Venom Strike Dark", category: "Esports", img: "https://images.unsplash.com/photo-1518002171953-a080ee817e1f?w=600&auto=format&fit=crop" },
  { id: "ZP-002", name: "Manila Kings", category: "Basketball", img: "https://images.unsplash.com/photo-1546422904-90eab23c3d7e?w=600&auto=format&fit=crop" },
  { id: "ZP-003", name: "Corporate Elite", category: "Polos", img: "https://images.unsplash.com/photo-1554568218-0f1715e72254?w=600&auto=format&fit=crop" },
  { id: "ZP-004", name: "Neon Rider", category: "Streetwear", img: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=600&auto=format&fit=crop" },
  { id: "ZP-005", name: "Cyber Samurai", category: "Esports", img: "https://images.unsplash.com/photo-1614666008687-f8233d6b0597?w=600&auto=format&fit=crop" },
  { id: "ZP-006", name: "Classic Hoops", category: "Basketball", img: "https://images.unsplash.com/photo-1515523110800-9415d13b84a8?w=600&auto=format&fit=crop" },
];

export default function Shop() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredItems = activeCategory === "All" 
    ? ARCHIVE_ITEMS 
    : ARCHIVE_ITEMS.filter(item => item.category === activeCategory);

  return (
    <div className="bg-true-black min-h-screen pt-12 pb-24 px-4 font-sans text-white">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="mb-12 md:mb-16">
          <h1 className="text-[60px] md:text-[100px] font-heading leading-[0.85] uppercase tracking-tight mb-6">The Archive</h1>
          <p className="text-gray-400 max-w-2xl text-lg">
            Browse our base templates and past releases. See something you like? Click "Customize" to send it straight to our Messenger to start your free mockup.
          </p>
        </div>

        {/* Filter Bar */}
        <div className="flex overflow-x-auto no-scrollbar gap-2 mb-12 pb-2">
          {CATEGORIES.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`whitespace-nowrap px-6 py-2 rounded-full font-heading uppercase tracking-wider text-sm border transition-all ${
                activeCategory === cat 
                  ? 'border-volt-yellow bg-volt-yellow text-true-black' 
                  : 'border-white/20 bg-transparent text-gray-400 hover:border-white/50 hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {filteredItems.map(item => (
            <div key={item.id} className="group relative bg-deep-gunmetal rounded-lg overflow-hidden border border-white/5 hover:border-volt-yellow/50 transition-all">
              
              <div className="aspect-[4/5] overflow-hidden relative bg-[#111]">
                {/* Fallback pattern if image is missing */}
                <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '24px 24px' }}></div>
                <img 
                  src={item.img} 
                  alt={item.name} 
                  className="absolute inset-0 w-full h-full object-cover object-center grayscale group-hover:grayscale-0 transition-all duration-700 ease-in-out group-hover:scale-105 opacity-80" 
                />
                
                {/* Hover Overlay CTA */}
                <div className="absolute inset-x-0 bottom-0 p-6 opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 flex justify-center bg-gradient-to-t from-black/80 to-transparent">
                  <a 
                    href={`https://m.me/ZapplottClothing?text=Hi%20Zapplott!%20I%20want%20to%20customize%20design%20${item.id}%20(${item.name})`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-volt-yellow text-true-black font-heading w-full py-3 flex items-center justify-center gap-2 rounded-sm text-lg hover:bg-white transition-colors"
                  >
                    CUSTOMIZE THIS <Send className="w-4 h-4" />
                  </a>
                </div>
              </div>

              <div className="p-5 flex justify-between items-end bg-gradient-to-t from-deep-gunmetal to-transparent relative z-10">
                <div>
                  <p className="text-xs font-heading tracking-widest text-gray-500 uppercase mb-1">Code: {item.id}</p>
                  <h3 className="font-heading text-2xl text-white tracking-wide">{item.name}</h3>
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </div>
  );
}
