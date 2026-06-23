"use client";

import { useState } from "react";
import { motion } from "framer-motion";

const galleryItems = [
  {
    title: "Neyyi Kaaram Idly",
    category: "Signature Dish",
    img: "https://images.unsplash.com/photo-1630383249896-424e482df921?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Bubbling Pure Ghee",
    category: "Our Roots",
    img: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Traditional Coffee Craft",
    category: "Craft Brew",
    img: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Slow Roasted Ghee Dosa",
    category: "House Special",
    img: "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&w=1200&q=80",
  },
];

export default function GallerySection() {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  return (
    <section id="gallery" className="relative py-32 bg-[#fbf7f2] overflow-hidden border-t border-[rgba(42,33,25,0.06)]">
      <div className="max-w-5xl mx-auto px-6 mb-16">
        {/* Section Heading */}
        <div className="text-center flex flex-col items-center">
          <div className="flex items-center gap-3 mb-4">
            <span className="h-px w-6 bg-[#8b4c2f]" />
            <span className="text-[#8b4c2f] tracking-[0.25em] uppercase text-[10px] md:text-xs font-bold">
              Visual Tour
            </span>
            <span className="h-px w-6 bg-[#8b4c2f]" />
          </div>
          <h2 className="font-display text-4xl md:text-5xl text-[#2a2119] font-bold">
            Flavors &amp; <em className="text-[#c4974c] italic font-normal font-display">Heritage</em>
          </h2>
          <div className="h-px w-16 bg-[rgba(42,33,25,0.15)] mt-6" />
        </div>
      </div>

      {/* Expanding Accordion Gallery - Restored interactive layout */}
      <div className="flex flex-col md:flex-row w-full h-[70vh] min-h-[480px] md:h-[75vh] md:min-h-[600px] bg-[#2a2119] overflow-hidden border-t border-b border-[rgba(42,33,25,0.12)]">
        {galleryItems.map((item, idx) => {
          const isHovered = hoveredIdx === idx;
          const isAnyHovered = hoveredIdx !== null;

          return (
            <div
              key={idx}
              onMouseEnter={() => setHoveredIdx(idx)}
              onMouseLeave={() => setHoveredIdx(null)}
              className={`relative overflow-hidden transition-all duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] cursor-pointer
                ${isHovered ? "flex-[3.2]" : isAnyHovered ? "flex-[0.6]" : "flex-1"}
                h-full border-b md:border-b-0 md:border-r border-[rgba(246,239,230,0.12)] last:border-0`}
            >
              {/* Image element with scale effect */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={item.img}
                alt={item.title}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 ease-out"
                style={{
                  transform: isHovered ? "scale(1.06)" : "scale(1.00)",
                }}
              />
              
              {/* Light transparent overlay to keep the food image clear as crystal */}
              <div 
                className="absolute inset-0 transition-all duration-500 z-10"
                style={{
                  background: isHovered
                    ? "linear-gradient(to top, rgba(42,33,25,0.65) 0%, rgba(42,33,25,0.1) 50%, transparent 100%)"
                    : "linear-gradient(to top, rgba(42,33,25,0.3) 0%, rgba(42,33,25,0.05) 50%, transparent 100%)"
                }}
              />

              {/* Gold Inner Frame on Hover */}
              <div 
                className={`absolute inset-4 border border-[#c4974c]/25 rounded-xl pointer-events-none z-30 transition-opacity duration-500
                  ${isHovered ? "opacity-100" : "opacity-0"}`}
              />

              {/* Caption Content */}
              <div className="absolute inset-0 p-6 md:p-8 flex flex-col justify-end z-20">
                {/* Category tag */}
                <div 
                  className={`text-[9px] tracking-[0.25em] text-[#c4974c] uppercase font-bold transition-all duration-500
                    ${isHovered ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0 md:opacity-40"}`}
                >
                  {item.category}
                </div>

                {/* Title */}
                <h3 
                  className={`font-display font-bold text-[#f6efe6] mt-1 filter drop-shadow-[0_2px_4px_rgba(0,0,0,0.4)] transition-all duration-500 origin-left whitespace-nowrap
                    ${isHovered 
                      ? "text-2xl md:text-3xl translate-y-0 opacity-100 scale-100" 
                      : "text-lg md:text-xl md:rotate-90 md:translate-x-4 md:-translate-y-6 opacity-80"
                    }`}
                >
                  {item.title}
                </h3>

                {/* Animated Gold Divider Line */}
                <div 
                  className={`h-px bg-[#c4974c]/40 mt-4 transition-all duration-500 rounded-full
                    ${isHovered ? "w-16 opacity-100" : "w-0 opacity-0"}`}
                />
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
