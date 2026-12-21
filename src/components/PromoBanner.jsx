import { whatsappLink } from '../data/shopData.js'
import Reveal from './Reveal.jsx'

// खरी ऑफर असल्यास हा मजकूर बदला
const offer = { title: 'जिथे चहा तिथे आनंद!', text: 'आजच्या खास ऑफर आणि पार्टी ऑर्डरबद्दल WhatsApp वर विचारा.' }

export default function PromoBanner() {
  return (
    <section className="bg-gradient-to-r from-saffron to-gold px-5 py-12 text-center">
      <Reveal>
        <h2 className="text-3xl font-extrabold">{offer.title}</h2>
        <p className="mt-2 text-xl">{offer.text}</p>
        <a href={whatsappLink} target="_blank" rel="noreferrer" className="mt-5 inline-flex min-h-[3rem] items-center rounded-full bg-brown px-8 text-lg font-bold text-cream">ऑफर विचारा</a>
      </Reveal>
    </section>
  )
}
