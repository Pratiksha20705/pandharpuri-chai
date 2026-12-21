import { useState } from 'react'
import { Menu, X } from 'lucide-react'

export const links = [['home', 'मुख्यपृष्ठ'], ['specialities', 'खास चहा'], ['menu', 'मेनू कार्ड'], ['gallery', 'गॅलरी'], ['about', 'आमच्याबद्दल'], ['contact', 'संपर्क']]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  return (
    <header className="sticky top-0 z-50 border-b border-gold/40 bg-brown/95 text-cream backdrop-blur">
      <nav className="mx-auto flex max-w-6xl flex-wrap items-center justify-between px-5 py-3">
        <a href="#home" className="flex items-center gap-3 text-2xl font-extrabold text-gold">
          <img src="images/logo.svg" alt="" className="h-11 w-11" />
          पंढरपुरी चाय
        </a>
        <button className="grid h-12 w-12 place-items-center rounded-xl border border-gold/60 lg:hidden" aria-label="मेनू" onClick={() => setOpen(!open)} aria-expanded={open}>
          {open ? <X /> : <Menu />}
        </button>
        <ul className={`${open ? 'flex' : 'hidden'} w-full flex-col gap-1 pt-3 lg:flex lg:w-auto lg:flex-row lg:gap-8 lg:pt-0`}>
          {links.map(([id, label]) => (
            <li key={id}>
              <a href={`#${id}`} onClick={() => setOpen(false)} className="block py-3 text-lg lg:py-1 transition-colors hover:text-saffron">
                {label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
