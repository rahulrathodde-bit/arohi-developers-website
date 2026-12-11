import Seo from '../components/Seo'
import PageHero from '../components/PageHero'
import ServiceDetail from '../components/ServiceDetail'
import CTASection from '../components/CTASection'
import { serviceCategories } from '../data/services'
import { serviceIcons } from '../components/serviceIcons'
import { photos } from '../data/images'

export default function Services() {
  return (
    <>
      <Seo
        title="JCB, Earthmoving & Excavation Services in Pune"
        description="JCB excavation, foundation excavation, trenching, earth cutting, land clearing, site levelling, earthmoving and site development services in Pune by Arohi Developers."
        path="/services"
      />
      <PageHero
        crumb="Services"
        eyebrow="Our Services"
        title="JCB, Earthmoving & Excavation Services in Pune"
        intro="Complete groundwork support for construction projects: excavation, earthmoving, land clearing, levelling and site development."
        image={photos.excavatorLoadingTruck}
      />

      {/* jump nav */}
      <nav aria-label="Service categories" className="sticky top-16 z-30 border-b border-charcoal-900/8 bg-white/95 backdrop-blur">
        <ul className="container-x flex gap-2 overflow-x-auto py-3">
          {serviceCategories.map((s) => {
            const Icon = serviceIcons[s.icon]
            return (
              <li key={s.id} className="shrink-0">
                <a href={`#${s.id}`} className="inline-flex items-center gap-2 rounded-full bg-silver-100 px-4 py-2 font-display text-xs font-bold tracking-wider text-charcoal-800 uppercase transition-colors hover:bg-yellow-brand">
                  <Icon size={15} /> {s.title}
                </a>
              </li>
            )
          })}
        </ul>
      </nav>

      {serviceCategories.map((s, i) => (
        <ServiceDetail key={s.id} service={s} index={i} />
      ))}

      <CTASection title="Need Excavation or JCB Work? Request an Excavation Quote." button="Request an Excavation Quote" />
    </>
  )
}
