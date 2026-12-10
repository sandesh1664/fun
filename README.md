# HER — A Little World of Magic

> “Some people make the world more beautiful just by being in it.”

A cinematic, interactive romantic website built around one real person’s photographs.
Hand-built opening sequence, butterfly garden, editorial gallery, original poem, a
music player and a wish-granting finale.

React · TypeScript · Vite · Tailwind CSS · Framer Motion · Canvas 2D (no heavy 3D deps)

---

## Run it

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build in dist/
npm run preview    # preview the production build
```

Deploy the `dist/` folder to any static host (Vercel, Netlify, Cloudflare Pages, GitHub Pages…).

---

## The photographs

The site uses **one real photograph** of her. Nothing is re-generated: her face, features,
skin tone and identity are untouched. Everything else is editorial craft — crops, colour
grading, bloom, vignette, soft-focus edges — to make the same woman feel like the subject
of a magazine shoot.

| File | Use |
| --- | --- |
| `public/images/hero-portrait.jpg` | Cinematic hero portrait |
| `public/images/nurse-portrait.jpg` | Nurse section portrait + album artwork |
| `public/images/gallery-1…5.jpg` | Five editorial studies (warm / wide / close / pearl / moody) |
| `public/images/og-image.jpg` | Social sharing card |
| `public/images/hero-blur.jpg` | Tiny preview for fast first paint |

To use a different photograph, replace `hero-portrait.jpg` with a **3:4 portrait**
(900 × 1200 recommended) and keep the same filenames — no code changes needed.

---

## Music (important)

The song **“Apsara Jaisi Ho”** is copyrighted, so no substitute track is bundled.
The player is wired for *your authorised recording*:

```
public/audio/apsara-jaisi-ho.mp3     ← drop the file here
```

`.m4a`, `.wav` and `song.mp3` are also detected. The player checks on load and plays
**that exact file**, with real progress, seeking and volume, and drives the equaliser
from its audio data.

Until the file is present, the player plays an **original instrumental score** generated
live in the browser (Web Audio: soft pad chords, bell arpeggios, delay space). That keeps
the experience whole without ever playing the wrong song — and the panel says so, quietly.

Music only starts after a click (browser autoplay policy), and the opening button is what
starts it.

---

## Video (optional)

If you have a clip, drop it here:

```
public/video/her.mp4     (or her.webm / her.mov)
```

A cinematic “moving portrait” section appears automatically between the gallery and the
poem. No file → no section, no placeholder, and no stock footage.

---

## Structure

```
src/
  App.tsx                  page assembly, chapter nav, scroll progress
  data/content.ts          every line of copy, gallery metadata, compliments
  lib/audio.ts             music engine (authorised file + generated score, analyser)
  lib/butterfly.ts         butterfly + particle engine (canvas 2D)
  lib/music.tsx            React context for the player/visualiser
  components/
    Opening.tsx            full-screen starfield gate + cinematic transition
    Hero.tsx               arched cinematic portrait, parallax, orbiting butterflies
    Nurse.tsx              “Her heart is her superpower” — light editorial panel
    ButterflyGarden.tsx    interactive butterflies → compliments on click/tap
    Gallery.tsx            editorial masonry wall
    Lightbox.tsx           full-screen viewer (keys, swipe, dots)
    MemoryFilm.tsx         optional original video section
    Poem.tsx               line-by-line poem
    Finale.tsx             wish button → hundreds of butterflies + message
    MusicDock.tsx          floating glass player with equaliser, artwork, volume
    MusicAtmosphere.tsx    golden motes, petals, butterflies while music plays
    ButterflyField.tsx     reusable canvas field (density, focus, keep-out zones)
    Starfield.tsx          breathing stars + shooting stars
    Petals.tsx             CSS-drawn falling petals
    Florals.tsx            line-art blooms, botanical corners, sprigs
```

### Craft notes

- Every animation is hand-authored: bezier butterfly wings, layered-sine flight paths,
  radial particle fields — no video loops, no sprite sheets, no template motion.
- Performance: DPR capped at 2, off-screen canvases pause via `IntersectionObserver`,
  particle counts are capped, pointer handlers are passive.
- `prefers-reduced-motion` reduces butterflies, stops petals and shortens the opening.
- Touch: butterflies respond to taps, gallery/lightbox support swipe, no hover-only actions.
- Accessibility: semantic landmarks, labels on every control, live region for compliments,
  keyboard support for the lightbox, chapters and player, visible focus rings.

---

## The copy

All text is original: the poem, the nurse tribute, the twelve compliments, the wish message.
No lyrics are reproduced anywhere.
