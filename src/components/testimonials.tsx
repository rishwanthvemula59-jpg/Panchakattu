"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const reviews = [
  {
    text: "The Neyyi Karam Dosa here is a culinary masterpiece. Crispy, ghee-rich, and the spice is perfectly balanced. It tastes exactly like the traditional kitchens of Rayalaseema.",
    author: "Rajesh K.",
    role: "Patron since 2021",
    rating: 5,
  },
  {
    text: "Softest idlis and most fragrant filter coffee in Hyderabad. You can tell they use premium ingredients and clean preparation. It has become our weekend family ritual.",
    author: "Sowmya V.",
    role: "Regular Guest",
    rating: 5,
  },
  {
    text: "A truly premium South Indian breakfast experience. The service is quick, the hygiene is immaculate, and the hospitality is incredibly warm and inviting.",
    author: "Anish S.",
    role: "Food Connoisseur",
    rating: 5,
  },
  {
    text: "Panchakattu Dosa brings a rare, soulful honesty to South Indian dining. Every bite of the Ghee Karam Dosa feels like a warm embrace from home.",
    author: "Meera R.",
    role: "Patron",
    rating: 5,
  },
];

export default function Testimonials() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  const next = () => {
    setActiveIdx((prev) => (prev + 1) % reviews.length);
  };
  
  const prev = () => {
    setActiveIdx((prev) => (prev - 1 + reviews.length) % reviews.length);
  };

  // Auto-scroll testimonials with pause-on-hover logic for better UX
  useEffect(() => {
    if (isHovered) return;
    const interval = setInterval(() => {
      next();
    }, 5000);
    return () => clearInterval(interval);
  }, [isHovered]);

  return (
    <section id="testimonials" className="relative py-32 px-6 bg-[#f6efe6] overflow-hidden border-t border-[rgba(42,33,25,0.06)]">
      {/* Decorative leaf details */}
      <div 
        className="absolute left-12 bottom-12 w-48 h-48 rounded-full opacity-[0.015] pointer-events-none"
        style={{ background: "radial-gradient(circle, var(--accent-leaf) 0%, transparent 70%)" }}
      />

      <div className="max-w-4xl mx-auto relative z-10">
        
        {/* Section Heading */}
        <div className="text-center flex flex-col items-center mb-16">
          <div className="flex items-center gap-3 mb-4">
            <span className="h-px w-6 bg-[#8b4c2f]" />
            <span className="text-[#8b4c2f] tracking-[0.25em] uppercase text-[10px] md:text-xs font-bold">
              Guest Experiences
            </span>
            <span className="h-px w-6 bg-[#8b4c2f]" />
          </div>
          <h2 className="font-display text-4xl md:text-5xl text-[#2a2119] font-bold">
            Kind Words from <em className="text-[#c4974c] italic font-normal font-display">Our Patrons</em>
          </h2>
          <div className="h-px w-16 bg-[rgba(42,33,25,0.15)] mt-6" />
        </div>

        {/* Premium Testimonial Card Slider */}
        <div 
          className="relative min-h-[320px] flex items-center justify-center"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          
          <AnimatePresence mode="wait">
            <motion.div
              key={activeIdx}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.5 }}
              className="w-full bg-[#fbf7f2] border border-[rgba(42,33,25,0.12)] p-10 md:p-14 rounded-2xl shadow-[0_12px_40px_rgba(42,33,25,0.04)] relative flex flex-col justify-between"
            >
              {/* Elegant Quote Icon */}
              <span className="absolute top-8 right-10 font-display text-7xl text-[#c4974c]/10 leading-none select-none block">
                “
              </span>

              <div className="space-y-6">
                <p className="text-xl md:text-2xl font-display italic text-[#2a2119] leading-relaxed pr-8">
                  {reviews[activeIdx].text}
                </p>
                
                <div className="flex flex-col">
                  <span className="text-sm font-bold text-[#8b4c2f] tracking-widest uppercase">
                    {reviews[activeIdx].author}
                  </span>
                  <span className="text-xs text-[#6f6257] mt-0.5">
                    {reviews[activeIdx].role}
                  </span>
                </div>
              </div>

              {/* Rating stars */}
              <div className="mt-8 flex gap-1 text-[#c4974c] text-xs">
                {"★".repeat(reviews[activeIdx].rating)}
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation Arrows */}
          <div className="absolute -bottom-20 left-1/2 -translate-x-1/2 flex items-center gap-6">
            <button
              onClick={prev}
              aria-label="Previous testimonial"
              className="w-11 h-11 rounded-full border border-[rgba(42,33,25,0.12)] flex items-center justify-center text-[#2a2119] hover:bg-[#8b4c2f] hover:text-[#f6efe6] transition-colors duration-300"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>

            {/* Dots indicator */}
            <div className="flex gap-2">
              {reviews.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveIdx(idx)}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    activeIdx === idx ? "w-6 bg-[#8b4c2f]" : "w-1.5 bg-[#6f6257]/30"
                  }`}
                  aria-label={`Go to testimonial ${idx + 1}`}
                />
              ))}
            </div>

            <button
              onClick={next}
              aria-label="Next testimonial"
              className="w-11 h-11 rounded-full border border-[rgba(42,33,25,0.12)] flex items-center justify-center text-[#2a2119] hover:bg-[#8b4c2f] hover:text-[#f6efe6] transition-colors duration-300"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>

        </div>

      </div>
    </section>
  );
}
