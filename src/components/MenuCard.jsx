import { useState } from 'react'
import ProductCard from './ProductCard.jsx'
import { menuItems, categories } from '../data/menuData.js'

import { shop } from '../data/shopData.js'

const ALL = 'सर्व'

export default function MenuCard({ prices }) {
  const [active, setActive] = useState(ALL)
  const [query, setQuery] = useState('')
  const q = query.trim().toLowerCase()
  const shown = menuItems.filter((i) => (active === ALL || i.category === active) && i.name.toLowerCase().includes(q))

  return (
    <section id="menu" className="border-y-4 border-double border-gold bg-[#FBE8C4] py-20">
      <div className="mx-auto max-w-6xl px-5">
        <h2 className="text-center text-4xl font-extrabold">आमचे मेनू कार्ड</h2>
        {!shop.pricesConfirmed && <p className="mt-2 text-center">किंमती अंदाजे नमुना आहेत. कृपया दुकानात खात्री करा.</p>}
        {prices.canEdit && (
          <p className="mt-4 text-center">
            किंमत बदलण्याचा मोड (फक्त या ब्राउझरमध्ये जतन होते).{' '}
            <button className="font-bold underline" onClick={prices.reset}>मूळ किंमती परत आणा</button>
          </p>
        )}
        <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="पदार्थ शोधा… उदा. आलं" aria-label="पदार्थ शोधा"
          className="mx-auto mt-6 block min-h-[3rem] w-full max-w-md rounded-full border-2 border-gold bg-white px-5 text-lg" />
        <div className="mt-8 -mx-5 flex gap-3 overflow-x-auto px-5 pb-2 md:justify-center">
          {[ALL, ...categories].map((c) => (
            <button key={c} onClick={() => setActive(c)} aria-pressed={active === c}
              className={`rounded-full border-2 border-brown min-h-[3rem] shrink-0 whitespace-nowrap px-5 text-lg font-bold transition ${active === c ? 'bg-brown text-cream' : 'hover:bg-saffron'}`}>
              {c}
            </button>
          ))}
        </div>
        <ul key={active} className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map((item) => <ProductCard row key={item.id} item={item} prices={prices} />)}
        </ul>
        {!shown.length && <p className="mt-4 text-center text-lg">काही सापडले नाही. <button className="font-bold underline" onClick={() => { setQuery(''); setActive(ALL) }}>पूर्ण मेनू पहा</button></p>}
      </div>
    </section>
  )
}
