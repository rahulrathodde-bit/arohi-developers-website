import { Phone } from 'lucide-react'
import { site, telLink, waLink } from '../config/site'
import { WhatsAppIcon } from './Icons'

/** Floating WhatsApp button (all screens) + sticky call/WhatsApp bar on mobile. */
export default function FloatingContact() {
  return (
    <>
      <a
        href={waLink()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Arohi Developers on WhatsApp"
        className="group fixed right-5 bottom-20 z-40 hidden sm:right-7 sm:bottom-7 md:block"
      >
        <span className="absolute inset-0 animate-pulse-ring rounded-full bg-[#25D366]" aria-hidden />
        <span className="relative grid h-15 w-15 place-items-center rounded-full bg-[#25D366] text-white shadow-[0_12px_30px_-8px_rgba(37,211,102,0.7)] transition-transform duration-300 group-hover:scale-110">
          <WhatsAppIcon size={30} />
        </span>
        <span className="pointer-events-none absolute top-1/2 right-full mr-3 -translate-y-1/2 translate-x-2 rounded-md bg-charcoal-900 px-3 py-2 text-xs font-semibold whitespace-nowrap text-white opacity-0 shadow-lg transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100">
          Chat on WhatsApp
        </span>
      </a>

      {/* Mobile action bar */}
      <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 border-t border-white/10 bg-charcoal-950/95 backdrop-blur md:hidden">
        <a href={telLink()} className="flex items-center justify-center gap-2 py-3.5 font-display text-sm font-bold tracking-wider text-yellow-brand uppercase">
          <Phone size={18} /> Call Now
        </a>
        <a
          href={waLink()}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 bg-[#25D366] py-3.5 font-display text-sm font-bold tracking-wider text-white uppercase"
        >
          <WhatsAppIcon size={18} /> WhatsApp
        </a>
        <span className="sr-only">Phone {site.phones[0].display}</span>
      </div>
    </>
  )
}
