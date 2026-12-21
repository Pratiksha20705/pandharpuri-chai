import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Phone, UtensilsCrossed } from 'lucide-react'
import { telLink } from '../data/shopData.js'
import Photo from './Photo.jsx'

const slogans = ['चहा म्हणजे फक्त पेय नाही, ती एक भावना आहे!', 'कटिंग चहा आणि मनसोक्त गप्पा!', 'एक कप चहा, हजार आठवणी!', 'चहा गरम, गप्पा मस्त!']
const btn = 'inline-flex min-h-[3rem] items-center justify-center gap-2 rounded-full px-7 text-lg font-bold'

export default function Hero() {
  const [i, setI] = useState(0)
  useEffect(() => { const t = setInterval(() => setI((n) => (n + 1) % slogans.length), 4000); return () => clearInterval(t) }, [])
  return (
    <section id="home" className="overflow-hidden bg-[radial-gradient(circle_at_80%_20%,#8a3f12,#3B1F12_55%,#24110A)] text-cream">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-12 md:grid-cols-2 md:py-24">
        <div className="text-center md:text-left">
          <h1 className="text-4xl font-extrabold leading-snug sm:text-5xl lg:text-6xl">प्रत्येक घोटात चहाची खरी चव!</h1>
          <div className="mt-4 min-h-[4rem] text-2xl text-gold">
            <AnimatePresence mode="wait">
              <motion.p key={i} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }}>{slogans[i]}</motion.p>
            </AnimatePresence>
          </div>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center md:justify-start">
            <a href="#menu" className={`${btn} bg-gradient-to-r from-saffron to-gold text-brown`}><UtensilsCrossed size={20} /> मेनू पहा</a>
            <a href={telLink} className={`${btn} border border-gold/60 bg-white/10 backdrop-blur`}><Phone size={20} /> कॉल करा</a>
          </div>
        </div>
        <motion.div initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8 }}
          className="relative mx-auto aspect-[4/5] w-full max-w-sm overflow-hidden rounded-t-full border-4 border-gold bg-saffron/30 shadow-2xl">
          <svg viewBox="0 0 100 40" className="absolute inset-x-0 top-6 mx-auto w-1/2" aria-hidden="true">
            {[30, 50, 70].map((x, k) => <path key={x} className="steam" style={{ animationDelay: `${k * 0.7}s` }} d={`M${x} 38q-10-9 0-18t0-18`} fill="none" stroke="#FFF4DF" strokeWidth="2" strokeLinecap="round" />)}
          </svg>
          <Photo id={37186989} width={700} loading="eager" alt="ग्लासातला गरम मसाला चहा" className="h-full w-full object-cover" />
        </motion.div>
      </div>
    </section>
  )
}
