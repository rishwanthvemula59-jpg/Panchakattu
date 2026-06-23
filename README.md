# BVR Bangaru Vakili — Family Restaurant Website

Premium South Indian restaurant homepage. Next.js 14 (App Router) + Tailwind CSS + Framer Motion + Swiper.

## Run it

```bash
npm install
npm run dev
```

Open http://localhost:3000

## What's built (Day 1 + Day 2 of the plan)

- Sticky navbar — transparent over hero, blurs on scroll, mobile drawer
- Hero with the **golden doorway** signature motif, staggered text, scroll cue
- Featured dish section — Mini Vada Sambar Dip with hover zoom + CTA
- Story section — "A Journey Rooted in Tradition" with stats
- Testimonials slider (Swiper) — "Voices of Our Guests", 1/2/3 cards responsive
- Footer with explore / discover / support columns and legal links
- Kasavu gold-and-rust divider stripes between sections
- Fully responsive (375 → 1280+), reduced-motion respected

## Swap in real content

1. Drop real photos in `public/images/` and update paths in `src/data/menu.ts`
   and `src/components/story-section.tsx` (current SVGs are styled placeholders).
2. Edit copy/testimonials in `src/data/`.
3. Design tokens live in `src/app/globals.css` (`:root` variables).

## Next steps (Day 3)

Build `/about`, `/menu`, `/contact` pages reusing Navbar + Footer, then SEO
schema and deploy to Vercel.
