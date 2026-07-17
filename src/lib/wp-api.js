const WP_URL = (import.meta.env.VITE_WP_URL || '').replace(/\/+$/, '')

async function wpFetch(endpoint) {
  if (!WP_URL) return null

  const res = await fetch(`${WP_URL}/wp-json/wp/v2${endpoint}`)
  if (!res.ok) throw new Error(`WP API error: ${res.status}`)

  const data = await res.json()
  const total = res.headers.get('X-WP-Total')
  const totalPages = res.headers.get('X-WP-TotalPages')

  if (total !== null) {
    data._wpTotal = parseInt(total, 10)
    data._wpTotalPages = parseInt(totalPages, 10)
  }

  return data
}

export async function getPosts(params = {}) {
  const query = new URLSearchParams({
    per_page: '12',
    _embed: '1',
    orderby: 'date',
    order: 'desc',
    ...params,
  })
  return wpFetch(`/posts?${query}`)
}

export async function getPost(slug) {
  const posts = await wpFetch(`/posts?slug=${encodeURIComponent(slug)}&_embed=1`)
  return posts?.[0] || null
}

export async function getPage(slug) {
  const pages = await wpFetch(`/pages?slug=${encodeURIComponent(slug)}&_embed=1`)
  return pages?.[0] || null
}

export async function getCategories() {
  return wpFetch('/categories?per_page=50&hide_empty=true')
}

export async function getTags() {
  return wpFetch('/tags?per_page=50&hide_empty=true')
}

export function getFeaturedImage(post, size = 'medium_large') {
  const media = post?._embedded?.['wp:featuredmedia']?.[0]
  if (!media) return null
  return media.media_details?.sizes?.[size]?.source_url || media.source_url
}

export function getAuthor(post) {
  return post?._embedded?.author?.[0] || null
}

export function getPostCategories(post) {
  return post?._embedded?.['wp:term']?.[0] || []
}

export function getPostTags(post) {
  return post?._embedded?.['wp:term']?.[1] || []
}

export function formatDate(dateStr) {
  return new Date(dateStr).toLocaleDateString('ur-PK', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}

export function estimateReadTime(content) {
  const text = content?.replace(/<[^>]*>/g, '') || ''
  const words = text.split(/\s+/).length
  const minutes = Math.max(1, Math.ceil(words / 200))
  return `${minutes} منٹ`
}
