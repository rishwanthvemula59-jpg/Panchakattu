"use client";

import { motion } from "framer-motion";
import VideoHero from "./video-hero";

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.18, delayChildren: 0.2 } },
};

const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } },
};

export default function Hero() {
  return (
    <div id="home" className="w-full bg-[#0A0A0A]">
      <VideoHero
        videoSrc="/videos/Rameswaram.mp4"
        posterSrc="https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&w=1920&q=80"
      >
        <div className="relative w-full min-h-screen flex items-center justify-center px-5">
          {/* Subtle Warm Amber/Gold Radial Glow */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 z-10"
            style={{
              background:
                "radial-gradient(ellipse 70% 55% at 50% 42%, rgba(196, 151, 76, 0.08), transparent 70%)",
            }}
          />



          {/* Clean text overlay directly on video without any bounding box */}
          <motion.div
            variants={stagger}
            initial="hidden"
            animate="show"
            className="relative z-20 max-w-3xl text-center text-[#f6efe6] flex flex-col items-center justify-center mt-12"
          >
            <motion.p
              variants={item}
              className="text-[#c4974c] tracking-[0.4em] uppercase text-[10px] md:text-xs font-bold mb-4 drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]"
            >
              Welcome to
            </motion.p>
            
            <motion.h1
              variants={item}
              className="font-display text-5xl leading-[0.95] md:text-7xl lg:text-8xl drop-shadow-[0_4px_16px_rgba(0,0,0,0.85)] font-bold text-[#f6efe6]"
            >
              Panchakattu
              <br />
              <em className="text-[#c4974c] font-normal font-display italic">Dosa</em>
            </motion.h1>

            <motion.h2
              variants={item}
              className="font-display italic text-xl md:text-2xl lg:text-3xl text-[#c4974c] tracking-wide mt-6 drop-shadow-[0_2px_4px_rgba(0,0,0,0.7)]"
            >
              “A Taste of South Indian Soul”
            </motion.h2>

            <motion.p 
              variants={item} 
              className="mt-6 text-sm md:text-base text-[#f6efe6]/90 max-w-xl mx-auto leading-relaxed drop-shadow-[0_2px_4px_rgba(0,0,0,0.7)]"
            >
              Experience traditional South Indian comfort food crafted with ghee-rich heritage recipes, pure ingredients, and the authentic warmth of Rayalaseema.
            </motion.p>

            {/* Actions */}
            <motion.div variants={item} className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <a
                href="#menu"
                className="btn bg-[#8b4c2f] text-[#f6efe6] hover:bg-[#c4974c] transition-colors duration-300 shadow-lg shadow-[#8b4c2f]/20 font-bold text-xs uppercase tracking-widest px-8 py-3 rounded-full"
              >
                Explore Menu
              </a>
              <a
                href="#about"
                className="btn border border-[#f6efe6]/25 text-[#f6efe6] hover:border-[#c4974c] transition-all duration-300 font-bold text-xs uppercase tracking-widest px-8 py-3 rounded-full"
              >
                Our Story
              </a>
            </motion.div>

            {/* Scroll Cue */}
            <motion.div variants={item} className="mt-12 flex flex-col items-center gap-2">
              <span className="text-[0.6rem] tracking-[0.3em] uppercase text-[#f6efe6]/40">
                Scroll to explore
              </span>
              <motion.span
                animate={{ y: [0, 8, 0] }}
                transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
                className="block h-8 w-px bg-[#c4974c]"
              />
            </motion.div>
          </motion.div>
        </div>
      </VideoHero>
    </div>
  );
}
