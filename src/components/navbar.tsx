"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const leftLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
];
const rightLinks = [
  { label: "Menu", href: "#menu" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Transparent: warm light cream/white text; Scrolled: dark brown text
  const linkCls = `text-xs font-bold tracking-[0.2em] uppercase transition-colors duration-300 ${
    scrolled
      ? "text-[#2a2119] hover:text-[#8b4c2f]"
      : "text-[#f6efe6] hover:text-[#c4974c] drop-shadow-[0_1px_2px_rgba(0,0,0,0.5)]"
  }`;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-[#fbf7f2] border-b border-[rgba(42,33,25,0.12)] py-3.5 shadow-[0_12px_40px_rgba(42,33,25,0.08)]"
          : "bg-transparent py-6"
      }`}
    >
      <nav className="mx-auto flex max-w-5xl items-center justify-between px-6">
        {/* Left Links */}
        <div className="hidden md:flex flex-1 items-center gap-10 justify-end pr-10">
          {leftLinks.map((l) => (
            <a key={l.label} href={l.href} className={linkCls}>
              {l.label}
            </a>
          ))}
        </div>

        {/* Center Logo */}
        <a href="#home" className="flex items-center gap-3 transition-transform duration-300 hover:scale-105">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="https://b.zmtcdn.com/data/brand_creatives/logos/6a007a8b31196548de5c8e7d21216a731729923881.png"
            alt="Panchakattu Dosa Logo"
            className="w-11 h-11 object-contain rounded-full bg-black/10 p-0.5 border border-[#c4974c]/40 shadow-sm"
          />
          <div className="flex flex-col justify-center leading-none">
            <span
              className={`font-display text-xl font-bold tracking-wide transition-colors duration-500 ${
                scrolled ? "text-[#2a2119]" : "text-[#f6efe6] drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]"
              }`}
            >
              Panchakattu Dosa
            </span>
            <span
              className={`text-[0.55rem] tracking-[0.25em] uppercase mt-1 font-bold transition-colors duration-500 ${
                scrolled ? "text-[#8b4c2f]" : "text-[#c4974c] drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)]"
              }`}
            >
              Rayalaseema Taste
            </span>
          </div>
        </a>

        {/* Right Links */}
        <div className="hidden md:flex flex-1 items-center justify-start gap-10 pl-10">
          {rightLinks.map((l) => (
            <a key={l.label} href={l.href} className={linkCls}>
              {l.label}
            </a>
          ))}
        </div>

        {/* Hamburger Icon */}
        <button
          aria-label="Open menu"
          onClick={() => setOpen(!open)}
          className="md:hidden flex flex-col gap-1.5 p-2 focus:outline-none"
        >
          <span
            className={`block h-0.5 w-6 transition-all duration-300 ${
              scrolled ? "bg-[#2a2119]" : "bg-[#f6efe6]"
            } ${open ? "rotate-45 translate-y-2" : ""}`}
          />
          <span
            className={`block h-0.5 w-6 transition-all duration-300 ${
              scrolled ? "bg-[#2a2119]" : "bg-[#f6efe6]"
            } ${open ? "opacity-0" : ""}`}
          />
          <span
            className={`block h-0.5 w-6 transition-all duration-300 ${
              scrolled ? "bg-[#2a2119]" : "bg-[#f6efe6]"
            } ${open ? "-rotate-45 -translate-y-2" : ""}`}
          />
        </button>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden overflow-hidden bg-[#fbf7f2] border-b border-[rgba(42,33,25,0.12)]"
          >
            <div className="flex flex-col px-6 py-6 gap-5">
              {[...leftLinks, ...rightLinks].map((l) => (
                <a
                  key={l.label}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="text-xs font-bold uppercase tracking-widest text-[#2a2119] hover:text-[#8b4c2f] transition-colors duration-300"
                >
                  {l.label}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
