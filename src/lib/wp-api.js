const WP_URL = import.meta.env.VITE_WP_URL || ''
const WP_USERNAME = import.meta.env.VITE_WP_USERNAME || ''
const WP_PASSWORD = import.meta.env.VITE_WP_PASSWORD || ''

let authCookie = null

async function authenticate() {
  if (authCookie || !WP_USERNAME || !WP_PASSWORD) return

  const res = await fetch(`${WP_URL}/wp-json/jwt-auth/v1/token`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username: WP_USERNAME, password: WP_PASSWORD }),
  })

  if (res.ok) {
    const data = await res.json()
    authCookie = data.token
  }
}

async function wpFetch(endpoint, options = {}) {
  await authenticate()

  const headers = { ...options.headers }
  if (authCookie) {
    headers['Authorization'] = `Bearer ${authCookie}`
  }

  const res = await fetch(`${WP_URL}/wp-json/wp/v2${endpoint}`, {
    ...options,
    headers,
  })

  if (!res.ok) throw new Error(`WP API error: ${res.status}`)
  return res.json()
}

export async function getPosts(params = {}) {
  const query = new URLSearchParams({
    per_page: '10',
    _embed: '1',
    ...params,
  })
  return wpFetch(`/posts?${query}`)
}

export async function getPost(slug) {
  const posts = await wpFetch(`/posts?slug=${slug}&_embed=1`)
  return posts[0] || null
}

export async function getPage(slug) {
  const pages = await wpFetch(`/pages?slug=${slug}&_embed=1`)
  return pages[0] || null
}

export async function getCategories() {
  return wpFetch('/categories?per_page=50')
}

export async function getMedia(id) {
  return wpFetch(`/media/${id}`)
}
