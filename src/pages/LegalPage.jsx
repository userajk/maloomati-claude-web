import { useState, useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { getPage } from '../lib/wp-api'
import Seo from '../components/Seo'

const legalMeta = {
  '/privacy-policy': 'معلوماتی کی رازداری پالیسی — ہم آپ کی ذاتی معلومات کیسے جمع، استعمال اور محفوظ رکھتے ہیں۔',
  '/terms': 'معلوماتی پلیٹ فارم استعمال کرنے کی شرائط و ضوابط اور صارف کی ذمہ داریاں۔',
}

const fallbackContent = {
  '/privacy-policy': {
    title: 'رازداری پالیسی',
    body: '<p>آپ کی رازداری ہمارے لیے بہت اہم ہے۔ یہ پالیسی بتاتی ہے کہ ہم آپ کی معلومات کو کیسے جمع، استعمال اور محفوظ رکھتے ہیں۔</p><h2>معلومات کا جمع کرنا</h2><p>ہم صرف وہ معلومات جمع کرتے ہیں جو آپ رضاکارانہ طور پر فراہم کرتے ہیں، جیسے آپ کا نام اور ای میل۔</p><h2>معلومات کا استعمال</h2><p>آپ کی معلومات صرف آپ کو بہتر تعلیمی خدمات فراہم کرنے کے لیے استعمال کی جاتی ہیں۔</p>',
  },
  '/terms': {
    title: 'شرائط و ضوابط',
    body: '<p>معلوماتی پلیٹ فارم استعمال کرنے سے پہلے براہ کرم ان شرائط کو غور سے پڑھ لیں۔</p><h2>عمومی شرائط</h2><p>معلوماتی کے تعلیمی مواد کا استعمال صرف ذاتی تعلیم کے لیے ہے۔ مواد کی کسی بھی شکل میں تجارتی نقل ممنوع ہے۔</p><h2>اکاؤنٹ</h2><p>آپ اپنے اکاؤنٹ کی حفاظت کے ذمہ دار ہیں۔</p>',
  },
}

export default function LegalPage() {
  const location = useLocation()
  const [content, setContent] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const wpUrl = import.meta.env.VITE_WP_URL
    const slug = location.pathname.replace('/', '')

    if (!wpUrl) {
      const fb = fallbackContent[location.pathname]
      if (fb) setContent({ title: fb.title, body: fb.body })
      setLoading(false)
      return
    }

    getPage(slug)
      .then((page) => {
        if (page) setContent({ title: page.title.rendered, body: page.content.rendered })
      })
      .catch(() => {
        const fb = fallbackContent[location.pathname]
        if (fb) setContent({ title: fb.title, body: fb.body })
      })
      .finally(() => setLoading(false))
  }, [location.pathname])

  if (loading)
    return (
      <div style={{ padding: '4rem', textAlign: 'center' }}>
        <p className="font-naskh" style={{ color: 'var(--color-on-surface-variant)' }}>لوڈ ہو رہا ہے...</p>
      </div>
    )

  if (!content) return null

  return (
    <article
      style={{
        maxWidth: '48rem',
        margin: '0 auto',
        padding: '3rem var(--spacing-margin-mobile)',
      }}
    >
      <Seo
        title={content.title?.replace(/<[^>]*>/g, '')}
        description={legalMeta[location.pathname] || content.title?.replace(/<[^>]*>/g, '')}
        path={location.pathname}
      />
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
      >
        {content.title}
      </h1>
      <div
        className="wp-content font-naskh card-base"
        style={{ padding: '2rem' }}
        dangerouslySetInnerHTML={{ __html: content.body }}
      />
    </article>
  )
}
