# Cinematic Portfolio Hero — Setup Guide

## Tech Stack
- **Next.js 16** (App Router)
- **React** (Client Components)
- **Three.js** — particle/bokeh cinematic layer
- **GSAP** — entrance animations
- **CSS Modules** — scoped cinematic styling

---

## Quick Start

```bash
# 1. Extract the archive
tar -xzf cinematic-portfolio.tar.gz
cd cinematic-portfolio

# 2. Install dependencies
npm install

# 3. Your video is already in place at:
#    public/hero.mp4

# 4. Run dev server
npm run dev
# → http://localhost:3000

# 5. Build for production
npm run build && npm start
```

---

## File Structure

```text
app/
├── layout.tsx                    # Root layout (no external fonts for portability)
├── globals.css                   # Global cinematic theme + CSS variables
├── page.tsx                      # Server Component page entry
├── page.module.css               # About section + loading screen styles
│
└── components/
    ├── ClientHero.tsx            # 'use client' wrapper for dynamic import
    ├── VideoIntro.tsx            # Main hero component (video, overlays, content, controls)
    ├── VideoIntro.module.css     # All hero styles (gradients, glassmorphism, typography)
    ├── CinematicLayer.tsx        # Three.js bokeh/particle system
    └── CinematicLayer.module.css # Canvas positioning
```

---

## Component Overview

### `VideoIntro.tsx`
The core hero section. Manages:
- Dual video layers (foreground + blurred ambient BG)
- Cinematic gradient overlays (left/right/top/bottom + vignette)
- Film grain texture overlay
- GSAP staggered text entrance on load
- Play/pause & mute/unmute controls (glassmorphism buttons)
- Auto-hiding "Tap for sound" animated badge
- Animated scroll indicator

### `CinematicLayer.tsx`
Three.js particle system:
- 320 particles with warm orange + amber + monitor-blue palette
- Additive blending for cinematic glow
- Sine-wave oscillation per particle for organic floating motion
- Smooth mouse parallax camera offset (lerped at 4% per frame)
- Slow global rotation for depth
- Auto-resize + proper resource disposal

### GSAP Animations
Loaded dynamically (no SSR). Staggered timeline:
1. Tagline fades up (1.1s, power3.out)
2. First name rises (1.3s, power4.out, −0.6s overlap)
3. Last name rises (1.3s, power4.out, −1.0s overlap)
4. Role text (1.0s, power3.out)
5. CTA buttons (0.9s, power3.out)

---

## Customization

### Change name / tagline / role
Edit in `app/page.tsx`:
```tsx
<VideoIntro
  name={{ first: 'Your', last: 'Name' }}
  tagline="Design · Code · Motion"
  role="Your role description here"
/>
```

### Change video
Replace `public/hero.mp4` with your video file.

### Color palette
All theme colors are in `app/globals.css` CSS variables:
```css
--color-orange: #ff8c42;
--color-amber: #ffb347;
```

### Particle count / behavior
Edit `CinematicLayer.tsx`:
- `particleCount` — number of particles (default 320)
- `opacity` in PointsMaterial — particle brightness
- The `palette` array — particle colors

---

## Performance Notes
- Three.js is imported dynamically (code-split, client-only)
- GSAP is imported dynamically (same)
- `will-change: opacity/transform` on video and name elements
- `devicePixelRatio` capped at 1.5 for Three.js renderer
- `depthWrite: false` + AdditiveBlending = GPU-friendly particles
- CSS `filter: blur()` on BG video uses GPU compositing
- Film grain uses CSS animation with `steps(1)` — cheap frame switching

---

## Browser Support
- Chrome/Edge 90+ ✅
- Firefox 85+ ✅  
- Safari 14+ ✅ (tested with `playsInline` + `muted` for autoplay)
- Mobile: layout switches to full-width video with bottom-anchored content

---

*Built with cinematic intent. Keep the mood slow, warm, and immersive.*
