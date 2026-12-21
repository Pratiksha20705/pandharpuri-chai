import { shop, telLink, whatsappLink } from '../data/shopData.js'
import { links } from './Navbar.jsx'

export default function Footer() {
  return (
    <footer className="border-t-4 border-gold bg-brown pb-24 pt-12 text-cream">
      <div className="mx-auto grid max-w-6xl gap-8 px-5 sm:grid-cols-3">
        <div>
          <p className="text-2xl font-extrabold text-gold">{shop.name}</p>
          <p className="mt-2 text-cream/80">प्रत्येक घोटात चहाची खरी चव!</p>
        </div>
        <ul>
          {links.map(([id, label]) => <li key={id}><a className="hover:text-saffron" href={`#${id}`}>{label}</a></li>)}
        </ul>
        <div className="text-cream/80">
          <p>{shop.address}</p>
          <a className="my-2 block underline hover:text-saffron" href={telLink}>{shop.phone}</a>
          <a className="mr-4 underline" href={whatsappLink} target="_blank" rel="noreferrer">WhatsApp</a>
          {shop.instagram && <a className="underline" href={shop.instagram} target="_blank" rel="noreferrer">Instagram</a>}
        </div>
      </div>
      <p className="mt-10 text-center text-cream/60">© {new Date().getFullYear()} {shop.name}</p>
    </footer>
  )
}
