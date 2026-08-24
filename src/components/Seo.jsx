import { useEffect } from 'react'

const SITE_NAME = 'معلوماتی'
const SITE_URL = (import.meta.env.VITE_SITE_URL || 'https://maloomati.com').replace(/\/+$/, '')
const DEFAULT_TITLE = 'معلوماتی - ڈیجیٹل اور فنی ہنر سیکھنے کا اردو پلیٹ فارم'
const DEFAULT_DESC =
  'معلوماتی پر ڈیجیٹل اور فنی ہنر آسان اردو میں، مرحلہ وار اسباق کے ساتھ سیکھیں۔ فری لانسنگ، گرافک ڈیزائن، سولر ٹیکنیشن اور مزید۔'
const DEFAULT_OG_IMAGE = `${SITE_URL}/og-image.png`

/**
 * Dependency-free document head manager for the SPA.
 * Sets title, meta description, canonical, robots, Open Graph, Twitter card
 * and optional JSON-LD per route so crawlers that render JS see complete,
 * unique metadata instead of the empty index.html shell.
 */
function setMeta(attr, key, content) {
  if (content == null) return
  let el = document.head.querySelector(`meta[${attr}="${key}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
}

function setLink(rel, href) {
  let el = document.head.querySelector(`link[rel="${rel}"]`)
  if (!el) {
    el = document.createElement('link')
    el.setAttribute('rel', rel)
    document.head.appendChild(el)
  }
  el.setAttribute('href', href)
}

// Clip a description to a search-friendly length (~155 chars) without cutting mid-word.
function clampDescription(text) {
  if (!text) return DEFAULT_DESC
  const clean = text.replace(/<[^>]*>/g, '').replace(/\s+/g, ' ').trim()
  if (clean.length <= 160) return clean
  const cut = clean.slice(0, 157)
  const lastSpace = cut.lastIndexOf(' ')
  return `${(lastSpace > 100 ? cut.slice(0, lastSpace) : cut).trim()}…`
}

export default function Seo({
  title,
  description,
  path = '',
  image,
  type = 'website',
  robots = 'index, follow',
  jsonLd,
}) {
  const fullTitle = title ? `${title} — ${SITE_NAME}` : DEFAULT_TITLE
  const desc = clampDescription(description)
  const canonical = `${SITE_URL}${path || '/'}`
  const ogImage = image || DEFAULT_OG_IMAGE

  useEffect(() => {
    document.title = fullTitle
    document.documentElement.lang = 'ur'
    document.documentElement.dir = 'rtl'

    setMeta('name', 'description', desc)
    setMeta('name', 'robots', robots)
    setLink('canonical', canonical)

    // Open Graph
    setMeta('property', 'og:site_name', SITE_NAME)
    setMeta('property', 'og:locale', 'ur_PK')
    setMeta('property', 'og:type', type)
    setMeta('property', 'og:title', fullTitle)
    setMeta('property', 'og:description', desc)
    setMeta('property', 'og:url', canonical)
    setMeta('property', 'og:image', ogImage)

    // Twitter
    setMeta('name', 'twitter:card', 'summary_large_image')
    setMeta('name', 'twitter:title', fullTitle)
    setMeta('name', 'twitter:description', desc)
    setMeta('name', 'twitter:image', ogImage)

    // Per-route JSON-LD (managed node so it is replaced, never duplicated)
    let ld = document.head.querySelector('script[data-seo-jsonld]')
    if (jsonLd) {
      if (!ld) {
        ld = document.createElement('script')
        ld.type = 'application/ld+json'
        ld.setAttribute('data-seo-jsonld', 'true')
        document.head.appendChild(ld)
      }
      ld.textContent = JSON.stringify(jsonLd)
    } else if (ld) {
      ld.remove()
    }
  }, [fullTitle, desc, canonical, ogImage, type, robots, jsonLd])

  return null
}

export { SITE_URL, SITE_NAME }
