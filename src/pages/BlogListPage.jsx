import { useState, useEffect } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { getPosts, getCategories, getFeaturedImage, getPostCategories, formatDate, estimateReadTime } from '../lib/wp-api'
import Icon from '../components/Icon'
import Seo from '../components/Seo'

const placeholderPosts = [
  {
    id: 1, slug: 'freelancing-guide',
    title: { rendered: 'فری لانسنگ شروع کرنے کی مکمل گائیڈ' },
    excerpt: { rendered: 'فری لانسنگ کی دنیا میں قدم رکھنے سے پہلے ان اہم باتوں کا جاننا ضروری ہے۔' },
    content: { rendered: '' },
    date: '2025-07-15',
    _embedded: { 'wp:featuredmedia': [{}], 'wp:term': [[{ name: 'ڈیجیٹل ہنر', id: 1 }]], author: [{ name: 'معلوماتی ٹیم' }] },
  },
  {
    id: 2, slug: 'graphic-design-basics',
    title: { rendered: 'گرافک ڈیزائن کی بنیادی باتیں' },
    excerpt: { rendered: 'گرافک ڈیزائن سیکھنا آسان ہے اگر آپ بنیادی اصولوں کو سمجھ لیں۔' },
    content: { rendered: '' },
    date: '2025-07-10',
    _embedded: { 'wp:featuredmedia': [{}], 'wp:term': [[{ name: 'ڈیجیٹل ہنر', id: 1 }]], author: [{ name: 'معلوماتی ٹیم' }] },
  },
  {
    id: 3, slug: 'solar-technician-career',
    title: { rendered: 'سولر ٹیکنیشن: پاکستان میں ایک بہترین کیریئر' },
    excerpt: { rendered: 'سولر انرجی کے بڑھتے ہوئے رجحان نے سولر ٹیکنیشنز کی مانگ میں بے پناہ اضافہ کیا ہے۔' },
    content: { rendered: '' },
    date: '2025-07-05',
    _embedded: { 'wp:featuredmedia': [{}], 'wp:term': [[{ name: 'فنی ہنر', id: 2 }]], author: [{ name: 'معلوماتی ٹیم' }] },
  },
]

export default function BlogListPage() {
  const [posts, setPosts] = useState(placeholderPosts)
  const [categories, setCategories] = useState([])
  const [loading, setLoading] = useState(false)
  const [totalPages, setTotalPages] = useState(1)
  const [searchParams, setSearchParams] = useSearchParams()
  const page = parseInt(searchParams.get('page') || '1', 10)
  const catFilter = searchParams.get('category') || ''

  useEffect(() => {
    const wpUrl = import.meta.env.VITE_WP_URL
    if (!wpUrl) return

    setLoading(true)
    const params = { page: String(page) }
    if (catFilter) params.categories = catFilter

    getPosts(params)
      .then((data) => {
        if (data) {
          setPosts(data)
          setTotalPages(data._wpTotalPages || 1)
        }
      })
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [page, catFilter])

  useEffect(() => {
    const wpUrl = import.meta.env.VITE_WP_URL
    if (!wpUrl) return
    getCategories().then((cats) => cats && setCategories(cats)).catch(() => {})
  }, [])

  // Base listing is indexable; filtered/paginated views are kept out of the
  // index (noindex, follow) so crawl budget stays on posts and page 1.
  const isFiltered = Boolean(catFilter) || page > 1

  return (
    <section
      style={{
        maxWidth: 'var(--spacing-container-max)',
        margin: '0 auto',
        padding: '3rem var(--spacing-margin-mobile)',
      }}
    >
      <Seo
        title="بلاگ — ڈیجیٹل اور فنی ہنر کے مضامین"
        description="ڈیجیٹل اور فنی ہنر سے متعلق تازہ ترین مضامین، رہنمائی اور کیریئر ٹپس آسان اردو میں پڑھیں۔"
        path="/blog"
        robots={isFiltered ? 'noindex, follow' : 'index, follow'}
      />
      <h1
        className="font-nastaliq"
        style={{
          fontSize: '2.5rem',
          lineHeight: '5rem',
          fontWeight: 700,
          color: 'var(--color-primary)',
          textAlign: 'center',
          marginBottom: '1rem',
        }}
      >
        بلاگ
      </h1>
      <p
        className="font-naskh"
        style={{
          textAlign: 'center',
          color: 'var(--color-on-surface-variant)',
          fontSize: '1.125rem',
          lineHeight: '2rem',
          marginBottom: '2rem',
        }}
      >
        ڈیجیٹل اور فنی ہنر سے متعلق تازہ ترین مضامین
      </p>

      {/* Category Filter */}
      {categories.length > 0 && (
        <div className="flex flex-wrap justify-center gap-2" style={{ marginBottom: '2.5rem' }}>
          <button
            onClick={() => setSearchParams({})}
            className="font-naskh"
            style={{
              padding: '0.5rem 1.25rem',
              borderRadius: '9999px',
              border: !catFilter ? '2px solid var(--color-secondary)' : '1px solid var(--color-outline-variant)',
              background: !catFilter ? 'var(--color-secondary-container)' : '#ffffff',
              color: !catFilter ? 'var(--color-on-secondary-container)' : 'var(--color-on-surface-variant)',
              fontWeight: 600,
              fontSize: '0.875rem',
              cursor: 'pointer',
            }}
          >
            سب
          </button>
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSearchParams({ category: String(cat.id) })}
              className="font-naskh"
              style={{
                padding: '0.5rem 1.25rem',
                borderRadius: '9999px',
                border: catFilter === String(cat.id) ? '2px solid var(--color-secondary)' : '1px solid var(--color-outline-variant)',
                background: catFilter === String(cat.id) ? 'var(--color-secondary-container)' : '#ffffff',
                color: catFilter === String(cat.id) ? 'var(--color-on-secondary-container)' : 'var(--color-on-surface-variant)',
                fontWeight: 600,
                fontSize: '0.875rem',
                cursor: 'pointer',
              }}
            >
              {cat.name} ({cat.count})
            </button>
          ))}
        </div>
      )}

      {loading && (
        <p className="font-naskh" style={{ textAlign: 'center', color: 'var(--color-on-surface-variant)', padding: '2rem' }}>
          لوڈ ہو رہا ہے...
        </p>
      )}

      {!loading && posts.length === 0 && (
        <p className="font-naskh" style={{ textAlign: 'center', color: 'var(--color-on-surface-variant)', padding: '2rem' }}>
          ابھی کوئی پوسٹ دستیاب نہیں ہے۔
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
          const featuredImg = getFeaturedImage(post)
          const postCats = getPostCategories(post)
          const readTime = estimateReadTime(post.content?.rendered || post.excerpt?.rendered)

          return (
            <Link
              key={post.id}
              to={`/blog/${post.slug}`}
              className="card-base"
              style={{ textDecoration: 'none', overflow: 'hidden', display: 'flex', flexDirection: 'column' }}
            >
              {/* Featured Image */}
              <div
                style={{
                  height: '14rem',
                  background: featuredImg
                    ? `url(${featuredImg}) center/cover no-repeat`
                    : 'linear-gradient(135deg, var(--color-primary-container), var(--color-surface-tint))',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  position: 'relative',
                }}
              >
                {!featuredImg && (
                  <Icon name="article" size="3rem" style={{ color: 'rgba(255,255,255,0.4)' }} />
                )}
                {/* Category badge */}
                {postCats.length > 0 && (
                  <span
                    className="font-naskh"
                    style={{
                      position: 'absolute',
                      top: '0.75rem',
                      right: '0.75rem',
                      background: 'var(--color-brand-amber)',
                      color: '#ffffff',
                      padding: '0.2rem 0.75rem',
                      borderRadius: '9999px',
                      fontSize: '0.7rem',
                      fontWeight: 600,
                    }}
                  >
                    {postCats[0].name}
                  </span>
                )}
              </div>

              {/* Content */}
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
                  dangerouslySetInnerHTML={{ __html: post.title.rendered }}
                />
                <div
                  className="font-naskh"
                  style={{
                    fontSize: '0.875rem',
                    lineHeight: '1.75rem',
                    color: 'var(--color-on-surface-variant)',
                    flex: 1,
                    marginBottom: '1rem',
                  }}
                  dangerouslySetInnerHTML={{ __html: post.excerpt.rendered }}
                />

                {/* Meta */}
                <div
                  className="flex items-center justify-between"
                  style={{ borderTop: '1px solid var(--color-warm-border)', paddingTop: '0.75rem' }}
                >
                  <span className="font-naskh" style={{ color: 'var(--color-on-surface-variant)', fontSize: '0.75rem' }}>
                    {formatDate(post.date)}
                  </span>
                  <span className="font-naskh flex items-center gap-1" style={{ color: 'var(--color-brand-teal)', fontWeight: 600, fontSize: '0.8rem' }}>
                    <Icon name="schedule" size="0.9rem" /> {readTime}
                  </span>
                </div>
              </div>
            </Link>
          )
        })}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex justify-center gap-2" style={{ marginTop: '3rem' }}>
          {page > 1 && (
            <button
              onClick={() => setSearchParams({ page: String(page - 1), ...(catFilter ? { category: catFilter } : {}) })}
              className="btn-secondary font-naskh"
              style={{ padding: '0.5rem 1.5rem', fontSize: '0.875rem' }}
            >
              <Icon name="arrow_forward" size="1rem" /> پچھلا
            </button>
          )}
          <span className="font-naskh" style={{ padding: '0.5rem 1rem', color: 'var(--color-on-surface-variant)' }}>
            صفحہ {page} / {totalPages}
          </span>
          {page < totalPages && (
            <button
              onClick={() => setSearchParams({ page: String(page + 1), ...(catFilter ? { category: catFilter } : {}) })}
              className="btn-secondary font-naskh"
              style={{ padding: '0.5rem 1.5rem', fontSize: '0.875rem' }}
            >
              اگلا <Icon name="arrow_back" size="1rem" />
            </button>
          )}
        </div>
      )}
    </section>
  )
}
