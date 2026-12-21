# 🎂 Zafarbek Ustozga

iOS / VisionOS glass uslubidagi interaktiv tug'ilgan kun tabriknomasi.

- **Ranglar:** iOS Blue + oq + iOS Gray, shaffof blur. Tilaklar: iOS Blue · Orange · Red · Green.
- **Mavzu:** Light (#F2F2F7) va Dark (#000), almashganda tugmadan doira bo'lib yoyiladi.
- **Fon (v7, "Glass Celebration"):** shisha sharlar pastdan ko'tariladi (3 qavat chuqurlik), ba'zilari sovg'a qutisini olib uchadi.
  Suzib turuvchi sovg'a qutilari, mini tortlar va miltillovchi shamlar. Konfetti, ✦ yulduzchalar, aurora, nur, to'r, parallax, grain.
  - Light: Red · Blue · White · Gray
  - Dark: iOS Blue · Red · Green · Orange · Indigo

## Ishga tushirish
```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # dist/ papka tayyor bo'ladi
```
<p align="left">
  <a href="https://hbd-zafarbek-teacher.netlify.app/">
    <img src="https://img.shields.io/badge/🎂_Open_Birthday_Card-Live_Demo-0A84FF?style=for-the-badge" alt="Live Demo" />
  </a>
  <a href="https://hbd-zafarbek-teacher.netlify.app/?festive=1">
    <img src="https://img.shields.io/badge/✨_Festive_Mode-Preview-FF9F0A?style=for-the-badge" alt="Festive Mode" />
  </a>
</p>
## Deploy
- **Vercel:** `npx vercel` yoki GitHub reponi vercel.com ga ulang.
- **Netlify:** `npm run build`, keyin `dist/` papkani app.netlify.com/drop ga tashlang.

## Sozlash
| Nima | Qayerda |
| --- | --- |
| Bayram sanasi (18-oktabr) | `src/lib/dateEngine.js` |
| Bayram rejimini sinash | URL oxiriga `?festive=1` yoki status badge'ni 2 marta bosing |
| Sharlar soni, joyi, rangi, tezligi | `src/components/Background.jsx` → `BALLOONS` |
| Sovg'a, tort, sham joylari | `src/components/Background.jsx` → `FLOATERS` |
| Sovg'a, tort, sham chizmasi (SVG) | `src/components/PartyIcons.jsx` |
| Konfetti va yulduzchalar | `src/components/Background.jsx` → `CONFETTI`, `SPARKLES` |
| Konfetti ranglari | `src/styles.css` → `--cf-1 … --cf-4` |
| Fon ranglari (light/dark) | `src/styles.css` → `--bg-base`, `--orb-1..4`, `--bal-*`, `--spark` |
| Shar va sovg'a ranglari | `src/styles.css` → `.slot-1 … .slot-5` (light) va `[data-theme="dark"] .slot-*` |
| Fon harakati | `src/styles.css` → `@keyframes rise`, `sway`, `bob`, `fall`, `twinkle`, `orb-*` |
| Maktub matni | `src/components/Envelope.jsx` |
| Tilaklar (4 karta) | `src/components/WishCards.jsx` → `WISHES` |
| Terminal kodi | `src/components/Terminal.jsx` → `CODE` |
| Musiqa | `src/lib/music.js` (Tone.js jonli sintez) |
| Asosiy ranglar, fontlar | `src/styles.css` → `:root` (light) va `[data-theme="dark"]` |

## Tuzilma
```
src/
  App.jsx                   asosiy sahifa, xavfsizlik, parallax
  styles.css                iOS ranglar, glass, fon, animatsiyalar
  grain.svg                 fon teksturasi
  lib/dateEngine.js         18-oktabr tekshiruvi
  lib/confetti.js           iOS Blue + 4 rang confetti (tort puflanganda)
  lib/music.js              Happy Birthday instrumental
  lib/useTheme.js           Light/Dark + LocalStorage + doira o'tish
  components/Background.jsx "Glass Celebration" animatsion fon
  components/PartyIcons.jsx sovg'a qutisi, mini tort, sham (SVG)
  components/Envelope.jsx   3D konvert + maktub
  components/Cake.jsx       SVG tort (shamlarni puflash mumkin)
  components/WishCards.jsx  4 ta 3D tilt karta
  components/Terminal.jsx   VS Code typing terminal
  components/Chrome.jsx     toggle, status, audio pleyer, security modal
  components/CursorTrail.jsx kursor izi
  components/CursorRing.jsx  kursor halqasi
  components/AnimatedText.jsx harfma-harf animatsiya, typewriter, imzo, magnit
```
