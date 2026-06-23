"use client";

import { motion } from "framer-motion";

export default function StorySection() {
  // Slow floating animation configs using Framer Motion
  const floatAnimation1 = {
    y: [0, -8, 0],
    rotate: [-1, 1, -1],
    transition: {
      duration: 5,
      repeat: Infinity,
      ease: "easeInOut",
    },
  };

  const floatAnimation2 = {
    y: [0, 8, 0],
    rotate: [1.5, -0.5, 1.5],
    transition: {
      duration: 6,
      repeat: Infinity,
      ease: "easeInOut",
    },
  };

  return (
    <section
      id="about"
      className="relative py-24 md:py-32 px-6 bg-[#FFF8EE] overflow-hidden border-b border-[#E8D9C2]"
    >
      {/* Subtle Premium Background Accents */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none opacity-40">
        <div 
          className="absolute top-0 left-0 w-96 h-96 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" 
          style={{ backgroundImage: "radial-gradient(circle, #FAF4EA 0%, transparent 70%)" }}
        />
        <div 
          className="absolute bottom-0 right-0 w-96 h-96 rounded-full blur-3xl translate-x-1/2 translate-y-1/2" 
          style={{ backgroundImage: "radial-gradient(circle, #FAF4EA 0%, transparent 70%)" }}
        />
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Premium Story Narrative */}
          <div className="lg:col-span-5 flex flex-col space-y-7">
            
            {/* Section Label with Thin Gold Line & Diamond Ornament */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="flex flex-col space-y-2.5 items-start"
            >
              <span className="text-[#C9943A] tracking-[0.35em] uppercase text-[10px] md:text-xs font-bold font-body">
                Our Roots &amp; Soul
              </span>
              <div className="flex items-center gap-2">
                <div className="h-[1.5px] w-12 bg-[#C9943A] opacity-80" />
                <span className="text-[#C9943A] text-[8px] leading-none">✦</span>
              </div>
            </motion.div>

            {/* Upgraded Editorial Heading */}
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="font-display text-3xl md:text-4xl lg:text-5xl text-[#2B1D16] font-bold leading-[1.2] tracking-tight"
            >
              A Legacy of <br />
              <span className="text-[#C9943A] italic font-normal font-display block mt-1">
                Ghee, Love &amp; Rayalaseema Soul
              </span>
            </motion.h2>

            {/* Premium Paragraphs with Editorial Lead */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="space-y-4 text-sm md:text-base leading-relaxed"
            >
              <p className="text-[#2B1D16] text-base md:text-lg font-display font-medium italic leading-relaxed">
                Panchakattu Dosa was born from a simple promise — to bring the warmth of Telugu home-cooking and the soul of Rayalaseema flavours to every plate.
              </p>
              <p className="text-[#78685D] font-body font-light">
                Our dosas are slow-roasted on cast-iron griddles, finished with fragrant ghee, and served with chutneys that carry the comfort of tradition.
              </p>
              <p className="text-[#78685D] font-body font-light">
                To us, food is not just prepared. It is remembered, shared, and served with love.
              </p>
            </motion.div>

            {/* Premium Quote Card with Inset Gold Frame */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.45 }}
              className="relative bg-[#FAF4EA] border border-[#E8D9C2] border-l-4 border-l-[#C9943A] rounded-r-2xl p-1 shadow-sm"
            >
              <div className="border border-dashed border-[#C9943A]/25 rounded-r-[14px] p-5 md:p-6 relative">
                {/* Decorative background quote mark */}
                <div className="absolute right-4 top-2 text-[#C9943A]/10 pointer-events-none select-none font-display text-7xl leading-none">
                  “
                </div>
                <p className="font-display italic text-[#2B1D16] text-sm md:text-base leading-relaxed relative z-10 pr-4">
                  “Every dosa carries the aroma of ghee, the warmth of home, and the soul of Rayalaseema.”
                </p>
              </div>
            </motion.div>

            {/* Premium Rounded Value Chips (Artisanal Gold Borders) */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="flex flex-wrap gap-2.5 pt-2"
            >
              {["Pure Ghee", "Fresh Batter", "Traditional Chutneys"].map((chip) => (
                <div
                  key={chip}
                  className="flex items-center gap-2 bg-[#FFF8EE] border border-[#C9943A]/30 rounded-full px-3.5 py-1.5 shadow-sm hover:translate-y-[-2px] hover:border-[#C9943A] hover:bg-[#C9943A]/5 transition-all duration-300 group cursor-default"
                >
                  <span className="text-[#C9943A] text-[8px] font-bold group-hover:scale-125 transition-transform duration-300">✦</span>
                  <span className="text-[#2B1D16] font-body text-xs font-semibold tracking-wide uppercase">
                    {chip}
                  </span>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right Column: Luxury Editorial Collage */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 relative flex justify-center lg:justify-end pr-4 sm:pr-8 pb-12 pt-6"
          >
            <div className="relative w-full max-w-[440px] aspect-[4/5]">
              
              {/* Rotating Gold Stamp/Seal Ornament */}
              <div className="absolute -top-3 -right-3 h-16 w-16 rounded-full border border-[#C9943A]/40 bg-[#FFF8EE] flex items-center justify-center p-1 shadow-md z-30">
                <div className="h-full w-full rounded-full border border-dashed border-[#C9943A]/60 flex items-center justify-center text-[7px] font-bold text-[#C9943A] tracking-wider uppercase text-center p-1 select-none animate-[spin_30s_linear_infinite]">
                  Panchakattu Ghee • Authenticity
                </div>
              </div>

              {/* Large Main Dosa Image with Cream Frame & Inset Gold Border */}
              <div className="relative w-[78%] aspect-[3/4] rounded-2xl md:rounded-[2rem] bg-[#FFF8EE] border border-[#E8D9C2] p-3 shadow-[0_20px_50px_rgba(43,29,22,0.12)]">
                <div className="relative w-full h-full rounded-xl md:rounded-[1.5rem] border border-[#C9943A]/30 p-1.5 bg-[#FFF8EE]">
                  <div className="w-full h-full rounded-lg md:rounded-[1.25rem] overflow-hidden">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src="https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&w=800&q=80"
                      alt="Crispy Ghee Dosa"
                      className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                    />
                  </div>
                </div>
              </div>

              {/* Overlapping Smaller Idli Image with Cream Frame & Inset Gold Border */}
              <div className="absolute bottom-[4%] right-0 w-[50%] aspect-square rounded-2xl bg-[#FFF8EE] border border-[#E8D9C2] p-2.5 shadow-[0_15px_30px_rgba(43,29,22,0.16)] z-20">
                <div className="relative w-full h-full rounded-xl border border-[#C9943A]/30 p-1 bg-[#FFF8EE]">
                  <div className="w-full h-full rounded-lg overflow-hidden">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src="https://images.unsplash.com/photo-1630383249896-424e482df921?auto=format&fit=crop&w=800&q=80"
                      alt="Neyyi Kaaram Idli"
                      className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                    />
                  </div>
                </div>
              </div>

              {/* Floating Badge 1: Pure Ghee Recipes */}
              <motion.div
                animate={floatAnimation1}
                className="absolute top-[12%] -left-[4%] z-30 bg-[#FFF8EE] border border-[#C9943A] text-[#2B1D16] px-3.5 md:px-4 py-2 rounded-full shadow-[0_8px_20px_rgba(43,29,22,0.08)] flex items-center gap-1.5 cursor-default select-none"
              >
                <div className="border border-dashed border-[#C9943A]/45 rounded-full px-2 py-0.5 flex items-center gap-1.5">
                  <span className="text-[#C9943A] text-[8px]">✦</span>
                  <span className="font-body text-[10px] md:text-xs font-semibold tracking-wide uppercase">
                    Pure Ghee Recipes
                  </span>
                </div>
              </motion.div>

              {/* Floating Badge 2: Rayalaseema Soul */}
              <motion.div
                animate={floatAnimation2}
                className="absolute bottom-[24%] -left-[8%] z-30 bg-[#FFF8EE] border border-[#C9943A] text-[#2B1D16] px-3.5 md:px-4 py-2 rounded-full shadow-[0_8px_20px_rgba(43,29,22,0.08)] flex items-center gap-1.5 cursor-default select-none"
              >
                <div className="border border-dashed border-[#C9943A]/45 rounded-full px-2 py-0.5 flex items-center gap-1.5">
                  <span className="text-[#C9943A] text-[8px]">✦</span>
                  <span className="font-body text-[10px] md:text-xs font-semibold tracking-wide uppercase">
                    Rayalaseema Soul
                  </span>
                </div>
              </motion.div>

            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
