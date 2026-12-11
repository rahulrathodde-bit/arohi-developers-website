import { Info } from 'lucide-react'
import Seo from '../components/Seo'
import PageHero from '../components/PageHero'
import SectionHeading from '../components/SectionHeading'
import MachineryCard from '../components/MachineryCard'
import CTASection from '../components/CTASection'
import Reveal from '../components/Reveal'
import { machinery } from '../data/machinery'
import { photos } from '../data/images'
import { telLink, site } from '../config/site'

export default function Machinery() {
  return (
    <>
      <Seo
        title="Our Machinery – JCB Backhoe Loaders & Earthmoving Equipment"
        description="JCB backhoe loaders, excavation machinery and earthmoving equipment operated by Arohi Developers for excavation and site work in Pune."
        path="/machinery"
      />
      <PageHero
        crumb="Machinery"
        eyebrow="Our Machinery"
        title="JCB & Earthmoving Equipment"
        intro="Reliable machines, operated by experienced hands, for excavation, earthmoving and construction site work."
        image={photos.backhoeNight}
      />
      <section className="bg-charcoal-950 py-20 sm:py-28">
        <div className="container-x">
          <SectionHeading
            dark
            eyebrow="Equipment Showcase"
            title="Machines Ready for Your Site"
            intro="Contact us with your site details and the work required. We will suggest the right machine for the job and confirm availability."
          />
          <div className="mt-14 grid gap-8 md:grid-cols-2">
            {machinery.map((m, i) => (
              <MachineryCard key={m.id} machine={m} index={i % 2} />
            ))}
          </div>
          <Reveal className="mx-auto mt-12 flex max-w-3xl items-start gap-3 rounded-xl border border-white/10 bg-charcoal-900 p-5 text-sm text-silver-300">
            <Info size={18} className="mt-0.5 shrink-0 text-yellow-brand" />
            <p>
              For machine models, availability and pricing, please call{' '}
              <a href={telLink()} className="font-semibold text-yellow-brand hover:underline">
                {site.phones[0].display}
              </a>{' '}
              or send an enquiry.
            </p>
          </Reveal>
        </div>
      </section>
      <CTASection title="Need a Machine on Site? Book Your JCB Service." button="Book Your JCB Service" />
    </>
  )
}
