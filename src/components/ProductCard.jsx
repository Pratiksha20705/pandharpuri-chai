import Photo from './Photo.jsx'
import { photoFor } from '../data/imageData.js'

export default function ProductCard({ item, prices, row }) {
  return (
    <li className={`group flex ${row ? 'flex-row sm:flex-col' : 'flex-col'} overflow-hidden rounded-2xl border border-gold/50 bg-white/70 shadow-md shadow-brown/10 transition duration-300 hover:-translate-y-2 hover:shadow-xl`}>
      <div className={`overflow-hidden bg-gold/20 ${row ? 'w-28 shrink-0 sm:w-full' : ''}`}>
        <Photo id={photoFor[item.id]} fallback={item.image} alt={item.name} className={`${row ? 'h-full sm:h-auto sm:aspect-[4/3]' : 'aspect-[4/3]'} w-full transition duration-500 group-hover:scale-110 ${photoFor[item.id] ? 'object-cover' : 'object-contain p-4'}`} />
      </div>
      <div className="flex min-w-0 flex-1 flex-col p-4">
        <h3 className="text-xl font-bold">{item.name}</h3>
        <p className="mt-1 flex-1 text-brown/75">{item.desc}</p>
        {prices.canEdit ? (
          <label className="mt-3 flex items-center gap-2 text-2xl font-bold">
            ₹
            <input type="number" min="0" aria-label={`${item.name} किंमत`} value={prices.priceOf(item)}
              onChange={(e) => prices.setPrice(item.id, e.target.value)}
              className="w-24 rounded border border-gold bg-white px-2" />
          </label>
        ) : (
          <p className="mt-3 text-2xl font-bold text-[#A64B0A]">₹{item.price}</p>
        )}
      </div>
    </li>
  )
}
