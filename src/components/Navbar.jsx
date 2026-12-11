import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Menu, Phone, X, ArrowRight, Mail } from 'lucide-react'
import Logo from './Logo'
import { navItems } from '../config/navigation'
import { site, telLink, waLink } from '../config/site'
import { WhatsAppIcon } from './Icons'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const { pathname } = useLocation()
  const [openOn, setOpenOn] = useState(null) // menu closes automatically on navigation
  const open = openOn === pathname
  const setOpen = (fn) => setOpenOn((cur) => (fn(cur === pathname) ? pathname : null))

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => (document.body.style.overflow = '')
  }, [open])

  const linkCls = ({ isActive }) =>
    `relative py-2 font-display text-[0.74rem] font-semibold tracking-[0.1em] whitespace-nowrap uppercase xl:text-[0.8rem] xl:tracking-[0.12em] transition-colors duration-300 after:absolute after:-bottom-0.5 after:left-0 after:h-0.5 after:bg-yellow-brand after:transition-all after:duration-300 ${
      isActive ? 'text-yellow-brand after:w-full' : 'text-silver-100 hover:text-yellow-brand after:w-0 hover:after:w-full'
    }`

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      {/* Top contact strip */}
      <div
        className={`hidden border-b border-white/5 bg-charcoal-950 text-xs text-silver-300 transition-all duration-500 lg:block ${
          scrolled ? 'h-0 overflow-hidden opacity-0' : 'h-9 opacity-100'
        }`}
      >
        <div className="container-x flex h-9 items-center justify-between">
          <p className="tracking-wide">
            Earthmoving · JCB · Excavation · Site Development —{' '}
            <span className="text-gold-400">{site.yearsOfExperience} years of experience in Pune</span>
          </p>
          <div className="flex items-center gap-6">
            {site.phones.map((p) => (
              <a key={p.number} href={telLink(p.number)} className="inline-flex items-center gap-1.5 hover:text-yellow-brand">
                <Phone size={13} /> {p.display}
              </a>
            ))}
            <a href={`mailto:${site.email}`} className="inline-flex items-center gap-1.5 hover:text-yellow-brand">
              <Mail size={13} /> {site.email}
            </a>
          </div>
        </div>
      </div>

      <nav
        aria-label="Main"
        className={`transition-all duration-500 ${
          scrolled
            ? 'bg-charcoal-900/95 shadow-[0_10px_40px_-15px_rgba(0,0,0,0.7)] backdrop-blur-md'
            : 'bg-gradient-to-b from-charcoal-950/90 to-charcoal-950/0'
        }`}
      >
        <div className={`container-x flex items-center justify-between gap-6 transition-all duration-500 ${scrolled ? 'h-16' : 'h-20 sm:h-24'}`}>
          <Logo className={`py-1.5 transition-all duration-500 ${scrolled ? 'h-16' : 'h-20 sm:h-24'}`} />

          <ul className="hidden items-center gap-4 lg:flex xl:gap-7">
            {navItems.map((item) => (
              <li key={item.to}>
                <NavLink to={item.to} end={item.to === '/'} className={linkCls}>
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-3">
            <a href={telLink()} aria-label={`Call ${site.phones[0].display}`} className="grid h-11 w-11 place-items-center rounded-md border border-white/15 text-yellow-brand lg:hidden">
              <Phone size={18} />
            </a>
            <Link to="/contact#enquiry" className="btn-primary hidden !px-5 !py-3 whitespace-nowrap sm:inline-flex lg:hidden xl:inline-flex">
              Get a Quote <ArrowRight size={16} />
            </Link>
            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? 'Close menu' : 'Open menu'}
              className="grid h-11 w-11 place-items-center rounded-md border border-white/15 text-white lg:hidden"
            >
              {open ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        className={`fixed inset-x-0 top-0 bottom-0 -z-10 bg-charcoal-950/98 pt-28 transition-all duration-500 lg:hidden ${
          open ? 'visible opacity-100' : 'invisible opacity-0'
        }`}
      >
        <div className="container-x flex h-full flex-col overflow-y-auto pb-10">
          <ul className="flex flex-col">
            {navItems.map((item, i) => (
              <li
                key={item.to}
                className={`border-b border-white/10 transition-all duration-500 ${open ? 'translate-x-0 opacity-100' : '-translate-x-6 opacity-0'}`}
                style={{ transitionDelay: open ? `${80 + i * 50}ms` : '0ms' }}
              >
                <NavLink
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    `flex items-center justify-between py-4 font-display text-xl font-bold tracking-wide uppercase ${
                      isActive ? 'text-yellow-brand' : 'text-white'
                    }`
                  }
                >
                  {item.label} <ArrowRight size={18} className="text-gold-500" />
                </NavLink>
              </li>
            ))}
          </ul>
          <div className="mt-8 grid gap-3">
            <Link to="/contact#enquiry" className="btn-primary w-full">
              Get a Free Quote
            </Link>
            <a href={waLink()} target="_blank" rel="noopener noreferrer" className="btn-whatsapp w-full">
              <WhatsAppIcon size={18} /> WhatsApp Us
            </a>
            {site.phones.map((p) => (
              <a key={p.number} href={telLink(p.number)} className="btn-outline-light w-full">
                <Phone size={16} /> {p.display}
              </a>
            ))}
          </div>
        </div>
      </div>
    </header>
  )
}
