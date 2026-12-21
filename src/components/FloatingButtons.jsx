import { useEffect, useState } from 'react'
import { ArrowUp, Phone, UtensilsCrossed } from 'lucide-react'
import { telLink, whatsappLink } from '../data/shopData.js'
import { WhatsAppIcon } from './Icons.jsx'

const tab = 'flex min-h-[3.5rem] flex-col items-center justify-center text-base font-bold'
const round = 'hidden h-14 w-14 place-items-center rounded-full shadow-lg md:grid'

export default function FloatingButtons() {
  const [showTop, setShowTop] = useState(false)
  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 500)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  const wa = { href: whatsappLink, target: '_blank', rel: 'noreferrer' }

  return (
    <>
      <div className="fixed bottom-24 right-4 z-40 flex flex-col gap-3 md:bottom-4">
        {showTop && <button aria-label="वर जा" onClick={() => window.scrollTo({ top: 0 })} className="grid h-12 w-12 place-items-center rounded-full border-2 border-gold bg-brown text-cream shadow-lg"><ArrowUp /></button>}
        <a aria-label="कॉल करा" href={telLink} className={`${round} bg-saffron text-brown`}><Phone /></a>
        <a aria-label="WhatsApp करा" {...wa} className={`${round} bg-[#1F7A4D] text-white`}><WhatsAppIcon className="h-8 w-8" /></a>
      </div>
      <nav aria-label="झटपट बटणे" className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-3 border-t border-gold bg-brown pb-[env(safe-area-inset-bottom)] text-cream md:hidden">
        <a href="#menu" className={tab}><UtensilsCrossed size={22} />मेनू</a>
        <a href={telLink} className={`${tab} bg-saffron text-brown`}><Phone size={22} />कॉल</a>
        <a {...wa} className={`${tab} bg-[#1F7A4D] text-white`}><WhatsAppIcon />WhatsApp</a>
      </nav>
    </>
  )
}
