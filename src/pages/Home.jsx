import { Link } from 'react-router-dom'
import {
  ArrowRight,
  Award,
  BadgeCheck,
  CalendarClock,
  ChevronDown,
  Cog,
  HardHat,
  Handshake,
  MapPin,
  Phone,
  ShieldCheck,
  Users,
} from 'lucide-react'
import Seo from '../components/Seo'
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import ServiceCard from '../components/ServiceCard'
import MachineryCard from '../components/MachineryCard'
import ProjectGallery from '../components/ProjectGallery'
import Testimonials from '../components/Testimonials'
import CTASection from '../components/CTASection'
import { serviceCategories } from '../data/services'
import { machinery } from '../data/machinery'
import { projects } from '../data/projects'
import { photos, imgSrc, imgSrcSet } from '../data/images'
import { site, telLink, waLink } from '../config/site'
import { WhatsAppIcon } from '../components/Icons'

const highlights = [
  { icon: Award, big: `${site.yearsOfExperience}+`, label: 'Years of Experience' },
  { icon: HardHat, big: 'Professional', label: 'Earthmoving Services' },
  { icon: Cog, big: 'Reliable', label: 'Machinery Operations' },
  { icon: MapPin, big: 'Pune-Based', label: 'Service Provider' },
]

const reasons = [
  { icon: Award, title: `${site.yearsOfExperience} Years of Industry Experience`, text: 'Over two decades of hands-on earthmoving and excavation work in and around Pune.' },
  { icon: Cog, title: 'Professional Machinery Operations', text: 'Well-maintained JCB and earthmoving machines run by experienced operators.' },
  { icon: ShieldCheck, title: 'Reliable Project Support', text: 'Dependable machinery and manpower support from site preparation to completion.' },
  { icon: BadgeCheck, title: 'Quality-Focused Work', text: 'Accurate digging, clean levelling and careful work that sets up the next stage of construction.' },
  { icon: CalendarClock, title: 'Timely Project Execution', text: 'We plan the work around your schedule and keep your site moving.' },
  { icon: Users, title: 'Customer-Focused Service', text: 'Clear communication, honest advice and direct access to our team.' },
]

export default function Home() {
  return (
    <>
      <Seo
        description="Arohi Developers – trusted JCB, earthmoving and excavation services in Pune with 24 years of experience. Foundation excavation, land development, site levelling and more. Call 9503740266."
        path="/"
      />

      {/* ───────── HERO ───────── */}
      <section className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-charcoal-950">
        {/* Photo (mirrored so the machine sits on the right, away from the headline) */}
        <div className="absolute inset-0 -z-30 overflow-hidden">
          <img
            src={imgSrc(photos.hero, 1920, 1200)}
            srcSet={imgSrcSet(photos.hero, [800, 1280, 1920, 2400])}
            sizes="100vw"
            alt="Excavator silhouetted against a golden sunset at a construction site"
            fetchPriority="high"
            className="h-full w-full -scale-x-100 animate-ken-burns object-cover object-[center_70%]"
          />
        </div>
        {/* Cinematic grading */}
        <div className="absolute inset-0 -z-20 bg-gradient-to-r from-charcoal-950 via-charcoal-950/60 to-transparent" />
        <div className="absolute inset-0 -z-20 bg-gradient-to-t from-charcoal-950 via-transparent to-charcoal-950/60" />
        <div className="absolute -right-40 top-1/4 -z-10 h-[38rem] w-[38rem] rounded-full bg-yellow-brand/15 blur-[120px]" aria-hidden />
        <div className="grain absolute inset-0 -z-10 opacity-70" aria-hidden />
        {/* Fine frame lines */}
        <div className="pointer-events-none absolute inset-y-0 left-[max(1.25rem,calc((100vw-80rem)/2+2rem))] hidden w-px bg-gradient-to-b from-transparent via-gold-500/30 to-transparent xl:block" aria-hidden />

        <div className="container-x relative flex flex-1 items-center pt-36 pb-16 sm:pt-44">
          <div className="max-w-5xl xl:pl-10">
            <p className="inline-flex animate-fade-up items-center gap-3 rounded-full border border-gold-500/30 bg-charcoal-950/40 px-4 py-2 text-[0.7rem] font-bold tracking-[0.28em] text-gold-300 uppercase backdrop-blur-md">
              <span className="h-1.5 w-1.5 rounded-full bg-yellow-brand shadow-[0_0_10px_2px_rgba(244,179,35,0.8)]" />
              Earthmoving &amp; JCB Services · Pune
            </p>
            <h1 className="mt-8 animate-fade-up font-display text-[2.5rem] leading-[1.04] font-black tracking-tight uppercase [animation-delay:120ms] sm:text-6xl lg:text-[4.1rem] xl:text-[4.5rem]">
              <span className="text-silver-gradient block">Powering Progress.</span>
              <span className="text-gold-gradient block drop-shadow-[0_4px_30px_rgba(244,179,35,0.25)]">Moving Earth.</span>
              <span className="text-silver-gradient block">Building the Future.</span>
            </h1>
            <div className="mt-8 flex animate-fade-up items-start gap-5 [animation-delay:240ms]">
              <span className="mt-3 hidden h-px w-14 shrink-0 bg-gold-500 sm:block" aria-hidden />
              <p className="max-w-xl text-lg leading-relaxed text-silver-200 sm:text-xl">
                Your Trusted Earthmoving &amp; JCB Service Partner in Pune. Delivering dependable machinery and excavation solutions backed by{' '}
                {site.yearsOfExperience} years of experience.
              </p>
            </div>
            <div className="mt-10 flex animate-fade-up flex-col gap-3 [animation-delay:360ms] sm:flex-row sm:flex-wrap sm:gap-4">
              <Link to="/services" className="btn-primary !px-7 !py-4">
                Explore Our Services <ArrowRight size={16} />
              </Link>
              <Link to="/contact#enquiry" className="btn-outline-light !px-7 !py-4">
                Get a Free Quote
              </Link>
              <Link to="/contact" className="btn-outline-light !px-7 !py-4">
                <Phone size={16} /> Contact Us
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom glass bar */}
        <div className="container-x relative pb-28 md:pb-24">
          <div className="grid animate-fade-up grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 backdrop-blur-xl [animation-delay:520ms] lg:grid-cols-4">
            {serviceCategories.map((svc, i) => (
              <Link
                key={svc.id}
                to={`/services#${svc.id}`}
                className="group flex min-w-0 items-center justify-between gap-2 bg-charcoal-950/55 px-4 py-4 sm:gap-3 sm:px-5 sm:py-5 transition-colors duration-300 hover:bg-charcoal-900/85 sm:px-7"
              >
                <span>
                  <span className="block font-display text-[0.65rem] font-bold tracking-[0.25em] text-gold-400">0{i + 1}</span>
                  <span className="mt-1 block font-display text-xs font-bold tracking-wide text-white uppercase sm:text-sm xl:text-base">{svc.title}</span>
                </span>
                <ArrowRight size={18} className="shrink-0 text-gold-500 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            ))}
          </div>
        </div>

        <a href="#highlights" aria-label="Scroll to next section" className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[0.65rem] font-bold tracking-[0.3em] text-silver-300 uppercase hover:text-yellow-brand md:flex">
          Scroll <ChevronDown size={18} className="animate-bounce" />
        </a>
      </section>

      {/* ───────── HIGHLIGHTS ───────── */}
      <section id="highlights" className="relative z-10 scroll-mt-24 pt-20 sm:pt-24">
        <div className="container-x">
          <ul className="grid overflow-hidden rounded-2xl bg-white shadow-[0_40px_80px_-30px_rgba(23,25,28,0.45)] ring-1 ring-charcoal-900/5 sm:grid-cols-2 lg:grid-cols-4">
            {highlights.map(({ icon: Icon, big, label }, i) => (
              <Reveal
                as="li"
                key={label}
                delay={i * 100}
                className={`group relative flex items-center gap-5 p-7 transition-colors duration-500 hover:bg-charcoal-900 sm:p-8 ${
                  i > 0 ? 'border-t border-charcoal-900/8 sm:border-t-0' : ''
                } ${i % 2 === 1 ? 'sm:border-l sm:border-charcoal-900/8' : ''} ${i === 2 ? 'sm:border-t lg:border-t-0 lg:border-l' : ''} ${i === 3 ? 'sm:border-t lg:border-t-0' : ''}`}
              >
                <span className="grid h-14 w-14 shrink-0 place-items-center rounded-xl bg-yellow-brand/15 text-gold-600 transition-colors duration-500 group-hover:bg-yellow-brand group-hover:text-charcoal-900">
                  <Icon size={26} />
                </span>
                <div>
                  <p className="font-display text-2xl leading-none font-black text-charcoal-900 transition-colors duration-500 group-hover:text-yellow-brand">{big}</p>
                  <p className="mt-1.5 text-sm font-medium text-charcoal-600 transition-colors duration-500 group-hover:text-silver-300">{label}</p>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* ───────── ABOUT INTRO ───────── */}
      <section className="py-20 sm:py-28">
        <div className="container-x grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <Reveal className="relative mx-auto w-full max-w-md lg:max-w-none">
            <div className="relative overflow-hidden rounded-2xl bg-charcoal-900">
              <img
                src={site.founder.photo}
                alt={`${site.founder.name}, ${site.founder.title} of ${site.name}`}
                loading="lazy"
                width="900"
                height="990"
                className="aspect-[10/11] w-full object-cover object-top"
              />
              <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-charcoal-950/80 to-transparent" />
            </div>
            <div className="absolute -bottom-8 -left-3 rounded-xl bg-charcoal-900 px-6 py-5 shadow-2xl sm:-left-8">
              <span className="block font-display text-2xl leading-none font-extrabold text-white uppercase">{site.founder.name}</span>
              <span className="mt-2 block text-xs font-bold tracking-[0.2em] text-gold-400 uppercase">
                {site.founder.title}, {site.name}
              </span>
            </div>
            <div className="hazard absolute top-0 right-0 h-2 w-32 rounded-tr-2xl" aria-hidden />
          </Reveal>

          <div>
            <SectionHeading
              align="left"
              eyebrow="About Arohi Developers"
              title={<>An Established Name in <span className="text-gold-600">Earthmoving</span> in Pune</>}
            />
            <Reveal className="mt-6 space-y-4 text-[1.05rem] leading-relaxed text-charcoal-600">
              <p>
                Arohi Developers is an established earthmoving company based in Pune, providing professional earthmoving, JCB machinery,
                excavation, land clearing, site preparation and construction support services.
              </p>
              <p>
                With {site.yearsOfExperience} years of industry experience, we focus on reliable service, quality work, professional machinery
                operations and customer satisfaction on every site we work on.
              </p>
            </Reveal>
            <Reveal as="ul" className="mt-8 grid gap-3 sm:grid-cols-2">
              {['JCB & excavation works', 'Land clearing & levelling', 'Foundation excavation', 'Site development'].map((t) => (
                <li key={t} className="flex items-center gap-3 font-display text-sm font-semibold text-charcoal-900">
                  <BadgeCheck size={20} className="text-gold-500" /> {t}
                </li>
              ))}
            </Reveal>
            <Reveal className="mt-10 flex flex-wrap gap-4">
              <Link to="/about" className="btn-dark">
                More About Us <ArrowRight size={16} />
              </Link>
              <Link to="/contact#enquiry" className="btn-outline-dark">
                Discuss Your Project
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ───────── SERVICES PREVIEW ───────── */}
      <section className="bg-silver-50 py-20 sm:py-28">
        <div className="container-x">
          <SectionHeading
            eyebrow="Our Services"
            title="Earthmoving, JCB & Excavation Services in Pune"
            intro="From foundation digging to complete site development, we provide the machinery and experience to get your ground ready for construction."
          />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {serviceCategories.map((s, i) => (
              <ServiceCard key={s.id} service={s} index={i} />
            ))}
          </div>
          <Reveal className="mt-12 text-center">
            <Link to="/services" className="btn-dark">
              View All Services <ArrowRight size={16} />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* ───────── WHY CHOOSE ───────── */}
      <section className="relative isolate overflow-hidden bg-charcoal-900 py-20 sm:py-28">
        <img src={imgSrc(photos.excavatorRocks, 1600)} alt="" aria-hidden loading="lazy" className="absolute inset-0 -z-20 h-full w-full object-cover opacity-15" />
        <div className="grain absolute inset-0 -z-10" aria-hidden />
        <div className="container-x">
          <div className="grid items-end gap-8 lg:grid-cols-2">
            <SectionHeading align="left" dark eyebrow="Why Choose Us" title={<>Why Choose <span className="text-gold-gradient">Arohi Developers?</span></>} />
            <Reveal>
              <p className="text-lg leading-relaxed text-silver-300 lg:text-right">
                Experience you can rely on, machines that are ready for work, and a team that keeps you informed from the first site visit to the
                last load.
              </p>
            </Reveal>
          </div>
          <ul className="mt-14 grid gap-px overflow-hidden rounded-2xl bg-white/8 sm:grid-cols-2 lg:grid-cols-3">
            {reasons.map(({ icon: Icon, title, text }, i) => (
              <Reveal as="li" key={title} delay={(i % 3) * 100} className="group relative bg-charcoal-900 p-8 transition-colors duration-500 hover:bg-charcoal-800 sm:p-10">
                <span className="font-display text-sm font-black text-gold-500/50">0{i + 1}</span>
                <span className="mt-4 grid h-14 w-14 place-items-center rounded-xl border border-gold-500/30 text-yellow-brand transition-all duration-500 group-hover:border-yellow-brand group-hover:bg-yellow-brand group-hover:text-charcoal-900">
                  <Icon size={26} />
                </span>
                <h3 className="mt-6 text-lg font-bold text-white">{title}</h3>
                <p className="mt-3 leading-relaxed text-silver-300">{text}</p>
                <span className="absolute bottom-0 left-0 h-0.5 w-0 bg-yellow-brand transition-all duration-500 group-hover:w-full" />
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* ───────── MACHINERY ───────── */}
      <section className="bg-charcoal-950 py-20 sm:py-28">
        <div className="container-x">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading align="left" dark eyebrow="Our Machinery" title="JCB & Earthmoving Equipment Ready for Your Site" />
            <Reveal>
              <Link to="/machinery" className="btn-outline-light shrink-0 whitespace-nowrap">
                View Machinery <ArrowRight size={16} />
              </Link>
            </Reveal>
          </div>
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {machinery.map((m, i) => (
              <MachineryCard key={m.id} machine={m} index={i} compact />
            ))}
          </div>
        </div>
      </section>

      {/* ───────── PROJECTS PREVIEW ───────── */}
      <section className="py-20 sm:py-28">
        <div className="container-x">
          <SectionHeading
            eyebrow="Our Work"
            title="Excavation & Earthmoving Work"
            intro="A look at the kind of excavation, foundation, land development and JCB work we carry out."
          />
          <div className="mt-4">
            <ProjectGallery projects={projects} limit={6} />
          </div>
          <Reveal className="mt-12 text-center">
            <Link to="/projects" className="btn-dark">
              View Project Gallery <ArrowRight size={16} />
            </Link>
          </Reveal>
        </div>
      </section>

      <Testimonials />

      {/* ───────── QUICK CONTACT STRIP ───────── */}
      <section className="bg-yellow-brand">
        <div className="container-x flex flex-col items-center justify-between gap-6 py-10 text-center md:flex-row md:text-left">
          <div className="flex items-center gap-4">
            <span className="hidden h-14 w-14 place-items-center rounded-full bg-charcoal-900 text-yellow-brand sm:grid">
              <Handshake size={26} />
            </span>
            <div>
              <p className="font-display text-xl font-black text-charcoal-900 uppercase sm:text-2xl">Book Your JCB Service Today</p>
              <p className="text-charcoal-800">Call or WhatsApp our team for availability and a quote.</p>
            </div>
          </div>
          <div className="flex flex-wrap justify-center gap-3">
            <a href={telLink()} className="btn-dark">
              <Phone size={16} /> {site.phones[0].display}
            </a>
            <a href={waLink()} target="_blank" rel="noopener noreferrer" className="btn bg-white text-charcoal-900 hover:-translate-y-0.5">
              <WhatsAppIcon size={18} className="text-[#25D366]" /> WhatsApp
            </a>
          </div>
        </div>
      </section>

      <CTASection />
    </>
  )
}
