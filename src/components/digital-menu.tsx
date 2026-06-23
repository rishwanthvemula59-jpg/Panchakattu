"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const categories = [
  { id: "all", label: "All Items" },
  { id: "idlis-pongal", label: "Idli & Pongal" },
  { id: "dosas", label: "Dosas" },
  { id: "specials", label: "Raayalaseema Specials" },
  { id: "drinks-sweets", label: "Drinks & Sweets" },
];

interface MenuItem {
  name: string;
  category: string;
  description: string;
  tag: string;
  price: string;
  image: string;
  ingredients: string[];
  isBestSeller: boolean;
  spiceLevel: number; // 0 to 3
  gheeRichness: number; // 0 to 3
}

const menuItems: MenuItem[] = [
  {
    name: "Neyyi Kaaram Idly (2)",
    category: "idlis-pongal",
    description: "Soft steamed idlis spiced with aromatic red podi and rich ghee. Served with traditional coconut chutney.",
    tag: "Signature Special",
    price: "₹75",
    image: "https://images.unsplash.com/photo-1630383249896-424e482df921?auto=format&fit=crop&w=600&q=80",
    ingredients: ["Spicy Podi", "Pure Ghee", "Fresh Chutney"],
    isBestSeller: true,
    spiceLevel: 2,
    gheeRichness: 2,
  },
  {
    name: "Neyyi Pongal",
    category: "idlis-pongal",
    description: "Warm, comforting rice and lentil dish tempered with black pepper, cashews, and rich ghee.",
    tag: "Ghee Rich",
    price: "₹75",
    image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=600&q=80",
    ingredients: ["Black Peppercorn", "Cashews", "Desi Ghee"],
    isBestSeller: true,
    spiceLevel: 0,
    gheeRichness: 3,
  },
  {
    name: "Idly (2)",
    category: "idlis-pongal",
    description: "Soft, pillowy steamed rice cakes served fresh with coconut and peanut chutneys.",
    tag: "Morning Fresh",
    price: "₹45",
    image: "https://images.unsplash.com/photo-1630383249896-424e482df921?auto=format&fit=crop&w=600&q=80",
    ingredients: ["Stone-ground Batter", "Steamed", "Peanut Chutney"],
    isBestSeller: false,
    spiceLevel: 0,
    gheeRichness: 0,
  },
  {
    name: "Neyyi Kaaram Dosa",
    category: "specials",
    description: "Crispy dosa smeared with spicy red chutney and a generous amount of pure ghee.",
    tag: "Highly Recommended",
    price: "₹85",
    image: "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&w=600&q=80",
    ingredients: ["Spicy Kaaram", "A2 Ghee", "Crisp Batter"],
    isBestSeller: true,
    spiceLevel: 3,
    gheeRichness: 3,
  },
  {
    name: "Neyyi Kaaram Palyam Dosa",
    category: "specials",
    description: "Ghee Kaaram Dosa stuffed with our signature spiced potato palyam mash.",
    tag: "Chef's Special",
    price: "₹95",
    image: "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&w=600&q=80",
    ingredients: ["Spiced Potato Palyam", "Podi Mix", "Ghee Finish"],
    isBestSeller: true,
    spiceLevel: 3,
    gheeRichness: 3,
  },
  {
    name: "Neyyi Kaaram Onion Dosa",
    category: "specials",
    description: "Crispy golden dosa topped with finely chopped onions, spicy kaaram, and premium ghee.",
    tag: "Crispy Onion",
    price: "₹95",
    image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=600&q=80",
    ingredients: ["Chopped Onions", "Rayalaseema Chutney", "Pure Ghee"],
    isBestSeller: false,
    spiceLevel: 2,
    gheeRichness: 3,
  },
  {
    name: "Palyam Dosa",
    category: "dosas",
    description: "Classic South Indian dosa served with potato palyam stuffing and chutneys.",
    tag: "All-Time Favourite",
    price: "₹55",
    image: "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&w=600&q=80",
    ingredients: ["Potato Mash", "Crispy Batter", "Coconut Chutney"],
    isBestSeller: false,
    spiceLevel: 1,
    gheeRichness: 1,
  },
  {
    name: "Filter Coffee",
    category: "drinks-sweets",
    description: "Authentic chicory-infused South Indian filter coffee brewed with boiling milk.",
    tag: "Hot Beverage",
    price: "₹20",
    image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=600&q=80",
    ingredients: ["Chicory Blend", "Boiling Milk", "Foamy Pour"],
    isBestSeller: true,
    spiceLevel: 0,
    gheeRichness: 0,
  },
];

const ChiliIcon = ({ active }: { active: boolean }) => (
  <svg 
    className={`w-3.5 h-3.5 transition-all duration-300 ${
      active ? "text-[#8b4c2f] fill-[#8b4c2f] scale-110" : "text-[#2a2119]/15 fill-none"
    }`} 
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M12 2c-.5 1-1.5 1.5-2.5 2C8 5.5 6.5 7.5 6 9.5c-.5 2 0 4.5 1.5 6s4 2.5 6 2c2-.5 4-2 4.5-4c.5-2-.5-4.5-2-6-1-1-2-1.5-2.5-2.5" />
    <path d="M12 2c.5.5.8 1.3.5 2-.3.7-1 1-1.5 1.5" />
  </svg>
);

const GheePotIcon = ({ active }: { active: boolean }) => (
  <svg 
    className={`w-4 h-4 transition-all duration-300 ${
      active ? "text-[#c4974c] fill-[#c4974c] scale-110" : "text-[#2a2119]/15 fill-none"
    }`} 
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M6 8h12a1 1 0 0 1 1 1v10a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3V9a1 1 0 0 1 1-1z" />
    <path d="M9 5h6a1 1 0 0 1 1 1v2H8V6a1 1 0 0 1 1-1z" />
    <path d="M12 11v6" />
    <path d="M10 14h4" />
  </svg>
);

export default function DigitalMenu() {
  const [activeCategory, setActiveCategory] = useState("all");

  const filteredItems = menuItems.filter(
    (item) => activeCategory === "all" || item.category === activeCategory
  );

  return (
    <section id="menu" className="relative py-36 px-6 bg-[#fbf7f2] overflow-hidden border-t border-[rgba(42,33,25,0.06)]">
      {/* Exquisite Watermark Background Word */}
      <span className="absolute right-0 bottom-6 font-display text-[10vw] font-bold text-[#2a2119]/[0.01] pointer-events-none select-none uppercase tracking-widest">
        MENU
      </span>

      <div className="max-w-5xl mx-auto relative z-10">
        
        {/* Section Heading */}
        <div className="text-center flex flex-col items-center mb-20">
          <div className="flex items-center gap-3 mb-4">
            <span className="h-px w-6 bg-[#8b4c2f]" />
            <span className="text-[#8b4c2f] tracking-[0.3em] uppercase text-[10px] md:text-xs font-bold">
              Signature Menu
            </span>
            <span className="h-px w-6 bg-[#8b4c2f]" />
          </div>
          <h2 className="font-display text-4xl md:text-5xl text-[#2a2119] font-bold">
            South Indian <em className="text-[#c4974c] italic font-normal font-display">Favorites</em>
          </h2>
          <div className="h-px w-16 bg-[rgba(42,33,25,0.15)] mt-6" />
        </div>

        {/* Category Filter Tab Bar - Luxurious borders and dynamic transitions */}
        <div className="flex flex-wrap justify-center gap-3 mb-20 max-w-4xl mx-auto">
          {categories.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`relative px-6 py-3 rounded-full text-xs font-bold uppercase tracking-widest transition-all duration-500 overflow-hidden ${
                  isActive
                    ? "text-[#f6efe6] bg-[#8b4c2f] shadow-[0_4px_12px_rgba(139,76,47,0.18)]"
                    : "text-[#6f6257] border border-[rgba(42,33,25,0.12)] hover:border-[#8b4c2f] hover:text-[#8b4c2f] bg-[#fbf7f2]"
                }`}
              >
                <span className="relative z-10">{cat.label}</span>
              </button>
            );
          })}
        </div>

        {/* Menu Items Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 min-h-[400px]"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div
                key={item.name}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.4, ease: "easeInOut" }}
                className="bg-[#fbf7f2] border border-[rgba(42,33,25,0.1)] rounded-2xl flex flex-col justify-between overflow-hidden shadow-[0_4px_20px_rgba(42,33,25,0.02)] hover:shadow-[0_20px_40px_rgba(42,33,25,0.06)] hover:border-[#c4974c]/30 group transition-all duration-500"
              >
                {/* Image Section with double frame styling */}
                <div className="relative aspect-[1.35] overflow-hidden w-full bg-[#f1e7da] border-b border-[rgba(42,33,25,0.08)]">
                  {/* Food Image */}
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover transition-transform duration-[1.4s] ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-[#2a2119]/5 transition-opacity duration-500 group-hover:opacity-0" />

                  {/* Best Seller Floating Badge */}
                  {item.isBestSeller && (
                    <span className="absolute top-4 left-4 bg-[#8b4c2f] text-[#f6efe6] text-[8px] uppercase font-bold tracking-widest px-3 py-1 rounded shadow-md z-20">
                      Best Seller
                    </span>
                  )}
                </div>

                {/* Content Section */}
                <div className="p-6 md:p-7 flex flex-col justify-between flex-1 relative bg-[#fbf7f2]">
                  <div>
                    {/* Tag badge & Spice/Ghee Metrics */}
                    <div className="mb-4 flex items-center justify-between">
                      <span className="text-[9px] uppercase tracking-[0.18em] text-[#6f6257]/70 font-bold">
                        {item.tag}
                      </span>

                      {/* Micro-Metrics (Spice & Ghee levels) */}
                      <div className="flex items-center gap-3.5">
                        {item.spiceLevel > 0 && (
                          <div className="flex items-center gap-0.5" title={`Spice Level: ${item.spiceLevel}/3`}>
                            {[1, 2, 3].map((s) => (
                              <ChiliIcon key={s} active={item.spiceLevel >= s} />
                            ))}
                          </div>
                        )}
                        {item.gheeRichness > 0 && (
                          <div className="flex items-center gap-0.5" title={`Ghee Richness: ${item.gheeRichness}/3`}>
                            {[1, 2, 3].map((g) => (
                              <GheePotIcon key={g} active={item.gheeRichness >= g} />
                            ))}
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Dish Title & Price Row (Serif font for luxury look) */}
                    <div className="flex justify-between items-baseline mb-3 gap-3">
                      <h3 className="font-display text-lg font-bold text-[#2a2119] group-hover:text-[#8b4c2f] transition-colors duration-300">
                        {item.name}
                      </h3>
                      <span className="text-lg font-display font-bold text-[#c4974c] shrink-0">
                        {item.price}
                      </span>
                    </div>
                    
                    {/* Dish Description */}
                    <p className="text-[#6f6257] text-sm leading-relaxed mb-5">
                      {item.description}
                    </p>

                    {/* Key Ingredients Pill List */}
                    <div className="flex flex-wrap gap-1.5 mt-2">
                      {item.ingredients.map((ing, i) => (
                        <span key={i} className="text-[9px] text-[#6f6257]/80 bg-[#f1e7da] border border-[rgba(42,33,25,0.06)] px-2 py-0.5 rounded">
                          {ing}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Bottom Premium Accent Frame */}
                  <div className="mt-8 pt-4 border-t border-[rgba(42,33,25,0.08)] flex items-center justify-between text-[8px] text-[#6f6257] font-semibold tracking-widest uppercase">
                    <span className="text-[8px] text-[#8b4c2f]">Heritage Recipe</span>
                    <span className="w-1.5 h-1.5 rounded-full bg-[#c4974c]/50" />
                  </div>
                </div>

              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Dynamic Empty State */}
        {filteredItems.length === 0 && (
          <div className="text-center py-20">
            <p className="text-[#6f6257] italic">No specialties found in this category.</p>
          </div>
        )}

      </div>
    </section>
  );
}
