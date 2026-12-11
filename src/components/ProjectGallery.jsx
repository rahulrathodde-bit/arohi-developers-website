import { useCallback, useEffect, useMemo, useState } from 'react'
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react'
import { imgSrc } from '../data/images'

/** Filterable photo gallery with a keyboard-accessible lightbox. */
export default function ProjectGallery({ projects, categories, limit }) {
  const [active, setActive] = useState('All')
  const [lightbox, setLightbox] = useState(null) // index into `visible`

  const visible = useMemo(() => {
    const list = active === 'All' ? projects : projects.filter((p) => p.category === active)
    return limit ? list.slice(0, limit) : list
  }, [active, projects, limit])

  const close = useCallback(() => setLightbox(null), [])
  const step = useCallback((d) => setLightbox((i) => (i === null ? i : (i + d + visible.length) % visible.length)), [visible.length])

  useEffect(() => {
    if (lightbox === null) return
    const onKey = (e) => {
      if (e.key === 'Escape') close()
      if (e.key === 'ArrowRight') step(1)
      if (e.key === 'ArrowLeft') step(-1)
    }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [lightbox, close, step])

  const current = lightbox !== null ? visible[lightbox] : null

  return (
    <div>
      {categories && (
        <div role="tablist" aria-label="Filter projects" className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-2 sm:mx-0 sm:flex-wrap sm:justify-center sm:px-0">
          {categories.map((c) => (
            <button
              key={c}
              role="tab"
              aria-selected={active === c}
              onClick={() => setActive(c)}
              className={`shrink-0 rounded-full px-5 py-2.5 font-display text-xs font-bold tracking-[0.14em] uppercase transition-all duration-300 ${
                active === c
                  ? 'bg-yellow-brand text-charcoal-900 shadow-[0_8px_20px_-8px_rgba(244,179,35,0.7)]'
                  : 'bg-charcoal-900/5 text-charcoal-700 hover:bg-charcoal-900 hover:text-white'
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      )}

      <ul className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
        {visible.map((p, i) => (
          <li key={p.title + p.image} className="animate-fade-up" style={{ animationDelay: `${(i % 6) * 60}ms` }}>
            <button
              type="button"
              onClick={() => setLightbox(i)}
              className="group relative block aspect-[4/3] w-full overflow-hidden rounded-xl bg-charcoal-900 text-left"
              aria-label={`View photo: ${p.title}`}
            >
              <img
                src={imgSrc(p.image, 700, 525)}
                alt={p.alt}
                loading="lazy"
                width="700"
                height="525"
                className="h-full w-full object-cover transition-all duration-700 ease-out group-hover:scale-110 group-hover:opacity-70"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950/90 via-charcoal-950/10 to-transparent opacity-90" />
              <div className="absolute inset-x-0 bottom-0 p-5">
                <p className="text-[0.68rem] font-bold tracking-[0.22em] text-yellow-brand uppercase">{p.category}</p>
                <p className="mt-1 font-display text-lg font-bold text-white">{p.title}</p>
              </div>
              <span className="absolute top-4 right-4 grid h-10 w-10 scale-75 place-items-center rounded-full bg-yellow-brand text-charcoal-900 opacity-0 transition-all duration-300 group-hover:scale-100 group-hover:opacity-100">
                <Expand size={18} />
              </span>
            </button>
          </li>
        ))}
      </ul>

      {current && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={current.title}
          className="fixed inset-0 z-[60] flex animate-[fade-up_0.3s_ease-out] items-center justify-center bg-charcoal-950/95 p-4 backdrop-blur-sm"
          onClick={close}
        >
          <button onClick={close} aria-label="Close" className="absolute top-4 right-4 grid h-12 w-12 place-items-center rounded-full bg-white/10 text-white hover:bg-yellow-brand hover:text-charcoal-900">
            <X size={24} />
          </button>
          <button
            onClick={(e) => (e.stopPropagation(), step(-1))}
            aria-label="Previous photo"
            className="absolute left-2 grid h-12 w-12 place-items-center rounded-full bg-white/10 text-white hover:bg-yellow-brand hover:text-charcoal-900 sm:left-6"
          >
            <ChevronLeft size={26} />
          </button>
          <figure className="max-h-full max-w-5xl" onClick={(e) => e.stopPropagation()}>
            <img src={imgSrc(current.image, 1600)} alt={current.alt} className="max-h-[78vh] w-auto rounded-lg object-contain" />
            <figcaption className="mt-4 text-center">
              <span className="text-xs font-bold tracking-[0.22em] text-yellow-brand uppercase">{current.category}</span>
              <span className="mt-1 block font-display text-lg font-bold text-white">{current.title}</span>
              <span className="mt-1 block text-xs text-silver-300">
                {lightbox + 1} / {visible.length}
              </span>
            </figcaption>
          </figure>
          <button
            onClick={(e) => (e.stopPropagation(), step(1))}
            aria-label="Next photo"
            className="absolute right-2 grid h-12 w-12 place-items-center rounded-full bg-white/10 text-white hover:bg-yellow-brand hover:text-charcoal-900 sm:right-6"
          >
            <ChevronRight size={26} />
          </button>
        </div>
      )}
    </div>
  )
}
