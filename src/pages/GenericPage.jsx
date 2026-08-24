import { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { getPage } from '../lib/wp-api'
import Seo from '../components/Seo'

function stripHtml(html) {
  return (html || '').replace(/<[^>]*>/g, '').replace(/\s+/g, ' ').trim()
}

export default function GenericPage() {
  const { slug } = useParams()
  const [page, setPage] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const wpUrl = import.meta.env.VITE_WP_URL
    if (!wpUrl) {
      setPage({
        title: { rendered: slug.replace(/-/g, ' ') },
        content: { rendered: '<p>یہ صفحہ ورڈپریس سے لوڈ ہوگا جب سائٹ کنکٹ ہوگی۔</p>' },
      })
      setLoading(false)
      return
    }

    getPage(slug)
      .then(setPage)
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [slug])

  if (loading)
    return (
      <div style={{ padding: '4rem', textAlign: 'center' }}>
        <p className="font-naskh" style={{ color: 'var(--color-on-surface-variant)' }}>لوڈ ہو رہا ہے...</p>
      </div>
    )

  if (!page)
    return (
      <div style={{ padding: '4rem', textAlign: 'center' }}>
        <Seo title="صفحہ نہیں ملا" description="مطلوبہ صفحہ دستیاب نہیں ہے۔" robots="noindex, follow" />
        <p className="font-naskh" style={{ color: 'var(--color-error)' }}>صفحہ نہیں ملا</p>
      </div>
    )

  const pageTitle = stripHtml(page.title?.rendered) || slug.replace(/-/g, ' ')
  const pageDesc = stripHtml(page.excerpt?.rendered) || stripHtml(page.content?.rendered)

  return (
    <article
      style={{
        maxWidth: '48rem',
        margin: '0 auto',
        padding: '3rem var(--spacing-margin-mobile)',
      }}
    >
      <Seo title={pageTitle} description={pageDesc} path={`/page/${slug}`} />
      <h1
        className="font-nastaliq"
        style={{
          fontSize: '2.5rem',
          lineHeight: '5rem',
          fontWeight: 700,
          color: 'var(--color-primary)',
          textAlign: 'center',
          marginBottom: '2rem',
        }}
        dangerouslySetInnerHTML={{ __html: page.title.rendered }}
      />
      <div
        className="wp-content font-naskh card-base"
        style={{ padding: '2rem' }}
        dangerouslySetInnerHTML={{ __html: page.content.rendered }}
      />
    </article>
  )
}
