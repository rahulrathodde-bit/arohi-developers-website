import { Link } from 'react-router-dom'
import { ArrowRight, Tractor } from 'lucide-react'
import { serviceIcons } from './serviceIcons'
import { imgSrc, imgSrcSet } from '../data/images'
import Reveal from './Reveal'

/** Compact service card used on the home page. */
export default function ServiceCard({ service, index = 0 }) {
  const Icon = serviceIcons[service.icon] ?? Tractor
  return (
    <Reveal delay={index * 90} className="h-full">
      <article className="group card-lift relative flex h-full flex-col overflow-hidden rounded-xl bg-white ring-1 ring-charcoal-900/8">
        <div className="relative aspect-[4/3] overflow-hidden">
          <img
            src={imgSrc(service.image, 800, 600)}
            srcSet={imgSrcSet(service.image, [400, 800])}
            sizes="(min-width:1024px) 25vw, (min-width:640px) 50vw, 100vw"
            alt={service.imageAlt}
            loading="lazy"
            width="800"
            height="600"
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950/80 via-charcoal-950/10 to-transparent" />
          <span className="absolute bottom-4 left-4 grid h-12 w-12 place-items-center rounded-lg bg-yellow-brand text-charcoal-900 shadow-lg transition-transform duration-500 group-hover:-rotate-6">
            <Icon size={24} strokeWidth={2.2} />
          </span>
          <span className="absolute top-4 right-4 font-display text-4xl font-black text-white/25">0{index + 1}</span>
        </div>
        <div className="flex flex-1 flex-col p-6">
          <h3 className="text-lg font-extrabold tracking-wide text-charcoal-900 uppercase">{service.title}</h3>
          <p className="mt-3 flex-1 text-[0.95rem] leading-relaxed text-charcoal-600">{service.summary}</p>
          <Link
            to={`/services#${service.id}`}
            className="mt-5 inline-flex items-center gap-2 font-display text-xs font-bold tracking-[0.18em] text-gold-600 uppercase transition-colors hover:text-charcoal-900"
            aria-label={`Learn more about ${service.title}`}
          >
            Learn more <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
        <span className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-yellow-brand transition-transform duration-500 group-hover:scale-x-100" />
      </article>
    </Reveal>
  )
}
