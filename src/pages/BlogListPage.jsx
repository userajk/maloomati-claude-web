import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { getPosts } from '../lib/wp-api'
import Icon from '../components/Icon'

const placeholderPosts = [
  {
    id: 1,
    slug: 'freelancing-guide',
    title: { rendered: 'فری لانسنگ شروع کرنے کی مکمل گائیڈ' },
    excerpt: { rendered: 'فری لانسنگ کی دنیا میں قدم رکھنے سے پہلے ان اہم باتوں کا جاننا ضروری ہے۔ یہ گائیڈ آپ کو مکمل رہنمائی فراہم کرے گی۔' },
    date: '2025-07-15',
    _embedded: { 'wp:featuredmedia': [{ source_url: '' }] },
  },
  {
    id: 2,
    slug: 'graphic-design-basics',
    title: { rendered: 'گرافک ڈیزائن کی بنیادی باتیں' },
    excerpt: { rendered: 'گرافک ڈیزائن سیکھنا آسان ہے اگر آپ بنیادی اصولوں کو سمجھ لیں۔ اس آرٹیکل میں ہم اہم ٹولز اور تکنیکوں کا احاطہ کریں گے۔' },
    date: '2025-07-10',
    _embedded: { 'wp:featuredmedia': [{ source_url: '' }] },
  },
  {
    id: 3,
    slug: 'solar-technician-career',
    title: { rendered: 'سولر ٹیکنیشن: پاکستان میں ایک بہترین کیریئر' },
    excerpt: { rendered: 'سولر انرجی کے بڑھتے ہوئے رجحان نے سولر ٹیکنیشنز کی مانگ میں بے پناہ اضافہ کیا ہے۔ جانیں کہ یہ کیریئر کیوں منتخب کریں۔' },
    date: '2025-07-05',
    _embedded: { 'wp:featuredmedia': [{ source_url: '' }] },
  },
]

export default function BlogListPage() {
  const [posts, setPosts] = useState(placeholderPosts)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    const wpUrl = import.meta.env.VITE_WP_URL
    if (!wpUrl) return

    setLoading(true)
    getPosts()
      .then(setPosts)
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [])

  return (
    <section
      style={{
        maxWidth: 'var(--spacing-container-max)',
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
          marginBottom: '3rem',
        }}
      >
        بلاگ
      </h1>

      {loading && (
        <p className="font-naskh" style={{ textAlign: 'center', color: 'var(--color-on-surface-variant)' }}>
          لوڈ ہو رہا ہے...
        </p>
      )}

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
          gap: '2rem',
        }}
      >
        {posts.map((post) => {
          const featuredImg = post._embedded?.['wp:featuredmedia']?.[0]?.source_url
          return (
            <Link
              key={post.id}
              to={`/blog/${post.slug}`}
              className="card-base"
              style={{ textDecoration: 'none', overflow: 'hidden', display: 'flex', flexDirection: 'column' }}
            >
              <div
                style={{
                  height: '12rem',
                  background: featuredImg
                    ? `url(${featuredImg}) center/cover`
                    : 'linear-gradient(135deg, var(--color-primary-container), var(--color-surface-tint))',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                {!featuredImg && <Icon name="article" size="3rem" className="text-white opacity-50" />}
              </div>
              <div style={{ padding: '1.5rem', flex: 1, display: 'flex', flexDirection: 'column' }}>
                <h3
                  className="font-naskh"
                  style={{
                    fontSize: '1.25rem',
                    lineHeight: '2.25rem',
                    fontWeight: 700,
                    color: 'var(--color-primary)',
                    marginBottom: '0.5rem',
                  }}
                >
                  {post.title.rendered}
                </h3>
                <p
                  className="font-naskh"
                  style={{
                    fontSize: '0.875rem',
                    lineHeight: '1.75rem',
                    color: 'var(--color-on-surface-variant)',
                    flex: 1,
                  }}
                  dangerouslySetInnerHTML={{ __html: post.excerpt.rendered }}
                />
                <div
                  className="flex items-center gap-2 mt-4"
                  style={{ color: 'var(--color-brand-teal)', fontWeight: 600, fontSize: '0.875rem' }}
                >
                  <span className="font-naskh">مزید پڑھیں</span>
                  <Icon name="arrow_back" size="1rem" />
                </div>
              </div>
            </Link>
          )
        })}
      </div>
    </section>
  )
}
