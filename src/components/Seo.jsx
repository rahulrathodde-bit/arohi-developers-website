import { useEffect } from 'react'
import { site } from '../config/site'

function setMeta(attr, key, content) {
  if (!content) return
  let el = document.head.querySelector(`meta[${attr}="${key}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
}

function setCanonical(href) {
  if (!href) return
  let el = document.head.querySelector('link[rel="canonical"]')
  if (!el) {
    el = document.createElement('link')
    el.setAttribute('rel', 'canonical')
    document.head.appendChild(el)
  }
  el.setAttribute('href', href)
}

/**
 * Per-page SEO: updates the document title, meta description, canonical URL
 * and Open Graph / Twitter tags. Defaults live in index.html.
 */
export default function Seo({ title, description, path = '/', image = '/og-image.jpg', noindex = false }) {
  useEffect(() => {
    const fullTitle = title ? `${title} | ${site.name}` : `${site.name} | JCB & Earthmoving Services in Pune`
    const base = (site.url || window.location.origin).replace(/\/$/, '')
    const url = `${base}${path}`
    document.title = fullTitle
    setMeta('name', 'description', description)
    setMeta('property', 'og:title', fullTitle)
    setMeta('property', 'og:description', description)
    setMeta('property', 'og:url', url)
    setMeta('property', 'og:image', `${base}${image}`)
    setMeta('name', 'twitter:title', fullTitle)
    setMeta('name', 'twitter:description', description)
    setMeta('name', 'twitter:image', `${base}${image}`)
    setCanonical(url)
    setMeta('name', 'robots', noindex ? 'noindex, follow' : 'index, follow')
  }, [title, description, path, image, noindex])
  return null
}
