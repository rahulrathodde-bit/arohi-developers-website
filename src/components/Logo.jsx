import { Link } from 'react-router-dom'
import { site } from '../config/site'

export default function Logo({ variant = 'header', className = '' }) {
  if (variant === 'stacked') {
    return (
      <Link to="/" aria-label={`${site.name} – home`} className={`inline-block ${className}`}>
        <img src="/brand/logo.webp" alt={`${site.name} – Earth Movers logo`} width="640" height="457" className="h-auto w-full" loading="lazy" />
      </Link>
    )
  }
  if (variant === 'horizontal') {
    return (
      <Link to="/" aria-label={`${site.name} – home`} className={`inline-flex shrink-0 items-center ${className}`}>
        <img src="/brand/logo-horizontal.webp" alt={`${site.name} – Earth Movers logo`} width="720" height="130" className="h-full w-auto" />
      </Link>
    )
  }
  // 'header': the full logo, sized by height
  return (
    <Link to="/" aria-label={`${site.name} – home`} className={`inline-flex shrink-0 items-center ${className}`}>
      <img src="/brand/logo.webp" alt={`${site.name} – Earth Movers logo`} width="640" height="457" className="h-full w-auto" />
    </Link>
  )
}
