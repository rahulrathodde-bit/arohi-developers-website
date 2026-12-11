import { Building2, Clock, Mail, MapPin, Navigation, Phone, UserRound } from 'lucide-react'
import Seo from '../components/Seo'
import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import ContactForm from '../components/ContactForm'
import SocialLinks from '../components/SocialLinks'
import { WhatsAppIcon } from '../components/Icons'
import { photos } from '../data/images'
import { site, fullAddress, telLink, waLink, mapEmbedUrl, mapLink } from '../config/site'

function InfoRow({ icon: Icon, label, children }) {
  return (
    <div className="flex gap-4">
      <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-yellow-brand/15 text-gold-500">
        <Icon size={22} />
      </span>
      <div className="min-w-0">
        <p className="text-[0.7rem] font-bold tracking-[0.22em] text-charcoal-400 uppercase">{label}</p>
        <div className="mt-1 text-[0.98rem] text-white">{children}</div>
      </div>
    </div>
  )
}

export default function Contact() {
  return (
    <>
      <Seo
        title="Contact Us – JCB & Earthmoving Services in Pune"
        description="Contact Arohi Developers, Sinhgad Road, Pune for JCB, excavation and earthmoving services. Call or WhatsApp 9503740266 / 9689758709 or email snnaik8522@gmail.com."
        path="/contact"
      />
      <PageHero
        crumb="Contact Us"
        eyebrow="Contact Our Team"
        title="Let's Discuss Your Project"
        intro="Call, WhatsApp or send us an enquiry. Share your site location and the work you need, and we will get back to you."
        image={photos.excavatorSite}
      />

      <section className="bg-silver-50 py-20 sm:py-28">
        <div className="container-x grid gap-8 lg:grid-cols-12">
          {/* Details */}
          <Reveal className="lg:col-span-5">
            <div className="relative h-full overflow-hidden rounded-2xl bg-charcoal-900 p-8 sm:p-10">
              <div className="grain absolute inset-0" aria-hidden />
              <div className="relative">
                <img src="/brand/logo-horizontal.webp" alt={`${site.name} logo`} width="720" height="130" className="h-12 w-auto" loading="lazy" />
                <div className="mt-10 space-y-7">
                  <InfoRow icon={Building2} label="Company">
                    <span className="font-semibold">{site.name}</span>
                  </InfoRow>
                  <InfoRow icon={UserRound} label="Founder">
                    <span className="font-semibold">{site.founder.name}</span>
                    <span className="block text-sm text-silver-300">{site.founder.roles}</span>
                  </InfoRow>
                  <InfoRow icon={MapPin} label="Office Address">
                    <address className="not-italic leading-relaxed text-silver-200">{fullAddress}</address>
                  </InfoRow>
                  <InfoRow icon={Phone} label="Phone">
                    <ul className="space-y-1">
                      {site.phones.map((p) => (
                        <li key={p.number}>
                          <a href={telLink(p.number)} className="font-semibold hover:text-yellow-brand">
                            {p.display}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </InfoRow>
                  <InfoRow icon={WhatsAppIcon} label="WhatsApp">
                    <ul className="space-y-1">
                      {site.whatsapp.map((p) => (
                        <li key={p.number}>
                          <a href={waLink(undefined, p.number)} target="_blank" rel="noopener noreferrer" className="font-semibold hover:text-yellow-brand">
                            {p.display}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </InfoRow>
                  <InfoRow icon={Mail} label="Email">
                    <a href={`mailto:${site.email}`} className="font-semibold break-all hover:text-yellow-brand">
                      {site.email}
                    </a>
                  </InfoRow>
                  {site.hours && (
                    <InfoRow icon={Clock} label="Working Hours">
                      {site.hours}
                    </InfoRow>
                  )}
                </div>
                <div className="mt-10 grid gap-3 sm:grid-cols-2">
                  {site.whatsapp.map((p, i) => (
                    <a key={p.number} href={waLink(undefined, p.number)} target="_blank" rel="noopener noreferrer" className="btn-whatsapp !px-4">
                      <WhatsAppIcon size={18} /> WhatsApp {i + 1}
                    </a>
                  ))}
                </div>
                <SocialLinks className="mt-8" />
              </div>
            </div>
          </Reveal>

          {/* Form */}
          <div id="enquiry" className="scroll-mt-28 lg:col-span-7">
            <Reveal>
              <ContactForm />
            </Reveal>
          </div>
        </div>
      </section>

      {/* Map */}
      <section aria-labelledby="map-heading" className="relative bg-white">
        <div className="container-x flex flex-col items-start justify-between gap-4 py-10 sm:flex-row sm:items-center">
          <div>
            <h2 id="map-heading" className="text-2xl font-extrabold text-charcoal-900 uppercase">Find Our Office</h2>
            <p className="mt-1 text-charcoal-600">{fullAddress}</p>
          </div>
          <a href={mapLink} target="_blank" rel="noopener noreferrer" className="btn-dark shrink-0">
            <Navigation size={16} /> Get Directions
          </a>
        </div>
        <iframe
          title={`Map showing ${site.name} office location`}
          src={mapEmbedUrl}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="block h-[420px] w-full border-0 grayscale-[35%]"
          allowFullScreen
        />
      </section>
    </>
  )
}
