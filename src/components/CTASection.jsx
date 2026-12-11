import { Link } from 'react-router-dom'
import { ArrowRight, Phone } from 'lucide-react'
import Reveal from './Reveal'
import { photos, imgSrc } from '../data/images'
import { site, telLink } from '../config/site'

export default function CTASection({
  title = "Have an Excavation Project? Let's Get the Work Started.",
  text = 'Tell us about your site and the work you need. Our team will get back to you to discuss your project.',
  button = 'Request a Quote',
}) {
  return (
    <section className="relative isolate overflow-hidden bg-charcoal-950 py-20 sm:py-28">
      <img
        src={imgSrc(photos.excavatorNight, 1800)}
        alt=""
        aria-hidden
        loading="lazy"
        className="absolute inset-0 -z-20 h-full w-full object-cover opacity-40"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-charcoal-950 via-charcoal-950/85 to-charcoal-950/40" />
      <div className="hazard absolute inset-x-0 top-0 h-2" aria-hidden />
      <div className="container-x">
        <Reveal className="max-w-3xl">
          <p className="eyebrow">Discuss Your Project</p>
          <h2 className="mt-5 text-3xl leading-tight font-extrabold text-white uppercase sm:text-5xl">
            {title.split(/(?<=[.?!])\s+/).map((part, i) => (
              <span key={i} className={i === 1 ? 'text-gold-gradient block' : 'block'}>
                {part}
              </span>
            ))}
          </h2>
          <p className="mt-6 max-w-xl text-lg text-silver-300">{text}</p>
          <div className="mt-9 flex flex-wrap gap-4">
            <Link to="/contact#enquiry" className="btn-primary">
              {button} <ArrowRight size={16} />
            </Link>
            <a href={telLink()} className="btn-outline-light">
              <Phone size={16} /> {site.phones[0].display}
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
