# Mahir Bersuara | The Speaking Space

Official website for **Mahir Bersuara** (`@mahir.bersuara`) and **Mahir Bersuara Competition (MBC) 2027** — unified in a single repository and deployed to Vercel.

## Live URLs
- **Main Website**: https://mahir-bersuara.vercel.app/
- **MBC 2027 Portal**: https://mahir-bersuara.vercel.app/mbc-2027/

## Repository Structure
- `index.html`, `styles.css`, `script.js` — Main bilingual (`ID | EN`) community landing page (MBC 2027 spotlight, Brand & Student Ambassador Batch 1, SUARA Bootcamp, `#SpeakForImpact`, Behind The Mic Vol. 02, Tips Carousel, Instagram Highlights, FAQ, and WhatsApp Community Pass).
- `assets/` — Official logos, posters, video, and QR codes.
- `mbc-2027/` — Production build of the MBC 2027 portal served at `/mbc-2027/`.
- `mbc-2027-src/` — React + Vite + Tailwind source code for the MBC 2027 portal (`base: '/mbc-2027/'`).
- `vercel.json`, `.vercelignore` — Vercel static hosting configuration.

## Updating the MBC 2027 Portal
```bash
cd mbc-2027-src
npm install
npm run build
# Copy mbc-2027-src/dist/* into ../mbc-2027/
```

## Contact
- Instagram: [@mahir.bersuara](https://www.instagram.com/mahir.bersuara/)
- Email: `mahirbersuara@gmail.com`
- WhatsApp Community: https://chat.whatsapp.com/F3lPFX7E1nM65sBxYS0qyt
