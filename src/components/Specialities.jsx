import { useRef } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import ProductCard from './ProductCard.jsx'
import Reveal from './Reveal.jsx'
import { menuItems, categories } from '../data/menuData.js'

const specials = menuItems.filter((i) => i.category === categories[0] || i.id === 'cutting')
const arrow = 'grid h-12 w-12 place-items-center rounded-full border-2 border-brown'

export default function Specialities({ prices }) {
  const track = useRef(null)
  const move = (d) => track.current.scrollBy({ left: d * track.current.clientWidth * 0.8, behavior: 'smooth' })
  return (
    <section id="specialities" className="mx-auto max-w-6xl px-5 py-16">
      <Reveal>
        <h2 className="text-center text-4xl font-extrabold">आमचे खास चहा</h2>
        <p className="mt-2 text-center text-xl">चहाचा प्रत्येक घोट, आनंदाची नवी सुरुवात!</p>
        <ul ref={track} className="mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4 [&>li]:w-[78%] [&>li]:shrink-0 [&>li]:snap-start sm:[&>li]:w-[45%] lg:[&>li]:w-[31%]">
          {specials.map((item) => <ProductCard key={item.id} item={item} prices={prices} />)}
        </ul>
        <div className="flex justify-center gap-3">
          <button className={arrow} aria-label="मागे" onClick={() => move(-1)}><ChevronLeft /></button>
          <button className={arrow} aria-label="पुढे" onClick={() => move(1)}><ChevronRight /></button>
        </div>
      </Reveal>
    </section>
  )
}
