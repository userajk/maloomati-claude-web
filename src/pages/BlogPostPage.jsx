import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { getPost, getFeaturedImage, getAuthor, getPostCategories, getPostTags, formatDate, estimateReadTime } from '../lib/wp-api'
import Icon from '../components/Icon'
import Seo, { SITE_URL, SITE_NAME } from '../components/Seo'

function stripHtml(html) {
  return (html || '').replace(/<[^>]*>/g, '').replace(/\s+/g, ' ').trim()
}

export default function BlogPostPage() {
  const { slug } = useParams()
  const [post, setPost] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    window.scrollTo(0, 0)
    const wpUrl = import.meta.env.VITE_WP_URL

    if (!wpUrl) {
      setPost({
        title: { rendered: 'فری لانسنگ شروع کرنے کی مکمل گائیڈ' },
        content: {
          rendered: `
            <p>فری لانسنگ آج کے دور میں سب سے زیادہ مقبول آن لائن کام کا طریقہ ہے۔ اس گائیڈ میں ہم آپ کو مکمل رہنمائی فراہم کریں گے کہ آپ کیسے فری لانسنگ شروع کر سکتے ہیں۔</p>
            <h2>فری لانسنگ کیا ہے؟</h2>
            <p>فری لانسنگ ایک ایسا کام کا طریقہ ہے جس میں آپ کسی ایک کمپنی سے وابستہ نہیں ہوتے بلکہ مختلف کلائنٹس کے لیے کام کرتے ہیں۔ آپ اپنے وقت اور کام کا خود انتخاب کرتے ہیں۔</p>
            <h2>شروع کرنے کے اقدامات</h2>
            <ul>
              <li>اپنی مہارت کی نشاندہی کریں</li>
              <li>پورٹ فولیو بنائیں</li>
              <li>فری لانسنگ پلیٹ فارمز پر اکاؤنٹ بنائیں</li>
              <li>چھوٹے پراجیکٹس سے آغاز کریں</li>
            </ul>
            <blockquote>فری لانسنگ میں کامیابی صبر، محنت اور مسلسل سیکھنے سے ملتی ہے۔</blockquote>
            <h2>مشہور فری لانسنگ پلیٹ فارمز</h2>
            <p>Upwork، Fiverr اور Freelancer جیسے پلیٹ فارمز پر لاکھوں فری لانسرز کام کر رہے ہیں۔ ان پلیٹ فارمز پر اپنا پروفائل بنائیں اور کام شروع کریں۔</p>
          `,
        },
        excerpt: { rendered: 'فری لانسنگ کی دنیا میں قدم رکھنے سے پہلے ان اہم باتوں کا جاننا ضروری ہے۔' },
        date: '2025-07-15',
        modified: '2025-07-15',
        _embedded: {
          author: [{ name: 'معلوماتی ٹیم', avatar_urls: {} }],
          'wp:term': [
            [{ name: 'ڈیجیٹل ہنر', id: 1, slug: 'digital-skills' }],
            [{ name: 'فری لانسنگ', id: 1, slug: 'freelancing' }],
          ],
          'wp:featuredmedia': [{}],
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
      <div style={{ padding: '6rem 0', textAlign: 'center' }}>
        <div style={{ display: 'inline-block', width: '2rem', height: '2rem', border: '3px solid var(--color-outline-variant)', borderTopColor: 'var(--color-brand-teal)', borderRadius: '50%', animation: 'spin 0.8s linear infinite' }} />
        <style>{`@keyframes spin { to { transform: rotate(360deg) } }`}</style>
      </div>
    )

  if (!post)
    return (
      <div style={{ padding: '6rem 0', textAlign: 'center' }}>
        <Seo title="پوسٹ نہیں ملی" description="مطلوبہ مضمون دستیاب نہیں ہے۔" robots="noindex, follow" />
        <Icon name="error" size="3rem" style={{ color: 'var(--color-error)', marginBottom: '1rem' }} />
        <p className="font-naskh" style={{ color: 'var(--color-error)', fontSize: '1.25rem' }}>پوسٹ نہیں ملی</p>
        <Link to="/blog" className="btn-primary font-naskh" style={{ display: 'inline-block', marginTop: '1.5rem', textDecoration: 'none' }}>
          بلاگ پر واپس جائیں
        </Link>
      </div>
    )

  const featuredImg = getFeaturedImage(post, 'full')
  const author = getAuthor(post)
  const categories = getPostCategories(post)
  const tags = getPostTags(post)
  const readTime = estimateReadTime(post.content?.rendered)

  const plainTitle = stripHtml(post.title?.rendered) || 'مضمون'
  const postDesc = stripHtml(post.excerpt?.rendered) || stripHtml(post.content?.rendered)
  const canonicalPath = `/blog/${slug}`
  const articleJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: plainTitle,
    description: postDesc.slice(0, 200),
    inLanguage: 'ur',
    datePublished: post.date,
    dateModified: post.modified || post.date,
    author: { '@type': 'Person', name: author?.name || SITE_NAME },
    publisher: {
      '@type': 'Organization',
      name: SITE_NAME,
      logo: { '@type': 'ImageObject', url: `${SITE_URL}/icon-512.png` },
    },
    mainEntityOfPage: { '@type': 'WebPage', '@id': `${SITE_URL}${canonicalPath}` },
    ...(featuredImg ? { image: featuredImg } : {}),
  }

  return (
    <>
      <Seo
        title={plainTitle}
        description={postDesc}
        path={canonicalPath}
        type="article"
        image={featuredImg || undefined}
        jsonLd={articleJsonLd}
      />
      {/* Hero Banner */}
      {featuredImg && (
        <div
          style={{
            width: '100%',
            height: 'clamp(12rem, 30vw, 20rem)',
            background: `linear-gradient(rgba(0,41,32,0.55), rgba(23,63,53,0.7)), url(${featuredImg}) center/cover no-repeat`,
            display: 'flex',
            alignItems: 'flex-end',
            justifyContent: 'center',
          }}
        >
          <div style={{ maxWidth: '48rem', width: '100%', padding: '2rem var(--spacing-margin-mobile)' }}>
            <h1
              className="font-nastaliq"
              style={{ fontSize: 'clamp(1.5rem, 4vw, 2.5rem)', lineHeight: 2, fontWeight: 700, color: '#ffffff', margin: 0 }}
              dangerouslySetInnerHTML={{ __html: post.title.rendered }}
            />
          </div>
        </div>
      )}

      <article
        style={{
          maxWidth: '48rem',
          margin: '0 auto',
          padding: '2rem var(--spacing-margin-mobile) 4rem',
        }}
      >
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2" style={{ marginBottom: '1.5rem', flexWrap: 'wrap' }}>
          <Link to="/" className="font-naskh" style={{ color: 'var(--color-on-surface-variant)', textDecoration: 'none', fontSize: '0.875rem' }}>
            ہوم
          </Link>
          <Icon name="chevron_left" size="0.875rem" style={{ color: 'var(--color-outline-variant)' }} />
          <Link to="/blog" className="font-naskh" style={{ color: 'var(--color-on-surface-variant)', textDecoration: 'none', fontSize: '0.875rem' }}>
            بلاگ
          </Link>
          {categories.length > 0 && (
            <>
              <Icon name="chevron_left" size="0.875rem" style={{ color: 'var(--color-outline-variant)' }} />
              <span className="font-naskh" style={{ color: 'var(--color-brand-teal)', fontSize: '0.875rem' }}>
                {categories[0].name}
              </span>
            </>
          )}
        </nav>

        {/* Title (if no hero image) */}
        {!featuredImg && (
          <h1
            className="font-nastaliq"
            style={{ fontSize: '2rem', lineHeight: '4rem', fontWeight: 700, color: 'var(--color-primary)', marginBottom: '1rem' }}
            dangerouslySetInnerHTML={{ __html: post.title.rendered }}
          />
        )}

        {/* Meta Bar */}
        <div
          className="card-base"
          style={{
            padding: '1rem 1.5rem',
            marginBottom: '2rem',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            gap: '1.5rem',
          }}
        >
          {author && (
            <span className="font-naskh flex items-center gap-2" style={{ color: 'var(--color-on-surface)', fontSize: '0.875rem' }}>
              <Icon name="person" size="1.1rem" style={{ color: 'var(--color-brand-teal)' }} />
              {author.name}
            </span>
          )}
          <span className="font-naskh flex items-center gap-2" style={{ color: 'var(--color-on-surface-variant)', fontSize: '0.875rem' }}>
            <Icon name="calendar_today" size="1rem" style={{ color: 'var(--color-brand-teal)' }} />
            {formatDate(post.date)}
          </span>
          <span className="font-naskh flex items-center gap-2" style={{ color: 'var(--color-on-surface-variant)', fontSize: '0.875rem' }}>
            <Icon name="schedule" size="1rem" style={{ color: 'var(--color-brand-teal)' }} />
            {readTime} پڑھنے کا وقت
          </span>
        </div>

        {/* Categories */}
        {categories.length > 0 && (
          <div className="flex flex-wrap gap-2" style={{ marginBottom: '2rem' }}>
            {categories.map((cat) => (
              <Link
                key={cat.id || cat.name}
                to={`/blog?category=${cat.id}`}
                className="font-naskh"
                style={{
                  background: 'var(--color-surface-container)',
                  padding: '0.25rem 0.75rem',
                  borderRadius: '9999px',
                  fontSize: '0.75rem',
                  color: 'var(--color-on-surface-variant)',
                  textDecoration: 'none',
                  fontWeight: 600,
                  transition: 'all 0.2s',
                }}
              >
                {cat.name}
              </Link>
            ))}
          </div>
        )}

        {/* Article Content */}
        <div
          className="wp-content font-naskh"
          dangerouslySetInnerHTML={{ __html: post.content.rendered }}
        />

        {/* Tags */}
        {tags.length > 0 && (
          <div style={{ marginTop: '2.5rem', paddingTop: '1.5rem', borderTop: '1px solid var(--color-warm-border)' }}>
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-naskh" style={{ fontWeight: 700, color: 'var(--color-primary)', fontSize: '0.875rem' }}>
                <Icon name="sell" size="1rem" /> ٹیگز:
              </span>
              {tags.map((tag) => (
                <span
                  key={tag.id || tag.name}
                  className="chip font-naskh"
                  style={{ fontSize: '0.75rem' }}
                >
                  {tag.name}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Share + Back */}
        <div
          className="flex items-center justify-between"
          style={{ marginTop: '2rem', paddingTop: '1.5rem', borderTop: '1px solid var(--color-warm-border)' }}
        >
          <Link
            to="/blog"
            className="btn-secondary font-naskh flex items-center gap-2"
            style={{ textDecoration: 'none', padding: '0.5rem 1.5rem', fontSize: '0.875rem' }}
          >
            <Icon name="arrow_forward" size="1rem" />
            بلاگ پر واپس
          </Link>
        </div>
      </article>
    </>
  )
}
