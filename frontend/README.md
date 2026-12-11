# Frontend

React 19 + Vite 8 + Tailwind CSS 4 + DaisyUI 5 (SPA).

## Tuzilma

```
src/
  components/   Navbar, Footer, Reveal, resume komponentlari
  data/         Jamoa a'zolari va profil ma'lumotlari
  i18n/         UZ / RU / EN tarjimalar, til va tema contextlari
  pages/        Asosiy sahifalar
```

Yangi jamoa a'zosi qo'shish uchun `src/data/` ichida profil yarating, uni
`src/data/team.js` ga qo'shing va `src/pages/Profile.jsx` dagi `resumes`
xaritasiga mos komponentni kiriting.

## Buyruqlar

```bash
npm ci          # dependencylarni o'rnatish
npm run dev     # dev server (http://localhost:5173)
npm run lint    # oxlint
npm run build   # production build
npm run preview # build natijasini ko'rish
```

Dev server `/api/` so'rovlarini `http://localhost:5000` ga yuboradi.
