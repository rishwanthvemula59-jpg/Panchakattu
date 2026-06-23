"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface Branch {
  id: string;
  name: string;
  rating: string;
  address: string;
  phone: string;
  hours: string;
  mapUrl: string;
  images: string[];
}

const branches: Branch[] = [
  {
    id: "begumpet",
    name: "Begumpet Flagship Outlet",
    rating: "4.3",
    address: "1-10-8/6, Tolwala Estates, Old Patigadda, Prakash Nagar, Begumpet, Hyderabad, Telangana 500016",
    phone: "+91 93470 53295",
    hours: "5:00 PM – 11:30 PM",
    mapUrl: "https://maps.app.goo.gl/yJ6FhGj8aR312W3M9",
    images: [
      "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1630383249896-424e482df921?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=800&q=80",
    ],
  },
  {
    id: "banjara-hills",
    name: "Banjara Hills Outlet",
    rating: "4.4",
    address: "Road No. 12, Opposite Fortune Park, Banjara Hills, Hyderabad, Telangana 500034",
    phone: "+91 93470 53295",
    hours: "5:00 PM – 11:30 PM",
    mapUrl: "https://maps.google.com",
    images: [
      "https://images.unsplash.com/photo-1630383249896-424e482df921?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=800&q=80",
    ],
  },
  {
    id: "madhapur",
    name: "Madhapur Outlet",
    rating: "4.3",
    address: "Hitech City Rd, near Madhapur Metro Station, Madhapur, Hyderabad, Telangana 500081",
    phone: "+91 93470 53295",
    hours: "5:00 PM – 11:30 PM",
    mapUrl: "https://maps.google.com",
    images: [
      "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1630383249896-424e482df921?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=800&q=80",
    ],
  },
  {
    id: "kondapur",
    name: "Kondapur Outlet",
    rating: "4.3",
    address: "Botanical Garden Road, Masjid Banda, Kondapur, Hyderabad, Telangana 500084",
    phone: "+91 93470 53295",
    hours: "5:00 PM – 11:30 PM",
    mapUrl: "https://maps.google.com",
    images: [
      "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1630383249896-424e482df921?auto=format&fit=crop&w=800&q=80",
    ],
  },
  {
    id: "pragathi-nagar",
    name: "Pragathi Nagar Outlet",
    rating: "4.2",
    address: "Pragathi Nagar Rd, Kukatpally, Near Pragathi Nagar Lake, Hyderabad, Telangana 500090",
    phone: "+91 93470 53295",
    hours: "5:00 PM – 11:30 PM",
    mapUrl: "https://maps.google.com",
    images: [
      "https://images.unsplash.com/photo-1630383249896-424e482df921?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=800&q=80",
    ],
  },
  {
    id: "nallagandla",
    name: "Nallagandla Outlet",
    rating: "4.2",
    address: "Nallagandla Bypass Road, opposite Citizens Hospital, Serilingampally, Hyderabad, Telangana 500019",
    phone: "+91 93470 53295",
    hours: "5:00 PM – 11:30 PM",
    mapUrl: "https://maps.google.com",
    images: [
      "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1630383249896-424e482df921?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=800&q=80",
    ],
  },
];

export default function BookingSection() {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [isOpen, setIsOpen] = useState(false);
  const activeBranch = branches[selectedIdx];

  // Live IST opening hours check (5:00 PM - 11:30 PM IST)
  useEffect(() => {
    const checkStatus = () => {
      const now = new Date();
      const options = { timeZone: "Asia/Kolkata", hour12: false };
      const formatter = new Intl.DateTimeFormat("en-US", {
        ...options,
        hour: "numeric",
        minute: "numeric",
      });
      const parts = formatter.format(now).split(":");
      const istHour = parseInt(parts[0], 10);
      const istMin = parseInt(parts[1], 10);
      const totalMinutes = istHour * 60 + istMin;

      // 5:00 PM = 17:00 = 1020 mins
      // 11:30 PM = 23:30 = 1410 mins
      setIsOpen(totalMinutes >= 1020 && totalMinutes <= 1410);
    };

    checkStatus();
    const interval = setInterval(checkStatus, 30000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="contact" className="relative py-32 px-6 bg-[#fbf7f2] overflow-hidden border-t border-[rgba(42,33,25,0.06)]">
      <div className="max-w-5xl mx-auto relative z-10">
        
        {/* Section Heading */}
        <div className="text-center flex flex-col items-center mb-20">
          <div className="flex items-center gap-3 mb-4">
            <span className="h-px w-6 bg-[#8b4c2f]" />
            <span className="text-[#8b4c2f] tracking-[0.25em] uppercase text-[10px] md:text-xs font-bold">
              Our Locations
            </span>
            <span className="h-px w-6 bg-[#8b4c2f]" />
          </div>
          <h2 className="font-display text-4xl md:text-5xl text-[#2a2119] font-bold">
            Visit Our <em className="text-[#c4974c] italic font-normal font-display">Kitchens</em>
          </h2>
          <div className="h-px w-16 bg-[rgba(42,33,25,0.15)] mt-6" />
        </div>

        {/* Branch Selector Tabs (wrapping flex box for 6 items) */}
        <div className="flex flex-wrap justify-center gap-2 mb-16 max-w-4xl mx-auto">
          {branches.map((b, idx) => (
            <button
              key={b.id}
              onClick={() => setSelectedIdx(idx)}
              className={`px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-widest transition-all duration-300 ${
                selectedIdx === idx
                  ? "bg-[#8b4c2f] text-[#f6efe6] shadow-sm"
                  : "border border-[rgba(42,33,25,0.12)] text-[#6f6257] hover:border-[#8b4c2f] hover:text-[#8b4c2f]"
              }`}
            >
              {b.id.replace("-", " ")}
            </button>
          ))}
        </div>

        {/* Flagship Highlight Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          
          {/* Left Side: Branch Details & Description (6 cols) */}
          <div className="lg:col-span-6 flex flex-col space-y-8">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-2xl md:text-3xl font-bold text-[#2a2119]">
                {activeBranch.name}
              </h3>
              
              {/* Live Status */}
              <div>
                {isOpen ? (
                  <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#4b5d49]/10 border border-[#4b5d49]/20 text-[#4b5d49] text-[10px] font-bold uppercase tracking-wider">
                    🟢 Serving Hot Now
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#8b4c2f]/10 border border-[#8b4c2f]/20 text-[#8b4c2f] text-[10px] font-bold uppercase tracking-wider">
                    🔴 Kitchen Closed
                  </span>
                )}
              </div>
            </div>

            <div className="h-px w-full bg-[rgba(42,33,25,0.08)]" />

            <div className="space-y-6">
              <div>
                <span className="text-[10px] uppercase font-bold text-[#6f6257] tracking-widest block">
                  Location Address
                </span>
                <p className="text-base font-body text-[#2a2119]/80 leading-relaxed mt-2">
                  {activeBranch.address}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-8">
                <div>
                  <span className="text-[10px] uppercase font-bold text-[#6f6257] tracking-widest block">
                    Opening Hours
                  </span>
                  <span className="text-base font-semibold text-[#2a2119] mt-1.5 block">
                    {activeBranch.hours} (Daily)
                  </span>
                </div>
                <div>
                  <span className="text-[10px] uppercase font-bold text-[#6f6257] tracking-widest block">
                    Contact Number
                  </span>
                  <a href={`tel:${activeBranch.phone}`} className="text-base font-semibold text-[#8b4c2f] mt-1.5 block hover:underline">
                    {activeBranch.phone}
                  </a>
                </div>
              </div>
            </div>

            <div className="pt-4 flex flex-wrap gap-4">
              <a
                href={activeBranch.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn bg-[#8b4c2f] text-[#f6efe6] hover:bg-[#c4974c] transition-colors duration-300 shadow-sm font-bold text-xs uppercase tracking-widest px-8 py-3 rounded-full flex items-center gap-2"
              >
                <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                </svg>
                Get Directions
              </a>
            </div>
          </div>

          {/* Right Side: Clean Gallery Layout (6 cols) */}
          <div className="lg:col-span-6 grid grid-cols-2 gap-4">
            <div className="relative aspect-[3/4] rounded-xl overflow-hidden shadow-sm border border-[rgba(42,33,25,0.08)] bg-[#f1e7da]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={activeBranch.images[0]}
                alt="Ambience 1"
                className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
              />
            </div>
            <div className="flex flex-col gap-4">
              <div className="relative aspect-square rounded-xl overflow-hidden shadow-sm border border-[rgba(42,33,25,0.08)] bg-[#f1e7da]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={activeBranch.images[1] || activeBranch.images[0]}
                  alt="Ambience 2"
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                />
              </div>
              <div className="relative aspect-square rounded-xl overflow-hidden shadow-sm border border-[rgba(42,33,25,0.08)] bg-[#f1e7da]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={activeBranch.images[2] || activeBranch.images[0]}
                  alt="Ambience 3"
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                />
              </div>
            </div>
          </div>

        </div>

        {/* Catering Enquiry Contact Form (Clean warm box) */}
        <div className="mt-32 max-w-3xl mx-auto bg-[#f1e7da] border border-[rgba(42,33,25,0.12)] p-8 md:p-12 rounded-2xl shadow-sm">
          <div className="text-center mb-10 flex flex-col items-center">
            <span className="text-[#8b4c2f] tracking-[0.25em] uppercase text-[9px] font-bold mb-2">
              Catering & Events
            </span>
            <h3 className="font-display text-3xl font-bold text-[#2a2119]">
              Bring Panchakattu to Your Celebrations
            </h3>
            <p className="text-sm text-[#6f6257] font-body mt-2 max-w-lg">
              Host a premium ghee-dosa and South Indian catering station at your corporate functions, private gatherings, or events.
            </p>
          </div>

          <form onSubmit={(e) => e.preventDefault()} className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <input
              type="text"
              placeholder="Your Name"
              className="w-full bg-[#fbf7f2] border border-[rgba(42,33,25,0.12)] text-[#2a2119] text-sm px-5 py-4 rounded-xl focus:border-[#8b4c2f] focus:outline-none placeholder-[#6f6257]/40 transition-colors"
            />
            <input
              type="tel"
              placeholder="Phone Number"
              className="w-full bg-[#fbf7f2] border border-[rgba(42,33,25,0.12)] text-[#2a2119] text-sm px-5 py-4 rounded-xl focus:border-[#8b4c2f] focus:outline-none placeholder-[#6f6257]/40 transition-colors"
            />
            <select
              defaultValue=""
              className="w-full bg-[#fbf7f2] border border-[rgba(42,33,25,0.12)] text-[#2a2119]/80 text-sm px-5 py-4 rounded-xl focus:border-[#8b4c2f] focus:outline-none col-span-1 md:col-span-2 transition-colors"
            >
              <option value="" disabled>Select Nearest Outlet</option>
              {branches.map((b) => (
                <option key={b.id} value={b.id}>{b.name}</option>
              ))}
            </select>
            <textarea
              placeholder="Event Details (Date, guest count, requirements...)"
              rows={4}
              className="w-full bg-[#fbf7f2] border border-[rgba(42,33,25,0.12)] text-[#2a2119] text-sm px-5 py-4 rounded-xl focus:border-[#8b4c2f] focus:outline-none col-span-1 md:col-span-2 placeholder-[#6f6257]/40 transition-colors"
            />
            <button
              type="submit"
              className="w-full btn bg-[#8b4c2f] text-[#f6efe6] hover:bg-[#c4974c] font-bold text-xs uppercase tracking-widest py-4 rounded-xl transition-all duration-300 col-span-1 md:col-span-2 shadow-sm mt-2"
            >
              Submit Catering Enquiry
            </button>
          </form>
        </div>

      </div>
    </section>
  );
}
