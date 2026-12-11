import { Link } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'
import { imgSrc } from '../data/images'

/** Banner used at the top of inner pages. */
export default function PageHero({ eyebrow, title, intro, image, crumb }) {
  return (
    <section className="relative isolate overflow-hidden bg-charcoal-950 pt-36 pb-20 sm:pt-44 sm:pb-28">
      <img
        src={imgSrc(image, 1800, 900)}
        alt=""
        aria-hidden
        fetchPriority="high"
        className="absolute inset-0 -z-20 h-full w-full animate-ken-burns object-cover opacity-45"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-charcoal-950 via-charcoal-950/80 to-charcoal-950/30" />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-24 bg-gradient-to-t from-charcoal-950/60 to-transparent" />
      <div className="container-x">
        <nav aria-label="Breadcrumb" className="mb-6 animate-fade-up">
          <ol className="flex items-center gap-2 text-xs font-semibold tracking-widest text-silver-300 uppercase">
            <li>
              <Link to="/" className="hover:text-yellow-brand">
                Home
              </Link>
            </li>
            <li aria-hidden>
              <ChevronRight size={14} />
            </li>
            <li className="text-yellow-brand" aria-current="page">
              {crumb}
            </li>
          </ol>
        </nav>
        <p className="eyebrow animate-fade-up [animation-delay:100ms]">{eyebrow}</p>
        <h1 className="mt-5 max-w-4xl animate-fade-up text-4xl leading-[1.08] font-extrabold text-white uppercase [animation-delay:200ms] sm:text-5xl lg:text-6xl">
          {title}
        </h1>
        {intro && (
          <p className="mt-6 max-w-2xl animate-fade-up text-lg leading-relaxed text-silver-300 [animation-delay:300ms]">{intro}</p>
        )}
      </div>
      <div className="absolute bottom-0 left-0 h-1.5 w-40 bg-yellow-brand sm:w-64" aria-hidden />
    </section>
  )
}
