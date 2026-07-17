import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { getPost } from '../lib/wp-api'
import Icon from '../components/Icon'

export default function BlogPostPage() {
  const { slug } = useParams()
  const [post, setPost] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const wpUrl = import.meta.env.VITE_WP_URL
    if (!wpUrl) {
      setPost({
        title: { rendered: 'فری لانسنگ شروع کرنے کی مکمل گائیڈ' },
        content: {
          rendered: `
            <p>فری لانسنگ آج کے دور میں سب سے زیادہ مقبول آن لائن کام کا طریقہ ہے۔ اس گائیڈ میں ہم آپ کو مکمل رہنمائی فراہم کریں گے کہ آپ کیسے فری لانسنگ شروع کر سکتے ہیں۔</p>
            <h2>فری لانسنگ کیا ہے؟</h2>
            <p>فری لانسنگ ایک ایسا کام کا طریقہ ہے جس میں آپ کسی ایک کمپنی سے وابستہ نہیں ہوتے بلکہ مختلف کلائنٹس کے لیے کام کرتے ہیں۔</p>
            <h2>شروع کرنے کے اقدامات</h2>
            <ul>
              <li>اپنی مہارت کی نشاندہی کریں</li>
              <li>پورٹ فولیو بنائیں</li>
              <li>فری لانسنگ پلیٹ فارمز پر اکاؤنٹ بنائیں</li>
              <li>چھوٹے پراجیکٹس سے آغاز کریں</li>
            </ul>
            <blockquote>فری لانسنگ میں کامیابی صبر، محنت اور مسلسل سیکھنے سے ملتی ہے۔</blockquote>
          `,
        },
        date: '2025-07-15',
        _embedded: {
          author: [{ name: 'معلوماتی ٹیم' }],
          'wp:term': [[{ name: 'ڈیجیٹل ہنر' }]],
        },
      })
      setLoading(false)
      return
    }

    getPost(slug)
      .then(setPost)
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [slug])

  if (loading)
    return (
      <div style={{ padding: '4rem', textAlign: 'center' }}>
        <p className="font-naskh" style={{ color: 'var(--color-on-surface-variant)' }}>لوڈ ہو رہا ہے...</p>
      </div>
    )

  if (!post)
    return (
      <div style={{ padding: '4rem', textAlign: 'center' }}>
        <p className="font-naskh" style={{ color: 'var(--color-error)' }}>پوسٹ نہیں ملی</p>
      </div>
    )

  const author = post._embedded?.author?.[0]?.name || 'معلوماتی'
  const categories = post._embedded?.['wp:term']?.[0] || []

  return (
    <article
      style={{
        maxWidth: '48rem',
        margin: '0 auto',
        padding: '3rem var(--spacing-margin-mobile)',
      }}
    >
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 mb-6">
        <Link to="/" className="font-naskh" style={{ color: 'var(--color-on-surface-variant)', textDecoration: 'none', fontSize: '0.875rem' }}>
          ہوم
        </Link>
        <Icon name="chevron_left" size="1rem" />
        <Link to="/blog" className="font-naskh" style={{ color: 'var(--color-on-surface-variant)', textDecoration: 'none', fontSize: '0.875rem' }}>
          بلاگ
        </Link>
        <Icon name="chevron_left" size="1rem" />
        <span className="font-naskh" style={{ color: 'var(--color-primary)', fontSize: '0.875rem', fontWeight: 600 }}>
          {post.title.rendered}
        </span>
      </nav>

      {/* Categories */}
      {categories.length > 0 && (
        <div className="flex flex-wrap gap-2 mb-4">
          {categories.map((cat, i) => (
            <span key={i} className="chip font-naskh" style={{ fontSize: '0.75rem' }}>
              {cat.name}
            </span>
          ))}
        </div>
      )}

      <h1
        className="font-nastaliq"
        style={{
          fontSize: '2rem',
          lineHeight: '4rem',
          fontWeight: 700,
          color: 'var(--color-primary)',
          marginBottom: '1rem',
        }}
        dangerouslySetInnerHTML={{ __html: post.title.rendered }}
      />

      <div
        className="flex items-center gap-4 mb-8"
        style={{ color: 'var(--color-on-surface-variant)', fontSize: '0.875rem' }}
      >
        <span className="font-naskh flex items-center gap-1">
          <Icon name="person" size="1rem" /> {author}
        </span>
        <span className="font-naskh flex items-center gap-1">
          <Icon name="calendar_today" size="1rem" /> {new Date(post.date).toLocaleDateString('ur-PK')}
        </span>
      </div>

      {/* Content */}
      <div
        className="wp-content font-naskh"
        dangerouslySetInnerHTML={{ __html: post.content.rendered }}
      />
    </article>
  )
}
