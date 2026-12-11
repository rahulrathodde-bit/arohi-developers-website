import { Link } from 'react-router-dom'
import { ArrowRight, Bot, Globe2, Landmark, Leaf, LineChart, Briefcase, Users, CalendarDays, MapPin, MessagesSquare } from 'lucide-react'
import Seo from '../components/Seo'
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import { site } from '../config/site'

/* Edit the photo and its caption here. */
const photo = {
  src: '/images/davos-recognition.webp',
  alt: `${site.founder.name}, Founder of ${site.name}, receiving a recognition on stage`,
  caption: `${site.founder.name}, Founder of ${site.name}, receiving recognition on stage.`,
}

const facts = [
  { icon: CalendarDays, k: '19–23 January 2026', v: 'Annual Meeting dates' },
  { icon: MapPin, k: 'Davos-Klosters', v: 'Switzerland' },
  { icon: Users, k: 'Nearly 3,000', v: 'Leaders attending' },
  { icon: Globe2, k: '~130 countries', v: 'Represented' },
]

const topics = [
  { icon: Bot, title: 'Artificial intelligence' },
  { icon: LineChart, title: 'Global economic growth' },
  { icon: Briefcase, title: 'Investment' },
  { icon: Landmark, title: 'Geopolitical developments' },
  { icon: Leaf, title: 'Sustainability' },
  { icon: MessagesSquare, title: 'The future of business' },
]

export default function Davos() {
  return (
    <>
      <Seo
        title="World Economic Forum 2026 | Davos, Switzerland"
        description="World Economic Forum Annual Meeting 2026 in Davos-Klosters, Switzerland: 'A Spirit of Dialogue'. A global perspective, a commitment to progress and a vision for the future."
        path="/davos"
        image="/images/davos-recognition.webp"
      />

      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-charcoal-950 pt-36 pb-20 sm:pt-44 sm:pb-28">
        <div className="absolute inset-0 -z-20 bg-[radial-gradient(ellipse_at_top_right,rgba(213,164,59,0.22),transparent_55%),radial-gradient(ellipse_at_bottom_left,rgba(120,140,170,0.18),transparent_50%)]" />
        <div className="grain absolute inset-0 -z-10" aria-hidden />
        <div className="container-x grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <p className="inline-flex animate-fade-up items-center gap-3 rounded-full border border-gold-500/30 bg-charcoal-950/40 px-4 py-2 text-[0.7rem] font-bold tracking-[0.28em] text-gold-300 uppercase">
              <span className="h-1.5 w-1.5 rounded-full bg-yellow-brand shadow-[0_0_10px_2px_rgba(244,179,35,0.8)]" />
              Davos · Switzerland
            </p>
            <h1 className="mt-7 animate-fade-up text-4xl leading-[1.05] font-black uppercase [animation-delay:100ms] sm:text-5xl lg:text-6xl">
              <span className="text-silver-gradient block">World Economic</span>
              <span className="text-silver-gradient block">Forum 2026</span>
              <span className="text-gold-gradient mt-2 block text-2xl tracking-wide sm:text-3xl">Davos, Switzerland</span>
            </h1>
            <p className="mt-7 max-w-xl animate-fade-up text-lg leading-relaxed text-silver-200 [animation-delay:200ms]">
              The World Economic Forum Annual Meeting 2026, held from 19–23 January in Davos-Klosters, Switzerland, brought together nearly
              3,000 leaders from approximately 130 countries.
            </p>
          </div>
          <Reveal>
            <figure className="relative">
              <div className="absolute -inset-3 rounded-3xl border border-gold-500/25" aria-hidden />
              <img
                src={photo.src}
                alt={photo.alt}
                width="1536"
                height="1024"
                fetchPriority="high"
                className="relative aspect-[3/2] w-full rounded-2xl object-cover shadow-[0_40px_80px_-30px_rgba(0,0,0,0.8)]"
              />
              <figcaption className="relative mt-5 text-sm leading-relaxed text-silver-300">{photo.caption}</figcaption>
            </figure>
          </Reveal>
        </div>
        <div className="absolute bottom-0 left-0 h-1.5 w-40 bg-yellow-brand sm:w-64" aria-hidden />
      </section>

      {/* Facts */}
      <section className="relative z-10 -mt-10">
        <div className="container-x">
          <ul className="grid overflow-hidden rounded-2xl bg-white shadow-[0_40px_80px_-30px_rgba(23,25,28,0.45)] ring-1 ring-charcoal-900/5 sm:grid-cols-2 lg:grid-cols-4">
            {facts.map(({ icon: Icon, k, v }, i) => (
              <Reveal as="li" key={k} delay={i * 90} className="flex items-center gap-4 border-charcoal-900/8 p-6 sm:p-7 [&:not(:first-child)]:border-t sm:[&:nth-child(2)]:border-t-0 sm:[&:nth-child(even)]:border-l lg:border-t-0 lg:[&:not(:first-child)]:border-l">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-yellow-brand/15 text-gold-600">
                  <Icon size={22} />
                </span>
                <div>
                  <p className="font-display text-lg leading-tight font-black text-charcoal-900">{k}</p>
                  <p className="mt-1 text-sm text-charcoal-600">{v}</p>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* Theme */}
      <section className="py-20 sm:py-28">
        <div className="container-x grid gap-12 lg:grid-cols-2 lg:gap-20">
          <SectionHeading align="left" eyebrow="The 56th Annual Meeting" title={<>&ldquo;A Spirit of <span className="text-gold-600">Dialogue</span>&rdquo;</>} />
          <Reveal className="space-y-5 text-[1.05rem] leading-relaxed text-charcoal-600">
            <p>
              Under the theme <strong className="text-charcoal-900">&ldquo;A Spirit of Dialogue,&rdquo;</strong> the 56th Annual Meeting provided an
              international platform for discussions on economic transformation, technological innovation, global cooperation and sustainable
              development.
            </p>
            <p>
              The gathering highlighted the importance of collaboration between business leaders, policymakers, entrepreneurs and institutions in
              addressing some of the world&apos;s most significant challenges.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Key conversations */}
      <section className="bg-silver-50 py-20 sm:py-28">
        <div className="container-x">
          <SectionHeading eyebrow="Key Conversations" title="What Leaders Discussed" />
          <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {topics.map(({ icon: Icon, title }, i) => (
              <Reveal as="li" key={title} delay={(i % 3) * 90}>
                <div className="group card-lift flex items-center gap-5 rounded-2xl bg-white p-7 ring-1 ring-charcoal-900/8">
                  <span className="grid h-14 w-14 shrink-0 place-items-center rounded-xl bg-charcoal-900 text-yellow-brand transition-transform duration-500 group-hover:-rotate-6">
                    <Icon size={26} />
                  </span>
                  <h3 className="text-lg font-bold text-charcoal-900">{title}</h3>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* Closing statement */}
      <section className="relative isolate overflow-hidden bg-charcoal-950 py-20 sm:py-28">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,rgba(213,164,59,0.16),transparent_60%)]" />
        <div className="hazard absolute inset-x-0 top-0 h-2" aria-hidden />
        <div className="container-x text-center">
          <Reveal>
            <h2 className="mx-auto max-w-4xl text-3xl leading-tight font-extrabold uppercase sm:text-5xl">
              <span className="text-silver-gradient block">A Global Perspective.</span>
              <span className="text-gold-gradient block">A Commitment to Progress.</span>
              <span className="text-silver-gradient block">A Vision for the Future.</span>
            </h2>
            <Link to="/about" className="btn-primary mt-10">
              About {site.name} <ArrowRight size={16} />
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  )
}
