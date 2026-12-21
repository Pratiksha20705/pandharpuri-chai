import { shop, telLink, whatsappLink } from '../data/shopData.js'
import { PhoneIcon, WhatsAppIcon } from './Icons.jsx'

const btn = 'rounded-full px-6 py-2.5 text-lg font-bold transition hover:-translate-y-1'
const wide = 'inline-flex w-full items-center justify-center gap-2 sm:w-auto'

export default function Contact() {
  const q = encodeURIComponent(shop.mapQuery)
  return (
    <section id="contact" className="mx-auto max-w-6xl px-5 py-20">
      <h2 className="text-center text-4xl font-extrabold">संपर्क आणि वेळ</h2>
      <div className="mx-auto mt-3 h-1 w-24 rounded bg-gold" />
      <div className="mt-10 grid gap-8 md:grid-cols-2">
        <div>
          <h3 className="text-2xl font-bold">पत्ता</h3>
          <address className="text-lg not-italic">{shop.address}</address>
          <h3 className="mt-5 text-2xl font-bold">फोन</h3>
          <a className="text-lg underline" href={telLink}>{shop.phone}</a>
          <h3 className="mt-5 text-2xl font-bold">उघडण्याची वेळ</h3>
          <dl className="divide-y divide-gold/50">
            {shop.hours.map(([day, time]) => (
              <div key={day} className="flex flex-wrap justify-between gap-x-4 py-2 text-lg">
                <dt className="font-bold">{day}</dt>
                <dd>{time}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-6 flex flex-wrap gap-3">
            <a className={`${btn} ${wide} border-2 border-gold bg-brown text-cream`} href={telLink}>
              <PhoneIcon /> आत्ताच कॉल करा
            </a>
            <a className={`${btn} ${wide} border-2 border-[#1F7A4D] bg-[#1F7A4D] text-white`} href={whatsappLink} target="_blank" rel="noreferrer">
              <WhatsAppIcon /> WhatsApp करा
            </a>
            {shop.instagram && (
              <a className={`${btn} bg-brown text-cream`} href={shop.instagram} target="_blank" rel="noreferrer">Instagram</a>
            )}
          </div>
          {!shop.instagram && <p className="mt-3 text-brown/70">Instagram लिंक लवकरच.</p>}
        </div>
        <div className="min-h-[20rem] overflow-hidden rounded-t-[5rem] border-4 border-gold bg-gold/20">
          {shop.mapQuery ? (
            <iframe title="दुकानाचा नकाशा" loading="lazy" className="h-full min-h-[20rem] w-full"
              src={`https://maps.google.com/maps?q=${q}&output=embed`} />
          ) : (
            <p className="grid h-full min-h-[20rem] place-items-center p-6 text-center text-xl">Google Maps नकाशा येथे दिसेल.</p>
          )}
        </div>
      </div>
    </section>
  )
}
