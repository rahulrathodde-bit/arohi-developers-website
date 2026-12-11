import { site, waLink } from '../config/site'
import { FacebookIcon, InstagramIcon, LinkedinIcon, WhatsAppIcon, YoutubeIcon } from './Icons'

const ICONS = { facebook: FacebookIcon, instagram: InstagramIcon, youtube: YoutubeIcon, linkedin: LinkedinIcon }
const LABELS = { facebook: 'Facebook', instagram: 'Instagram', youtube: 'YouTube', linkedin: 'LinkedIn' }

/** Shows WhatsApp plus any social profiles filled in src/config/site.js */
export default function SocialLinks({ className = '' }) {
  const items = Object.entries(site.social).filter(([, url]) => Boolean(url))
  const cls =
    'grid h-10 w-10 place-items-center rounded-full border border-white/15 text-silver-200 transition-all duration-300 hover:-translate-y-0.5 hover:border-yellow-brand hover:bg-yellow-brand hover:text-charcoal-900'
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <a href={waLink()} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp" className={cls}>
        <WhatsAppIcon size={18} />
      </a>
      {items.map(([key, url]) => {
        const Icon = ICONS[key]
        return (
          <a key={key} href={url} target="_blank" rel="noopener noreferrer" aria-label={LABELS[key]} className={cls}>
            <Icon />
          </a>
        )
      })}
    </div>
  )
}
