# Juhipriya
Requires Node 20+. `npm install && npm run build`, then `npm run preview`. Deploy the `dist/` folder to any static host.

- `src/scenes.ts` scene layouts, `src/main.ts` motion and gallery, `src/fx.ts` Three.js, `src/content.ts` alt text.
- `public/cutouts` and `public/photos` are copied unchanged from the Highlights Edition.
- Runtime libraries load from jsDelivr, pinned in `index.html`: GSAP 3.13.0, Lenis 1.3.4, Three.js 0.160.0, Lucide 0.468.0. Fonts come from Google Fonts.
- Tailwind 4.3.3 is compiled at build time (`build.mjs`).
- Reduced motion: no pinning, smooth scroll or WebGL. Without GSAP or WebGL, all photos stay visible.
