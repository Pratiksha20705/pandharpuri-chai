import { useRef, useState } from 'react'
import { X } from 'lucide-react'
import Photo from './Photo.jsx'
import Reveal from './Reveal.jsx'

const photos = [
  { id: 20270270, caption: 'कुल्हड चहा आणि आलं', fallback: 'images/gallery-kettle.svg' },
  { id: 2697931, caption: 'चहा आणि बिस्किटे', fallback: 'images/gallery-stall.svg' },
  { id: 40635279, caption: 'निवांत चहाची वेळ', fallback: 'images/gallery-friends.svg' },
  { id: 16942969, caption: 'मसाला चहा', fallback: 'images/masala.svg' },
  { id: 30769669, caption: 'गरम कांदा पोहे', fallback: 'images/poha.svg' },
  { id: 15232473, caption: 'कट्ट्याचा चहा', fallback: 'images/adrak.svg' },
]

export default function Gallery() {
  const dialog = useRef(null)
  const [photo, setPhoto] = useState(photos[0])
  return (
    <section id="gallery" className="mx-auto max-w-6xl px-5 py-16">
      <Reveal>
        <h2 className="text-center text-4xl font-extrabold">फोटो गॅलरी</h2>
        <ul className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-3">
          {photos.map((p) => (
            <li key={p.id}>
              <button onClick={() => { setPhoto(p); dialog.current.showModal() }} className="group relative block w-full overflow-hidden rounded-2xl">
                <Photo id={p.id} fallback={p.fallback} alt={p.caption} className="aspect-square w-full object-cover transition duration-500 group-hover:scale-110" />
                <span className="absolute inset-x-0 bottom-0 bg-brown/75 py-1.5 text-cream backdrop-blur">{p.caption}</span>
              </button>
            </li>
          ))}
        </ul>
      </Reveal>
      <dialog ref={dialog} onClick={() => dialog.current.close()} className="w-[92vw] max-w-2xl rounded-2xl bg-brown p-3 text-cream backdrop:bg-black/80">
        <Photo key={photo.id} id={photo.id} width={1200} fallback={photo.fallback} alt={photo.caption} className="max-h-[70vh] w-full rounded-xl object-contain" />
        <div className="flex items-center justify-between pt-2 text-lg">
          <span>{photo.caption}</span>
          <button aria-label="बंद करा" className="grid h-11 w-11 place-items-center"><X /></button>
        </div>
      </dialog>
    </section>
  )
}
