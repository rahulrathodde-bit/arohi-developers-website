import { Link } from 'react-router-dom'
import { ArrowRight, Check } from 'lucide-react'
import { imgSrc, imgSrcSet } from '../data/images'
import Reveal from './Reveal'

export default function MachineryCard({ machine, index = 0, compact = false }) {
  return (
    <Reveal delay={index * 90} className="h-full">
      <article className="group card-lift relative flex h-full flex-col overflow-hidden rounded-xl bg-charcoal-800 ring-1 ring-white/5">
        <div className={`relative overflow-hidden ${compact ? 'aspect-[4/3]' : 'aspect-[16/10]'}`}>
          <img
            src={imgSrc(machine.image, 1000, compact ? 750 : 625)}
            srcSet={imgSrcSet(machine.image, [500, 1000])}
            sizes={compact ? '(min-width:1024px) 25vw, (min-width:640px) 50vw, 100vw' : '(min-width:1024px) 50vw, 100vw'}
            alt={machine.imageAlt}
            loading="lazy"
            width="1000"
            height={compact ? 750 : 625}
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal-800 via-charcoal-800/10 to-transparent" />
          <div className="hazard absolute top-0 left-0 h-1.5 w-24" aria-hidden />
        </div>
        <div className="relative flex flex-1 flex-col p-6 sm:p-7">
          <h3 className={`font-extrabold tracking-wide text-white uppercase ${compact ? 'text-lg' : 'text-xl sm:text-2xl'}`}>{machine.name}</h3>
          <p className="mt-3 text-[0.95rem] leading-relaxed text-silver-300">{machine.description}</p>
          {!compact && (
            <>
              <ul className="mt-5 grid grid-cols-2 gap-2">
                {machine.uses.map((u) => (
                  <li key={u} className="flex items-center gap-2 text-sm text-silver-200">
                    <Check size={15} className="shrink-0 text-yellow-brand" /> {u}
                  </li>
                ))}
              </ul>
              <dl className="mt-6 grid grid-cols-2 gap-3 border-t border-white/10 pt-5">
                {machine.details.map((d) => (
                  <div key={d.label}>
                    <dt className="text-[0.7rem] font-semibold tracking-[0.2em] text-charcoal-400 uppercase">{d.label}</dt>
                    <dd className="mt-1 font-display text-sm font-bold text-silver-100">{d.value}</dd>
                  </div>
                ))}
              </dl>
            </>
          )}
          <div className="mt-auto pt-6">
            <Link
              to={`/contact?service=${encodeURIComponent(machine.name)}#enquiry`}
              className={compact ? 'inline-flex items-center gap-2 font-display text-xs font-bold tracking-[0.18em] text-yellow-brand uppercase hover:text-white' : 'btn-primary'}
            >
              {machine.cta || 'Enquire Now'} <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </article>
    </Reveal>
  )
}
