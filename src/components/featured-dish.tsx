"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

const sliderItems = [
  {
    id: "button-idli",
    title: "Ghee Button Idli",
    subtitleLeft: "Bite-Sized, Fluffy, Irresistible",
    subtitleRight: "Small in Size, Big on Flavor",
    description: "Soft mini idlis tossed in aromatic ghee and podi, giving you a burst of warmth and spice in every bite. Perfect for a quick, comforting start to your morning.",
    image: "https://images.unsplash.com/photo-1630383249896-424e482df921?auto=format&fit=crop&w=800&q=80",
    ghee: "Pure A2 Cow Ghee",
    spice: "Mildly Spiced Podi",
  },
  {
    id: "podi-dosa",
    title: "Neyyi Karam Podi Dosa",
    subtitleLeft: "Golden, Crispy, Flawless",
    subtitleRight: "A2 Ghee Infused Perfection",
    description: "Our undisputed masterwork—a canvas of gold, fire, and aroma. Roasted slowly using pure A2 cow ghee and layered with house karam and roasted lentil podi.",
    image: "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&w=1200&q=80",
    ghee: "Pure A2 Cow Ghee",
    spice: "Medium Spicy Karam",
  },
  {
    id: "filter-coffee",
    title: "Traditional Filter Coffee",
    subtitleLeft: "Slowly Brewed, Richly Frothed",
    subtitleRight: "Aromatic Chicory Blend",
    description: "Freshly brewed chicory coffee decoction frothed with boiling hot milk, poured from height in a traditional brass dabarah for the ultimate aroma.",
    image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=800&q=80",
    ghee: "No Ghee",
    spice: "Pure Sweet Aroma",
  },
  {
    id: "ghee-pongal",
    title: "Neyyi Karam Pongal",
    subtitleLeft: "Slow-Cooked, Velvet Texture",
    subtitleRight: "Aromatic Cumin & Pepper",
    description: "Creamy rice and yellow lentil mash cooked with freshly crushed black pepper, cumin, and ginger, finished with a generous ladle of hot A2 ghee and roasted cashews.",
    image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=800&q=80",
    ghee: "Heavy A2 Ghee",
    spice: "Mild Black Pepper",
  }
];

// Stylized traditional Indian lotus outline backdrop
const LotusBackground = () => (
  <div className="absolute inset-0 flex items-center justify-center pointer-events-none transform scale-[1.3] z-0 opacity-10">
    <svg width="420" height="420" viewBox="0 0 200 200" fill="none" className="text-[#8b4c2f] fill-current">
      {/* Central petal */}
      <path d="M100 20 C105 50 115 70 130 80 C110 85 105 100 100 160 C95 100 90 85 70 80 C85 70 95 50 100 20 Z" />
      {/* Right side petals */}
      <path d="M100 55 C120 70 145 75 165 70 C145 85 130 95 100 160 C115 105 125 90 100 55 Z" />
      <path d="M100 90 C130 95 160 110 180 125 C150 125 130 115 100 160 C115 125 125 110 100 90 Z" />
      {/* Left side petals */}
      <path d="M100 55 C80 70 55 75 35 70 C55 85 70 95 100 160 C85 105 75 90 100 55 Z" />
      <path d="M100 90 C70 95 40 110 20 125 C50 125 70 115 100 160 C85 125 75 110 100 90 Z" />
    </svg>
  </div>
);

export default function FeaturedDish() {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [direction, setDirection] = useState(0); // -1 for left, 1 for right
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // Auto-scroll loop: advances slide every 4.5 seconds
  const startTimer = () => {
    stopTimer();
    timerRef.current = setInterval(() => {
      setDirection(1);
      setCurrentIdx((prev) => (prev + 1) % sliderItems.length);
    }, 4500);
  };

  const stopTimer = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
    }
  };

  useEffect(() => {
    startTimer();
    return () => stopTimer();
  }, []);

  const handlePrev = () => {
    stopTimer();
    setDirection(-1);
    setCurrentIdx((prev) => (prev - 1 + sliderItems.length) % sliderItems.length);
    startTimer();
  };

  const handleNext = () => {
    stopTimer();
    setDirection(1);
    setCurrentIdx((prev) => (prev + 1) % sliderItems.length);
    startTimer();
  };

  const activeItem = sliderItems[currentIdx];

  // Slide transition configurations
  const slideVariants = {
    enter: (dir: number) => ({
      opacity: 0,
      scale: 0.95,
      x: dir > 0 ? 30 : -30,
    }),
    center: {
      opacity: 1,
      scale: 1,
      x: 0,
      transition: { duration: 0.65, ease: [0.16, 1, 0.3, 1] }
    },
    exit: (dir: number) => ({
      opacity: 0,
      scale: 0.95,
      x: dir > 0 ? -30 : 30,
      transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] }
    })
  };

  return (
    <section id="featured" className="relative py-32 px-6 bg-[#faf4ec] overflow-hidden border-t border-[rgba(42,33,25,0.06)]">
      {/* Decorative Warm Light Radial Glow */}
      <div 
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          background: "radial-gradient(circle at 50% 50%, rgba(196, 151, 76, 0.05), transparent 75%)",
        }}
      />

      <div className="max-w-6xl mx-auto relative z-10">
        
        {/* Section Heading */}
        <div className="text-center flex flex-col items-center mb-16">
          <div className="flex items-center gap-3 mb-4">
            <span className="h-px w-6 bg-[#8b4c2f]" />
            <span className="text-[#8b4c2f] tracking-[0.25em] uppercase text-[10px] md:text-xs font-bold">
              A Taste of
            </span>
            <span className="h-px w-6 bg-[#8b4c2f]" />
          </div>
          <h2 className="font-display text-4xl md:text-5xl text-[#2a2119] font-bold">
            A Taste of <em className="text-[#c4974c] italic font-normal font-display">Tradition</em>
          </h2>
          <p className="mt-4 text-sm md:text-base text-[#6f6257]/80 max-w-xl mx-auto leading-relaxed">
            From steaming idlis and crispy dosas to filter coffee that warms your soul, our menu celebrates the best of South Indian cuisine. Every dish is crafted with fresh ingredients, traditional methods, and a dash of innovation.
          </p>
          <div className="h-px w-16 bg-[rgba(42,33,25,0.12)] mt-6" />
        </div>

        {/* Centerpiece Image & Navigation Grid */}
        <div className="relative flex flex-col lg:flex-row items-center justify-between gap-8 py-8">
          
          {/* Floating Left Subtitle Text (Large screens) */}
          <div className="hidden lg:block w-1/4 text-right pr-6">
            <AnimatePresence mode="wait">
              <motion.p
                key={activeItem.id + "-subleft"}
                initial={{ opacity: 0, x: -15 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 15 }}
                transition={{ duration: 0.5 }}
                className="font-serif italic text-2xl lg:text-3xl xl:text-4xl text-[#8b4c2f] leading-snug tracking-wide"
              >
                {activeItem.subtitleLeft}
              </motion.p>
            </AnimatePresence>
          </div>

          {/* Core Image Carousel Frame */}
          <div className="relative flex items-center justify-center w-full lg:w-2/5 aspect-square max-w-[340px] md:max-w-[400px]">
            {/* Lotus Silhouette Layer */}
            <LotusBackground />

            {/* Previous Arrow Button */}
            <button
              onClick={handlePrev}
              aria-label="Previous slide"
              className="absolute left-[-20px] md:left-[-35px] z-30 h-10 w-10 md:h-12 md:w-12 rounded-full border border-[rgba(42,33,25,0.12)] bg-[#fcf8f2] flex items-center justify-center text-[#8b4c2f] hover:bg-[#8b4c2f] hover:text-[#f6efe6] transition-all duration-300 shadow-md"
            >
              <span className="text-lg font-bold">←</span>
            </button>

            {/* Circular Image Container with Gold Trim */}
            <div className="relative w-full h-full rounded-full overflow-hidden p-3 bg-[#faf4ec] border border-[rgba(196,151,76,0.18)] shadow-lg z-10">
              <div className="relative w-full h-full rounded-full overflow-hidden border-2 border-[#c4974c]/30">
                <AnimatePresence custom={direction} mode="wait">
                  <motion.img
                    key={activeItem.id}
                    custom={direction}
                    variants={slideVariants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    src={activeItem.image}
                    alt={activeItem.title}
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                </AnimatePresence>
              </div>
            </div>

            {/* Next Arrow Button */}
            <button
              onClick={handleNext}
              aria-label="Next slide"
              className="absolute right-[-20px] md:right-[-35px] z-30 h-10 w-10 md:h-12 md:w-12 rounded-full border border-[rgba(42,33,25,0.12)] bg-[#fcf8f2] flex items-center justify-center text-[#8b4c2f] hover:bg-[#8b4c2f] hover:text-[#f6efe6] transition-all duration-300 shadow-md"
            >
              <span className="text-lg font-bold">→</span>
            </button>
          </div>

          {/* Floating Right Subtitle Text (Large screens) */}
          <div className="hidden lg:block w-1/4 text-left pl-6">
            <AnimatePresence mode="wait">
              <motion.p
                key={activeItem.id + "-subright"}
                initial={{ opacity: 0, x: 15 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -15 }}
                transition={{ duration: 0.5 }}
                className="font-serif italic text-2xl lg:text-3xl xl:text-4xl text-[#c4974c] leading-snug tracking-wide"
              >
                {activeItem.subtitleRight}
              </motion.p>
            </AnimatePresence>
          </div>

        </div>

        {/* Dynamic Mobile Captions (Visible only when left/right floating text is hidden) */}
        <div className="block lg:hidden text-center mt-6 px-4">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeItem.id + "-mobilesub"}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.4 }}
              className="flex flex-col space-y-1"
            >
              <p className="font-serif italic text-lg text-[#8b4c2f]">{activeItem.subtitleLeft}</p>
              <p className="font-serif italic text-lg text-[#c4974c]">{activeItem.subtitleRight}</p>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Slide Copy & Metadata Underneath */}
        <div className="text-center mt-12 max-w-2xl mx-auto flex flex-col items-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeItem.id + "-details"}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              className="flex flex-col items-center"
            >
              <h3 className="font-display text-3xl md:text-4xl font-bold text-[#2a2119]">
                {activeItem.title}
              </h3>
              
              <p className="mt-4 text-[#6f6257] text-base leading-relaxed max-w-[58ch]">
                {activeItem.description}
              </p>

              {/* Extra Spot Indicators */}
              <div className="flex items-center gap-8 mt-8 border-t border-[rgba(42,33,25,0.08)] pt-6 w-full justify-center">
                <div className="flex flex-col text-center">
                  <span className="text-[10px] tracking-wider text-[#6f6257] uppercase font-bold">Ghee Richness</span>
                  <span className="font-display text-base text-[#c4974c] font-bold mt-0.5">{activeItem.ghee}</span>
                </div>
                <div className="h-8 w-px bg-[rgba(42,33,25,0.12)]" />
                <div className="flex flex-col text-center">
                  <span className="text-[10px] tracking-wider text-[#6f6257] uppercase font-bold">Spice Profile</span>
                  <span className="font-display text-base text-[#8b4c2f] font-bold mt-0.5">{activeItem.spice}</span>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="mt-12">
            <a 
              href="#menu" 
              className="btn bg-[#8b4c2f] text-[#f6efe6] hover:bg-[#c4974c] transition-colors duration-300 shadow-md font-bold text-xs uppercase tracking-widest px-8 py-3 rounded-full inline-block"
            >
              View Full Menu
            </a>
          </div>
        </div>

      </div>
    </section>
  );
}
