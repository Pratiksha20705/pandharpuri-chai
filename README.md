# पंढरपुरी चाय

React + Vite + Tailwind CSS. No backend. Needs Node.js 18, 20 or 22+.

    npm install
    npm run dev       # open the URL shown (usually http://localhost:5173)
    npm run build     # creates dist/ for hosting
    npm run preview

Phone preview: run `npm run mobile`, then open the "Network" URL on a phone on the same Wi-Fi.

## Before going live
| What | File |
|---|---|
| Phone, WhatsApp, address, map, Instagram, hours | `src/data/shopData.js` |
| Menu names, descriptions, prices | `src/data/menuData.js` |
| Photos (Pexels IDs) | `src/data/imageData.js`, `src/components/Gallery.jsx` |
| Offer banner | `src/components/PromoBanner.jsx` |
| Title and SEO text | `index.html` |

Phone and WhatsApp are set to 9834097919. Address, hours and prices are still placeholders. Set `mapQuery` to show the map
and `instagram` to show the Instagram button. Once you have a domain, add a canonical link
and an `og:image` (JPG/PNG) to `index.html`.

`?edit` at the end of the local address lets you try prices; changes stay in that browser only.

## Hosting
Upload the contents of `dist/` to any static host (Netlify, Vercel, shared hosting).
