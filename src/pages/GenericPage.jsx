import { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { getPage } from '../lib/wp-api'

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
        <p className="font-naskh" style={{ color: 'var(--color-error)' }}>صفحہ نہیں ملا</p>
      </div>
    )

  return (
    <article
      style={{
        maxWidth: '48rem',
        margin: '0 auto',
        padding: '3rem var(--spacing-margin-mobile)',
      }}
    >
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
