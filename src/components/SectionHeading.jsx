import Reveal from './Reveal'

export default function SectionHeading({ eyebrow, title, intro, align = 'center', dark = false, as: H = 'h2' }) {
  const center = align === 'center'
  return (
    <Reveal className={`${center ? 'mx-auto text-center' : ''} max-w-3xl`}>
      {eyebrow && <p className={`eyebrow ${center ? 'justify-center' : ''}`}>{eyebrow}</p>}
      <H
        className={`mt-4 text-3xl leading-tight font-extrabold tracking-tight uppercase sm:text-4xl lg:text-[2.75rem] ${
          dark ? 'text-white' : 'text-charcoal-900'
        }`}
      >
        {title}
      </H>
      {intro && (
        <p className={`mt-5 text-base leading-relaxed sm:text-lg ${dark ? 'text-silver-300' : 'text-charcoal-600'}`}>{intro}</p>
      )}
    </Reveal>
  )
}
