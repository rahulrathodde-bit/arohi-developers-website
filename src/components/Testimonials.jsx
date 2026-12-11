import { Quote } from 'lucide-react'
import { testimonials } from '../data/testimonials'
import SectionHeading from './SectionHeading'
import Reveal from './Reveal'

/** Renders only when genuine testimonials are added in src/data/testimonials.js */
export default function Testimonials() {
  if (!testimonials.length) return null
  return (
    <section className="bg-silver-50 py-20 sm:py-28">
      <div className="container-x">
        <SectionHeading eyebrow="Client Feedback" title="What Our Customers Say" />
        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((t, i) => (
            <Reveal key={t.name + i} delay={i * 90}>
              <figure className="card-lift h-full rounded-xl bg-white p-8 ring-1 ring-charcoal-900/8">
                <Quote size={34} className="text-gold-500" />
                <blockquote className="mt-4 leading-relaxed text-charcoal-700">“{t.quote}”</blockquote>
                <figcaption className="mt-6 border-t border-charcoal-900/10 pt-4">
                  <span className="block font-display font-bold text-charcoal-900">{t.name}</span>
                  {t.role && <span className="text-sm text-charcoal-400">{t.role}</span>}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
