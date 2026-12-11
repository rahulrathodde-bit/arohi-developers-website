import { Link } from 'react-router-dom'
import { ArrowRight, CircleCheck } from 'lucide-react'
import { imgSrc, imgSrcSet } from '../data/images'
import { waLink } from '../config/site'
import { WhatsAppIcon } from './Icons'
import Reveal from './Reveal'
import { serviceIcons } from './serviceIcons'

/** Full service block for the Services page. */
export default function ServiceDetail({ service, index }) {
  const Icon = serviceIcons[service.icon]
  const flip = index % 2 === 1
  return (
    <section id={service.id} className={`scroll-mt-28 py-16 sm:py-24 ${flip ? 'bg-silver-50' : 'bg-white'}`}>
      <div className="container-x grid items-start gap-10 lg:grid-cols-2 lg:gap-16">
        <Reveal className={`relative lg:sticky lg:top-28 ${flip ? 'lg:order-2' : ''}`}>
          <div className="relative overflow-hidden rounded-2xl shadow-[0_40px_80px_-40px_rgba(23,25,28,0.6)]">
            <img
              src={imgSrc(service.image, 1100, 800)}
              srcSet={imgSrcSet(service.image, [600, 1100])}
              sizes="(min-width:1024px) 50vw, 100vw"
              alt={service.imageAlt}
              loading="lazy"
              width="1100"
              height="800"
              className="aspect-[11/8] w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950/50 to-transparent" />
          </div>
          <div className={`absolute -bottom-6 ${flip ? '-left-3 sm:-left-6' : '-right-3 sm:-right-6'} flex items-center gap-3 rounded-xl bg-charcoal-900 px-5 py-4 shadow-xl`}>
            <span className="grid h-11 w-11 place-items-center rounded-lg bg-yellow-brand text-charcoal-900">
              <Icon size={22} />
            </span>
            <span className="font-display text-sm font-bold tracking-wider text-white uppercase">{service.title}</span>
          </div>
        </Reveal>

        <div className="pt-6 lg:pt-0">
          <Reveal>
            <p className="eyebrow">Service 0{index + 1}</p>
            <h2 className="mt-4 text-3xl font-extrabold text-charcoal-900 uppercase sm:text-4xl">{service.title}</h2>
            <p className="mt-5 text-lg leading-relaxed text-charcoal-600">{service.description}</p>
          </Reveal>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {service.items.map((item, i) => (
              <Reveal as="li" key={item.name} delay={Math.min(i, 8) * 40} className="group rounded-lg border border-charcoal-900/8 bg-white p-4 transition-all duration-300 hover:border-gold-500/60 hover:shadow-md">
                <div className="flex gap-3">
                  <CircleCheck size={20} className="mt-0.5 shrink-0 text-gold-500" />
                  <div>
                    <h3 className="font-display text-sm font-bold text-charcoal-900">{item.name}</h3>
                    <p className="mt-1 text-sm leading-snug text-charcoal-600">{item.text}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </ul>
          <Reveal className="mt-8 flex flex-wrap gap-3">
            <Link to={`/contact?service=${encodeURIComponent(service.title)}#enquiry`} className="btn-primary">
              Enquire about {service.title} <ArrowRight size={16} />
            </Link>
            <a
              href={waLink(`Hello Arohi Developers, I would like a quote for ${service.title}.`)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp"
            >
              <WhatsAppIcon size={18} /> WhatsApp
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
