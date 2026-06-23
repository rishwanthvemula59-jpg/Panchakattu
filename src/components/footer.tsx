"use client";

export default function Footer() {
  return (
    <footer className="relative bg-[#f1e7da] text-[#2a2119] border-t border-[rgba(42,33,25,0.12)] py-20 px-6 overflow-hidden">
      {/* Decorative radial overlay */}
      <div 
        className="absolute right-0 bottom-0 w-80 h-80 rounded-full opacity-[0.03] pointer-events-none"
        style={{ background: "radial-gradient(circle, var(--accent-gold) 0%, transparent 70%)" }}
      />

      <div className="max-w-5xl mx-auto relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 text-left">
          
          {/* Column 1: Logo & Brand Intro */}
          <div className="flex flex-col space-y-4">
            <a href="#home" className="flex items-center gap-3">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="https://b.zmtcdn.com/data/brand_creatives/logos/6a007a8b31196548de5c8e7d21216a731729923881.png"
                alt="Panchakattu Dosa Logo"
                className="w-10 h-10 object-contain rounded-full bg-black/10 p-0.5 border border-[#c4974c]/40"
              />
              <span className="font-display text-xl font-bold text-[#2a2119] tracking-wide">
                Panchakattu Dosa
              </span>
            </a>
            <p className="text-[#6f6257] text-xs md:text-sm leading-relaxed max-w-[28ch]">
              A heritage-led restaurant chain serving authentic, ghee-rich comfort foods prepared with care and served with soul.
            </p>
            <div className="flex gap-4 pt-2">
              {/* Social icons/placeholders */}
              <a href="#" className="text-[#8b4c2f] hover:text-[#c4974c] transition-colors" aria-label="Instagram">
                Instagram
              </a>
              <span className="text-[rgba(42,33,25,0.15)]">|</span>
              <a href="#" className="text-[#8b4c2f] hover:text-[#c4974c] transition-colors" aria-label="Facebook">
                Facebook
              </a>
            </div>
          </div>

          {/* Column 2: Primary Navigation */}
          <div className="flex flex-col space-y-4">
            <h4 className="text-xs uppercase font-bold text-[#8b4c2f] tracking-wider font-body">Navigation</h4>
            <ul className="space-y-2 text-xs md:text-sm">
              <li>
                <a href="#home" className="text-[#6f6257] hover:text-[#8b4c2f] transition-colors">Home</a>
              </li>
              <li>
                <a href="#about" className="text-[#6f6257] hover:text-[#8b4c2f] transition-colors">Our Story</a>
              </li>
              <li>
                <a href="#menu" className="text-[#6f6257] hover:text-[#8b4c2f] transition-colors">Signature Menu</a>
              </li>
              <li>
                <a href="#contact" className="text-[#6f6257] hover:text-[#8b4c2f] transition-colors">Locations</a>
              </li>
            </ul>
          </div>

          {/* Column 3: Trust & Discovery */}
          <div className="flex flex-col space-y-4">
            <h4 className="text-xs uppercase font-bold text-[#8b4c2f] tracking-wider font-body">Discover</h4>
            <ul className="space-y-2 text-xs md:text-sm">
              <li>
                <a href="#testimonials" className="text-[#6f6257] hover:text-[#8b4c2f] transition-colors">Testimonials</a>
              </li>
              <li>
                <a href="#gallery" className="text-[#6f6257] hover:text-[#8b4c2f] transition-colors">Gallery</a>
              </li>
              <li>
                <a href="#" className="text-[#6f6257] hover:text-[#8b4c2f] transition-colors">Careers</a>
              </li>
              <li>
                <a href="#" className="text-[#6f6257] hover:text-[#8b4c2f] transition-colors">Awards</a>
              </li>
              <li>
                <a href="#" className="text-[#6f6257] hover:text-[#8b4c2f] transition-colors">FAQ</a>
              </li>
            </ul>
          </div>

          {/* Column 4: Legal & Policies */}
          <div className="flex flex-col space-y-4">
            <h4 className="text-xs uppercase font-bold text-[#8b4c2f] tracking-wider font-body">Legal</h4>
            <ul className="space-y-2 text-xs md:text-sm">
              <li>
                <a href="#" className="text-[#6f6257] hover:text-[#8b4c2f] transition-colors">Terms &amp; Conditions</a>
              </li>
              <li>
                <a href="#" className="text-[#6f6257] hover:text-[#8b4c2f] transition-colors">Privacy Policy</a>
              </li>
              <li>
                <a href="#" className="text-[#6f6257] hover:text-[#8b4c2f] transition-colors">Cookie Policy</a>
              </li>
              <li>
                <span className="block text-[10px] uppercase text-[#6f6257]/50 font-bold tracking-wider pt-2">Outlets</span>
                <span className="text-[#6f6257] font-semibold text-xs mt-1 block">Begumpet • Banjara Hills • Madhapur</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Footer Bottom */}
        <div className="mt-16 pt-8 border-t border-[rgba(42,33,25,0.08)] flex flex-col md:flex-row items-center justify-between text-xs text-[#6f6257] gap-4">
          <p>© 2026 Panchakattu Dosa. All rights reserved.</p>
          <p className="italic text-[10px] tracking-wide text-[#6f6257]/80">
            A taste of South Indian soul, prepared with care and served with soul.
          </p>
        </div>

      </div>
    </footer>
  );
}
