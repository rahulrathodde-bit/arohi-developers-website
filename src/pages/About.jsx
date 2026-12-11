import { Link } from 'react-router-dom'
import { ArrowRight, Eye, Handshake, Mail, Phone, ShieldCheck, Target, Users, Wrench } from 'lucide-react'
import Seo from '../components/Seo'
import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import CTASection from '../components/CTASection'
import { photos, imgSrc, imgSrcSet } from '../data/images'
import { site, telLink, waLink } from '../config/site'
import { WhatsAppIcon } from '../components/Icons'

const values = [
  {
    icon: Wrench,
    title: 'Experience & Expertise',
    text: `Our ${site.yearsOfExperience} years in earthmoving have given us practical, on-ground knowledge of excavation, levelling and site preparation across different soil types and site conditions.`,
  },
  {
    icon: ShieldCheck,
    title: 'Commitment to Quality',
    text: 'We dig to the right depth, level to the right finish and leave the site ready for the next stage, because good construction starts with good groundwork.',
  },
  {
    icon: Users,
    title: 'Professional Approach',
    text: 'Experienced operators, well-maintained machines, safe working practices and clear communication with your site engineers and supervisors.',
  },
  {
    icon: Handshake,
    title: 'Customer Relationships',
    text: 'We value long-term relationships with builders, contractors and landowners, built on honest advice, fair dealing and dependable service.',
  },
]

export default function About() {
  return (
    <>
      <Seo
        title="About Us – 24 Years in Earthmoving"
        description="Learn about Arohi Developers, a Pune-based earthmoving and JCB services company with 24 years of experience in excavation, land development and site preparation."
        path="/about"
      />
      <PageHero
        crumb="About Us"
        eyebrow="About Arohi Developers"
        title="Experience, Reliability & Excellence in Earthmoving."
        intro={`A Pune-based earthmoving company with ${site.yearsOfExperience} years of experience in JCB, excavation and site development work.`}
        image={photos.backhoeField}
      />

      {/* Background */}
      <section className="py-20 sm:py-28">
        <div className="container-x grid items-center gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <SectionHeading align="left" eyebrow="Our Story" title={<>{site.yearsOfExperience} Years of Moving Earth in <span className="text-gold-600">Pune</span></>} />
            <Reveal className="mt-6 space-y-5 text-[1.05rem] leading-relaxed text-charcoal-600">
              <p>
                Arohi Developers is an established earthmoving company based in Pune, Maharashtra. For {site.yearsOfExperience} years we have
                provided professional earthmoving, JCB machinery, excavation, land clearing, site preparation and construction support services.
              </p>
              <p>
                Over these years our work has covered foundation excavation, trenching, earth cutting and filling, plot levelling and the
                clearing and development of land for construction. Every job, large or small, is handled with the same focus on safe operation,
                accurate work and timely completion.
              </p>
              <p>
                Our aim is simple: to be the earthmoving partner that builders, contractors and landowners in Pune can call with confidence.
              </p>
            </Reveal>
          </div>
          <Reveal className="relative lg:col-span-6">
            <div className="grid grid-cols-2 gap-4">
              <img
                src={imgSrc(photos.excavatorYellow, 700, 900)}
                srcSet={imgSrcSet(photos.excavatorYellow, [400, 700])}
                sizes="(min-width:1024px) 25vw, 50vw"
                alt="Yellow excavator at a site prepared for construction"
                loading="lazy"
                width="700"
                height="900"
                className="aspect-[7/9] w-full rounded-2xl object-cover"
              />
              <div className="flex flex-col gap-4 pt-12">
                <img
                  src={imgSrc(photos.backhoeDigging, 700, 560)}
                  alt="JCB backhoe loader digging"
                  loading="lazy"
                  width="700"
                  height="560"
                  className="aspect-[5/4] w-full rounded-2xl object-cover"
                />
                <div className="rounded-2xl bg-charcoal-900 p-6 text-center">
                  <span className="text-gold-gradient block font-display text-5xl font-black">{site.yearsOfExperience}+</span>
                  <span className="mt-2 block text-xs font-bold tracking-[0.2em] text-silver-200 uppercase">Years of Experience</span>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Values */}
      <section className="bg-silver-50 py-20 sm:py-28">
        <div className="container-x">
          <SectionHeading eyebrow="What Defines Us" title="How We Work" intro="The principles behind every site we work on." />
          <div className="mt-14 grid gap-6 sm:grid-cols-2">
            {values.map(({ icon: Icon, title, text }, i) => (
              <Reveal key={title} delay={(i % 2) * 100}>
                <article className="group card-lift flex h-full gap-6 rounded-2xl bg-white p-8 ring-1 ring-charcoal-900/8 sm:p-10">
                  <span className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl bg-charcoal-900 text-yellow-brand transition-transform duration-500 group-hover:-rotate-6">
                    <Icon size={28} />
                  </span>
                  <div>
                    <h3 className="text-xl font-extrabold text-charcoal-900">{title}</h3>
                    <p className="mt-3 leading-relaxed text-charcoal-600">{text}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Mission & vision */}
      <section className="relative isolate overflow-hidden bg-charcoal-900 py-20 sm:py-28">
        <img src={imgSrc(photos.aerialEarthworks, 1600)} alt="" aria-hidden loading="lazy" className="absolute inset-0 -z-10 h-full w-full object-cover opacity-15" />
        <div className="container-x grid gap-6 lg:grid-cols-2">
          {[
            {
              icon: Target,
              label: 'Our Mission',
              text: 'To provide dependable, safe and high-quality earthmoving and excavation services that help our clients build on strong, well-prepared ground, on time and with complete transparency.',
            },
            {
              icon: Eye,
              label: 'Our Vision',
              text: 'To be recognised as one of the most trusted earthmoving and JCB service partners in Pune, known for reliability, professional operation and long-lasting customer relationships.',
            },
          ].map(({ icon: Icon, label, text }, i) => (
            <Reveal key={label} delay={i * 120}>
              <article className="h-full rounded-2xl border border-white/10 bg-charcoal-950/70 p-8 backdrop-blur sm:p-12">
                <Icon size={40} className="text-yellow-brand" />
                <h2 className="mt-6 text-2xl font-extrabold text-white uppercase sm:text-3xl">{label}</h2>
                <p className="mt-4 text-lg leading-relaxed text-silver-300">{text}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Founder */}
      <section className="py-20 sm:py-28">
        <div className="container-x">
          <Reveal className="grid overflow-hidden rounded-3xl bg-white shadow-[0_40px_80px_-40px_rgba(23,25,28,0.45)] ring-1 ring-charcoal-900/8 md:grid-cols-5">
            <div className="relative min-h-96 overflow-hidden bg-charcoal-900 md:col-span-2">
              <img
                src={site.founder.photo}
                alt={`${site.founder.name}, ${site.founder.title} of ${site.name}`}
                width="900"
                height="900"
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover object-top"
              />
              <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-charcoal-950/70 to-transparent" />
              <div className="hazard absolute inset-x-0 bottom-0 h-2" aria-hidden />
            </div>
            <div className="p-8 sm:p-12 md:col-span-3">
              <p className="eyebrow">Meet the Founder</p>
              <h2 className="mt-4 text-3xl font-extrabold text-charcoal-900 uppercase sm:text-4xl">{site.founder.name}</h2>
              <p className="mt-2 font-display text-sm font-semibold tracking-wider text-gold-600 uppercase">
                {site.founder.title}, {site.name}
              </p>
              <p className="mt-1 text-sm font-medium text-charcoal-400">{site.founder.roles}</p>
              <p className="mt-5 leading-relaxed text-charcoal-600">
                {site.founder.name} is an entrepreneur and businessman, and the founder of {site.name}. He leads the company&apos;s
                earthmoving, JCB and excavation work in Pune.
              </p>
              <p className="mt-3 leading-relaxed text-charcoal-600">You can speak to {site.founder.name.split(' ')[0]} directly about your project.</p>
              <div className="mt-7 grid gap-3 sm:grid-cols-2">
                {site.phones.map((p) => (
                  <a key={p.number} href={telLink(p.number)} className="flex items-center gap-3 rounded-lg border border-charcoal-900/10 px-4 py-3 font-semibold text-charcoal-900 transition-colors hover:border-gold-500 hover:text-gold-600">
                    <Phone size={18} className="text-gold-500" /> {p.display}
                  </a>
                ))}
                <a href={`mailto:${site.email}`} className="flex items-center gap-3 rounded-lg border border-charcoal-900/10 px-4 py-3 font-semibold break-all text-charcoal-900 transition-colors hover:border-gold-500 hover:text-gold-600 sm:col-span-2">
                  <Mail size={18} className="shrink-0 text-gold-500" /> {site.email}
                </a>
              </div>
              <div className="mt-7 flex flex-wrap gap-3">
                <a href={waLink()} target="_blank" rel="noopener noreferrer" className="btn-whatsapp">
                  <WhatsAppIcon size={18} /> WhatsApp
                </a>
                <Link to="/contact#enquiry" className="btn-dark">
                  Contact Our Team <ArrowRight size={16} />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <CTASection />
    </>
  )
}
