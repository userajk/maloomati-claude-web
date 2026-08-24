import { useState, useEffect } from 'react'
import { getPage } from '../lib/wp-api'
import Icon from '../components/Icon'
import Seo from '../components/Seo'

const features = [
  { icon: 'language', title: 'مکمل اردو', desc: 'تمام مواد آسان اردو زبان میں' },
  { icon: 'school', title: 'مرحلہ وار تعلیم', desc: 'بنیادی سے اعلیٰ سطح تک مکمل رہنمائی' },
  { icon: 'verified', title: 'تصدیق شدہ مواد', desc: 'ماہرین کی تیار کردہ معیاری تعلیم' },
  { icon: 'devices', title: 'ہر جگہ دستیاب', desc: 'موبائل، ٹیبلیٹ اور کمپیوٹر پر' },
]

export default function AboutPage() {
  const [wpContent, setWpContent] = useState(null)

  useEffect(() => {
    const wpUrl = import.meta.env.VITE_WP_URL
    if (!wpUrl) return
    getPage('about').then(setWpContent).catch(() => {})
  }, [])

  return (
    <section
      style={{
        maxWidth: 'var(--spacing-container-max)',
        margin: '0 auto',
        padding: '3rem var(--spacing-margin-mobile)',
      }}
    >
      <Seo
        title="ہمارے بارے میں"
        description="معلوماتی پاکستان کا اردو ہنر سیکھنے کا پلیٹ فارم ہے جو ڈیجیٹل اور فنی شعبوں میں معیاری، مرحلہ وار تعلیم فراہم کرتا ہے۔"
        path="/about"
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
        ہمارے بارے میں
      </h1>

      <p
        className="font-naskh"
        style={{
          fontSize: '1.125rem',
          lineHeight: '2rem',
          color: 'var(--color-on-surface-variant)',
          textAlign: 'center',
          maxWidth: '40rem',
          margin: '0 auto 3rem',
        }}
      >
        معلوماتی پاکستان کا پہلا مکمل اردو ہنر سیکھنے کا پلیٹ فارم ہے جو ڈیجیٹل اور فنی دونوں شعبوں میں معیاری تعلیم فراہم کرتا ہے۔
      </p>

      {wpContent ? (
        <div
          className="wp-content font-naskh"
          style={{ maxWidth: '48rem', margin: '0 auto' }}
          dangerouslySetInnerHTML={{ __html: wpContent.content.rendered }}
        />
      ) : (
        <>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
              gap: '1.5rem',
              marginBottom: '3rem',
            }}
          >
            {features.map((f) => (
              <div key={f.icon} className="card-base" style={{ padding: '2rem', textAlign: 'center' }}>
                <div
                  style={{
                    background: 'var(--color-secondary-container)',
                    width: '4rem',
                    height: '4rem',
                    borderRadius: '9999px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    margin: '0 auto 1rem',
                  }}
                >
                  <Icon name={f.icon} filled size="1.75rem" className="text-secondary" />
                </div>
                <h3
                  className="font-naskh"
                  style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--color-primary)', marginBottom: '0.5rem', lineHeight: '2.25rem' }}
                >
                  {f.title}
                </h3>
                <p className="font-naskh" style={{ color: 'var(--color-on-surface-variant)', lineHeight: '1.75rem' }}>
                  {f.desc}
                </p>
              </div>
            ))}
          </div>

          {/* Mission */}
          <div
            className="glass-card"
            style={{
              borderRadius: '1.5rem',
              padding: '3rem',
              textAlign: 'center',
              maxWidth: '48rem',
              margin: '0 auto',
              border: '1px solid var(--color-warm-border)',
            }}
          >
            <h2
              className="font-nastaliq"
              style={{ fontSize: '1.75rem', lineHeight: '3.5rem', color: 'var(--color-primary)', marginBottom: '1rem' }}
            >
              ہمارا مشن
            </h2>
            <p className="font-naskh" style={{ fontSize: '1.125rem', lineHeight: '2rem', color: 'var(--color-on-surface-variant)' }}>
              ہر اردو بولنے والے شخص کو معیاری ڈیجیٹل اور فنی ہنر سیکھنے کا موقع فراہم کرنا تاکہ وہ اپنی زندگی کو بہتر بنا سکیں اور معاشی طور پر خودمختار ہو سکیں۔
            </p>
          </div>
        </>
      )}
    </section>
  )
}
