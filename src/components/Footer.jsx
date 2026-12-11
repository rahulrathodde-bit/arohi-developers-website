import { Link } from 'react-router-dom'
import { ArrowUpRight, Mail, MapPin, Phone, Clock } from 'lucide-react'
import Logo from './Logo'
import SocialLinks from './SocialLinks'
import { navItems } from '../config/navigation'
import { site, fullAddress, telLink, waLink, mapLink } from '../config/site'
import { serviceCategories } from '../data/services'
import { WhatsAppIcon } from './Icons'

const year = new Date().getFullYear()

export default function Footer() {
  return (
    <footer className="relative bg-charcoal-950 pb-16 text-silver-300 md:pb-0">
      <div className="hazard h-1.5" aria-hidden />
      <div className="grain absolute inset-0 opacity-60" aria-hidden />
      <div className="container-x relative grid gap-12 py-16 sm:grid-cols-2 sm:py-20 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Logo variant="stacked" className="w-64 sm:w-72" />
          <p className="mt-6 max-w-sm text-sm leading-relaxed">
            {site.name} is a Pune-based earthmoving company providing JCB, excavation, land clearing and site development services, backed by{' '}
            {site.yearsOfExperience} years of experience.
          </p>
          <SocialLinks className="mt-6" />
        </div>

        <div className="lg:col-span-2">
          <h2 className="font-display text-sm font-bold tracking-[0.2em] text-white uppercase">Quick Links</h2>
          <ul className="mt-6 space-y-3 text-sm">
            {navItems.map((n) => (
              <li key={n.to}>
                <Link to={n.to} className="transition-colors hover:text-yellow-brand">
                  {n.label}
                </Link>
              </li>
            ))}
            <li>
              <Link to="/contact#enquiry" className="transition-colors hover:text-yellow-brand">
                Get a Quote
              </Link>
            </li>
          </ul>
        </div>

        <div className="lg:col-span-3">
          <h2 className="font-display text-sm font-bold tracking-[0.2em] text-white uppercase">Our Services</h2>
          <ul className="mt-6 space-y-3 text-sm">
            {serviceCategories.map((s) => (
              <li key={s.id}>
                <Link to={`/services#${s.id}`} className="transition-colors hover:text-yellow-brand">
                  {s.title}
                </Link>
              </li>
            ))}
            <li>
              <Link to="/machinery" className="transition-colors hover:text-yellow-brand">
                Our Machinery
              </Link>
            </li>
            <li>
              <Link to="/projects" className="transition-colors hover:text-yellow-brand">
                Project Gallery
              </Link>
            </li>
          </ul>
        </div>

        <div className="lg:col-span-3">
          <h2 className="font-display text-sm font-bold tracking-[0.2em] text-white uppercase">Contact Our Team</h2>
          <ul className="mt-6 space-y-4 text-sm">
            <li>
              <a href={mapLink} target="_blank" rel="noopener noreferrer" className="flex gap-3 hover:text-yellow-brand">
                <MapPin size={18} className="mt-0.5 shrink-0 text-gold-500" />
                <address className="not-italic">{fullAddress}</address>
              </a>
            </li>
            {site.phones.map((p) => (
              <li key={p.number}>
                <a href={telLink(p.number)} className="flex items-center gap-3 hover:text-yellow-brand">
                  <Phone size={18} className="shrink-0 text-gold-500" /> {p.display}
                </a>
              </li>
            ))}
            <li>
              <a href={waLink()} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 hover:text-yellow-brand">
                <WhatsAppIcon size={18} className="shrink-0 text-gold-500" /> WhatsApp enquiry
              </a>
            </li>
            <li>
              <a href={`mailto:${site.email}`} className="flex items-center gap-3 break-all hover:text-yellow-brand">
                <Mail size={18} className="shrink-0 text-gold-500" /> {site.email}
              </a>
            </li>
            {site.hours && (
              <li className="flex items-center gap-3">
                <Clock size={18} className="shrink-0 text-gold-500" /> {site.hours}
              </li>
            )}
          </ul>
        </div>
      </div>

      <div className="relative border-t border-white/10">
        <div className="container-x flex flex-col items-center justify-between gap-3 py-6 text-xs sm:flex-row">
          <p>
            © {year} {site.name}, Pune. All rights reserved.
          </p>
          <Link to="/contact#enquiry" className="inline-flex items-center gap-1 font-semibold text-gold-400 hover:text-yellow-brand">
            Request a quote <ArrowUpRight size={14} />
          </Link>
        </div>
      </div>
    </footer>
  )
}
