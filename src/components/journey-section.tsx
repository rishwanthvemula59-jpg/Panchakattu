"use client";

import { motion } from "framer-motion";

const milestones = [
  {
    year: "1988",
    title: "The Rayalaseema Hearth",
    desc: "Our story begins in a modest home kitchen in Rayalaseema. Under the warmth of the tile roof, our grandmother prepared stone-ground dosas on a heavy cast-iron tawa, seasoned by years of love and pure ghee.",
  },
  {
    year: "2014",
    title: "Perfecting the Karam Podi",
    desc: "To preserve the authentic heat of Telugu cuisine, we spent years sourcing single-origin spices from local farmers. The formulation of our secret karam paste and signature podi became our sacred heritage.",
  },
  {
    year: "2021",
    title: "The Hyderabad Calling",
    desc: "With a desire to share our legacy, we established our flagship kitchen in Begumpet, Hyderabad. We committed to pristine hygiene, pure ingredients, and preparing small-batch batter daily.",
  },
  {
    year: "Present",
    title: "Soulful Hospitality",
    desc: "Today, Panchakattu Dosa stands as a symbol of authentic taste and warm hospitality. Every plate we serve remains a tribute to our roots, prepared with the same care and served with the same soul.",
  },
];

export default function JourneySection() {
  return (
    <section id="journey" className="relative py-32 px-6 bg-[#f1e7da] overflow-hidden border-t border-[rgba(42,33,25,0.06)]">
      {/* Decorative leaf details */}
      <div 
        className="absolute right-12 top-24 w-64 h-64 rounded-full opacity-[0.02] pointer-events-none"
        style={{ background: "radial-gradient(circle, var(--accent-leaf) 0%, transparent 70%)" }}
      />

      <div className="max-w-4xl mx-auto relative z-10">
        
        {/* Section Heading */}
        <div className="text-center flex flex-col items-center mb-20">
          <div className="flex items-center gap-3 mb-4">
            <span className="h-px w-6 bg-[#8b4c2f]" />
            <span className="text-[#8b4c2f] tracking-[0.25em] uppercase text-[10px] md:text-xs font-bold">
              Our Journey
            </span>
            <span className="h-px w-6 bg-[#8b4c2f]" />
          </div>
          <h2 className="font-display text-4xl md:text-5xl text-[#2a2119] font-bold">
            Rooted in <em className="text-[#c4974c] italic font-normal font-display">Tradition</em>
          </h2>
          <div className="h-px w-16 bg-[rgba(42,33,25,0.15)] mt-6" />
        </div>

        {/* Timeline Grid */}
        <div className="relative border-l border-[rgba(42,33,25,0.15)] ml-4 md:ml-32 pl-8 md:pl-16 space-y-16">
          {milestones.map((m, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: idx * 0.15 }}
              className="relative"
            >
              {/* Year Marker on the left (for desktop) */}
              <span className="hidden md:block absolute -left-[14.5rem] top-1.5 w-40 text-right font-display text-3xl font-bold text-[#c4974c]">
                {m.year}
              </span>

              {/* Mobile Year Badge */}
              <span className="block md:hidden font-display text-2xl font-bold text-[#c4974c] mb-2">
                {m.year}
              </span>

              {/* Bullet Point Indicator */}
              <span className="absolute -left-[2.35rem] md:-left-[4.35rem] top-2.5 w-3 h-3 rounded-full bg-[#8b4c2f] border-2 border-[#f1e7da] shadow-sm" />

              {/* Content Box */}
              <div className="flex flex-col space-y-2">
                <h3 className="font-display text-xl md:text-2xl font-bold text-[#2a2119]">
                  {m.title}
                </h3>
                <p className="text-[#6f6257] text-sm md:text-base leading-relaxed max-w-[60ch]">
                  {m.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
