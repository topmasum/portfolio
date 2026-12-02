# Masum Billah — 3D Portfolio

Next.js 15 · React 19 · Three.js (React Three Fiber, hero) · GSAP + ScrollTrigger · Lenis · Tailwind CSS v4

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build check
```

Requires Node.js 18.18+ (Node 20 or 22 recommended).

## Where things are

| What | File |
|---|---|
| **All text, projects, skills, links** | `data/site.ts` ← edit this |
| Hero 3D particle network | `components/three/HeroScene.tsx` |
| 3D project ring (desktop) | `components/sections/Work.tsx` (CSS 3D) |
| Project screenshots & logos | `public/projects/<slug>/` |
| Page sections | `components/sections/*` |
| Project detail pages | `app/work/[slug]/page.tsx` |
| Colours & fonts | `app/globals.css` (`@theme`) and `app/layout.tsx` |

## Still to do

- [ ] `app/icon.png` (512×512) and `app/apple-icon.png` (180×180) — site icon
- [ ] `app/opengraph-image.png` (1200×630) — link-preview image for LinkedIn/Facebook
- [ ] `data/site.ts` → marathon details; thesis paper / GitHub link when public
- [ ] Contact form delivery — create a free form at formspree.io, then add
      `NEXT_PUBLIC_FORMSPREE_ID=yourFormId` to `.env.local` and to Vercel env vars.
- [ ] After buying a domain, add `NEXT_PUBLIC_SITE_URL=https://yourdomain` in Vercel env vars.

## How the 3D works

- **Hero:** ~160 particles (90 on phones) drift with sine noise; any two closer than
  `MAX_DIST` get a line whose brightness fades with distance. Additive blending gives the glow.
  The group tilts toward the mouse.
- **Work ring:** on screens ≥1024px the section pins; ScrollTrigger progress (0→1)
  rotates a CSS-3D ring of real HTML cards (`rotateY` + `translateZ`), so they stay clickable and crisp.
  Phones and reduced-motion users get a plain grid instead.
- **Reduced motion:** Lenis, preloader, reveal animations and the ring are switched off
  when the OS "reduce motion" setting is on.

## Deploy

Push to GitHub → import the repo on vercel.com → Deploy. No settings needed.
