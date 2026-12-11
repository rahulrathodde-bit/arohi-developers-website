import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import Seo from '../components/Seo'

export default function NotFound() {
  return (
    <section className="grid min-h-[80vh] place-items-center bg-charcoal-950 px-5 pt-28 text-center">
      <Seo title="Page Not Found" description="The page you are looking for could not be found." noindex />
      <div>
        <p className="text-gold-gradient font-display text-8xl font-black">404</p>
        <h1 className="mt-4 text-3xl font-extrabold text-white uppercase">This ground hasn't been dug yet</h1>
        <p className="mt-3 text-silver-300">The page you are looking for does not exist or has moved.</p>
        <Link to="/" className="btn-primary mt-8">
          Back to Home <ArrowRight size={16} />
        </Link>
      </div>
    </section>
  )
}
