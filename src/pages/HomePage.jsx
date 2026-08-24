import { useState } from 'react'
import Icon from '../components/Icon'
import Seo, { SITE_URL, SITE_NAME } from '../components/Seo'
import heroImg from '../assets/hero-main.webp'
import digitalImg from '../assets/digital-skills.webp'
import technicalImg from '../assets/technical-skills.webp'

const homeJsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'EducationalOrganization',
      '@id': `${SITE_URL}/#organization`,
      name: `${SITE_NAME} - Maloomati`,
      url: `${SITE_URL}/`,
      logo: `${SITE_URL}/icon-512.png`,
      description: 'ڈیجیٹل اور فنی ہنر سیکھنے کا اردو پلیٹ فارم',
      inLanguage: 'ur',
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      name: SITE_NAME,
      url: `${SITE_URL}/`,
      inLanguage: 'ur',
      publisher: { '@id': `${SITE_URL}/#organization` },
      potentialAction: {
        '@type': 'SearchAction',
        target: {
          '@type': 'EntryPoint',
          urlTemplate: `${SITE_URL}/blog?search={search_term_string}`,
        },
        'query-input': 'required name=search_term_string',
      },
    },
  ],
}

const trustItems = [
  { icon: 'language', label: 'آسان اردو میں رہنمائی' },
  { icon: 'school', label: 'مرحلہ وار اسباق' },
  { icon: 'engineering', label: 'ڈیجیٹل اور فنی ہنر' },
  { icon: 'work', label: 'روزگار اور کاروبار کی تیاری' },
]

const popularChips = ['فری لانسنگ', 'گرافک ڈیزائن', 'مصنوعی ذہانت']

const assistantOptions = [
  'کمپیوٹر پر کام',
  'گھر سے آمدنی',
  'عملی کام (فیلڈ ورک)',
  'تخلیقی ڈیزائننگ',
]

const digitalTags = ['فری لانسنگ', 'گرافک ڈیزائن', 'ورڈپریس', 'ویڈیو ایڈیٹنگ']
const technicalTags = ['الیکٹریشن', 'سولر ٹیکنیشن', 'موبائل مرمت', 'پلمبر']

export default function HomePage() {
  const [selectedChips, setSelectedChips] = useState(new Set())

  const toggleChip = (label) => {
    setSelectedChips((prev) => {
      const next = new Set(prev)
      if (next.has(label)) next.delete(label)
      else next.add(label)
      return next
    })
  }

  return (
    <>
      <Seo
        title="آج کا ہنر، کل کا بہتر روزگار"
        description="گھر بیٹھے آن لائن کام سے لے کر عملی فنی پیشوں تک — فری لانسنگ، گرافک ڈیزائن، سولر ٹیکنیشن اور مزید ہنر آسان اردو میں سیکھیں۔"
        path="/"
        type="website"
        jsonLd={homeJsonLd}
      />
      {/* Hero Section */}
      <section
        style={{
          maxWidth: 'var(--spacing-container-max)',
          margin: '0 auto',
          padding: '3rem var(--spacing-margin-mobile)',
        }}
      >
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr',
            gap: '3rem',
            alignItems: 'center',
          }}
          className="lg-grid-2"
        >
          <div style={{ order: 2 }} className="lg-order-1 flex justify-center">
            <img
              src={heroImg}
              alt="معلوماتی - ڈیجیٹل اور فنی ہنر"
              className="animate-float"
              width="512"
              height="512"
              fetchpriority="high"
              decoding="async"
              style={{
                width: '100%',
                maxWidth: '32rem',
                borderRadius: '0.75rem',
                boxShadow: '0px 8px 24px rgba(29, 40, 36, 0.08)',
                objectFit: 'cover',
              }}
            />
          </div>

          <div style={{ order: 1 }} className="lg-order-2">
            <h1
              className="font-nastaliq"
              style={{
                fontSize: 'clamp(2rem, 5vw, 3rem)',
                lineHeight: 2,
                fontWeight: 700,
                color: 'var(--color-primary)',
                margin: '0 0 1rem',
              }}
            >
              آج کا ہنر، کل کا بہتر روزگار
            </h1>

            <p
              className="font-naskh"
              style={{
                fontSize: '1.125rem',
                lineHeight: '2rem',
                color: 'var(--color-on-surface-variant)',
                marginBottom: '1.5rem',
              }}
            >
              گھر بیٹھے آن لائن کام کرنے سے لے کر عملی فنی پیشوں تک، اپنی پسند کا ہنر آسان اردو اور مرحلہ وار رہنمائی کے ساتھ سیکھیں۔
            </p>

            <div className="flex flex-wrap gap-4" style={{ marginBottom: '1.5rem' }}>
              <button className="btn-primary">ہنر سیکھنا شروع کریں</button>
              <button className="btn-secondary">اپنے لیے ہنر منتخب کریں</button>
            </div>

            {/* Search Bar */}
            <div
              style={{
                background: '#ffffff',
                padding: '0.5rem',
                borderRadius: '9999px',
                display: 'flex',
                alignItems: 'center',
                boxShadow: '0 1px 4px rgba(29,40,36,0.05)',
                border: '1px solid var(--color-outline-variant)',
                maxWidth: '28rem',
                marginBottom: '1rem',
              }}
            >
              <input
                type="text"
                placeholder="آپ کون سا ہنر سیکھنا چاہتے ہیں؟"
                className="font-naskh"
                style={{
                  flex: 1,
                  background: 'transparent',
                  border: 'none',
                  outline: 'none',
                  fontSize: '1rem',
                  padding: '0 1rem',
                  direction: 'rtl',
                }}
              />
              <button
                style={{
                  background: 'var(--color-brand-teal)',
                  color: '#fff',
                  width: '2.5rem',
                  height: '2.5rem',
                  borderRadius: '9999px',
                  border: 'none',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                <Icon name="search" />
              </button>
            </div>

            {/* Popular chips */}
            <div className="flex flex-wrap items-center gap-2">
              <span
                className="font-naskh"
                style={{
                  fontWeight: 700,
                  color: 'var(--color-primary)',
                  fontSize: '0.875rem',
                }}
              >
                مقبول:
              </span>
              {popularChips.map((label) => (
                <span key={label} className="chip font-naskh">
                  {label}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Trust Strip */}
      <section
        style={{
          background: 'var(--color-surface-container-low)',
          borderTop: '1px solid var(--color-outline-variant)',
          borderBottom: '1px solid var(--color-outline-variant)',
          padding: '2rem 0',
        }}
      >
        <div
          style={{
            maxWidth: 'var(--spacing-container-max)',
            margin: '0 auto',
            padding: '0 var(--spacing-margin-mobile)',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
            gap: '1.5rem',
            textAlign: 'center',
          }}
        >
          {trustItems.map((item) => (
            <div
              key={item.icon}
              className="flex flex-col items-center gap-2"
            >
              <Icon
                name={item.icon}
                filled
                style={{ fontSize: '2.5rem', color: 'var(--color-secondary)' }}
                className="text-4xl"
                size="2.5rem"
              />
              <span
                className="font-naskh"
                style={{
                  fontWeight: 600,
                  fontSize: '0.875rem',
                  color: 'var(--color-on-surface)',
                }}
              >
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Skill Selection Assistant */}
      <section
        style={{
          maxWidth: 'var(--spacing-container-max)',
          margin: '0 auto',
          padding: '4rem var(--spacing-margin-mobile)',
        }}
      >
        <div
          className="glass-card"
          style={{
            borderRadius: '1.5rem',
            padding: '2rem',
            textAlign: 'center',
            border: '2px solid rgba(15, 106, 96, 0.2)',
          }}
        >
          <h2
            className="font-nastaliq"
            style={{
              fontSize: '2rem',
              lineHeight: '4rem',
              fontWeight: 600,
              color: 'var(--color-primary)',
              marginBottom: '0.5rem',
            }}
          >
            سمجھ نہیں آ رہا کون سا ہنر سیکھیں؟
          </h2>
          <p
            className="font-naskh"
            style={{
              fontSize: '1.125rem',
              lineHeight: '2rem',
              color: 'var(--color-on-surface-variant)',
              marginBottom: '2.5rem',
              maxWidth: '40rem',
              margin: '0 auto 2.5rem',
            }}
          >
            چند آسان سوالات کے جواب دیں اور ہم آپ کی دلچسپی اور حالات کے مطابق بہترین ہنر تجویز کریں گے۔
          </p>

          <h4
            className="font-naskh"
            style={{
              fontSize: '1.5rem',
              lineHeight: '2.75rem',
              fontWeight: 700,
              color: 'var(--color-on-surface)',
              marginBottom: '1.5rem',
            }}
          >
            آپ کا زیادہ وقت کہاں گزرتا ہے؟
          </h4>

          <div className="flex flex-wrap justify-center gap-3" style={{ marginBottom: '2rem' }}>
            {assistantOptions.map((label) => (
              <button
                key={label}
                onClick={() => toggleChip(label)}
                className="font-naskh"
                style={{
                  padding: '0.75rem 1.5rem',
                  borderRadius: '9999px',
                  border: selectedChips.has(label)
                    ? '2px solid var(--color-secondary)'
                    : '2px solid var(--color-outline-variant)',
                  background: selectedChips.has(label)
                    ? 'var(--color-secondary-container)'
                    : '#ffffff',
                  color: selectedChips.has(label)
                    ? 'var(--color-on-secondary-container)'
                    : 'var(--color-on-surface-variant)',
                  fontWeight: 600,
                  fontSize: '0.875rem',
                  cursor: 'pointer',
                  transition: 'all 0.2s',
                }}
              >
                {label}
              </button>
            ))}
          </div>

          <button className="btn-primary" style={{ padding: '1rem 2.5rem', fontSize: '1rem' }}>
            میرے لیے ہنر تجویز کریں
          </button>
        </div>
      </section>

      {/* Main Skills Selector */}
      <section
        style={{
          maxWidth: 'var(--spacing-container-max)',
          margin: '0 auto',
          padding: '4rem var(--spacing-margin-mobile)',
        }}
      >
        <h2
          className="font-nastaliq"
          style={{
            fontSize: '2rem',
            lineHeight: '4rem',
            fontWeight: 600,
            color: 'var(--color-primary)',
            textAlign: 'center',
            marginBottom: '3rem',
          }}
        >
          اپنی پسند کا شعبہ منتخب کریں
        </h2>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '2rem',
          }}
        >
          {/* Digital Skills Card */}
          <div
            className="card-base"
            style={{
              padding: '2rem',
              borderTop: '4px solid var(--color-secondary)',
              cursor: 'pointer',
            }}
          >
            <div className="flex justify-between items-start" style={{ marginBottom: '1.5rem' }}>
              <h3
                className="font-naskh"
                style={{
                  fontSize: '1.5rem',
                  lineHeight: '2.75rem',
                  fontWeight: 700,
                  color: 'var(--color-primary)',
                }}
              >
                ڈیجیٹل ہنر
              </h3>
              <div
                style={{
                  background: 'var(--color-secondary-container)',
                  color: 'var(--color-on-secondary-container)',
                  width: '3rem',
                  height: '3rem',
                  borderRadius: '9999px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Icon name="laptop_mac" size="1.5rem" />
              </div>
            </div>
            <img
              src={digitalImg}
              alt="ڈیجیٹل ہنر"
              loading="lazy"
              decoding="async"
              width="400"
              height="192"
              style={{
                width: '100%',
                height: '12rem',
                objectFit: 'cover',
                borderRadius: '0.75rem',
                marginBottom: '1.5rem',
                boxShadow: '0px 4px 12px rgba(29, 40, 36, 0.05)',
              }}
            />
            <div className="flex flex-wrap gap-2">
              {digitalTags.map((tag) => (
                <span
                  key={tag}
                  className="font-naskh"
                  style={{
                    background: 'var(--color-surface-container)',
                    padding: '0.25rem 0.75rem',
                    borderRadius: '0.5rem',
                    fontSize: '0.75rem',
                    color: 'var(--color-on-surface-variant)',
                    fontWeight: 500,
                  }}
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Technical Skills Card */}
          <div
            className="card-base"
            style={{
              padding: '2rem',
              borderTop: '4px solid var(--color-tertiary-fixed-dim)',
              cursor: 'pointer',
            }}
          >
            <div className="flex justify-between items-start" style={{ marginBottom: '1.5rem' }}>
              <h3
                className="font-naskh"
                style={{
                  fontSize: '1.5rem',
                  lineHeight: '2.75rem',
                  fontWeight: 700,
                  color: 'var(--color-primary)',
                }}
              >
                فنی اور عملی ہنر
              </h3>
              <div
                style={{
                  background: 'var(--color-tertiary-fixed)',
                  color: 'var(--color-tertiary)',
                  width: '3rem',
                  height: '3rem',
                  borderRadius: '9999px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Icon name="build" size="1.5rem" />
              </div>
            </div>
            <img
              src={technicalImg}
              alt="فنی ہنر"
              loading="lazy"
              decoding="async"
              width="400"
              height="192"
              style={{
                width: '100%',
                height: '12rem',
                objectFit: 'cover',
                borderRadius: '0.75rem',
                marginBottom: '1.5rem',
                boxShadow: '0px 4px 12px rgba(29, 40, 36, 0.05)',
              }}
            />
            <div className="flex flex-wrap gap-2">
              {technicalTags.map((tag) => (
                <span
                  key={tag}
                  className="font-naskh"
                  style={{
                    background: 'var(--color-surface-container)',
                    padding: '0.25rem 0.75rem',
                    borderRadius: '0.5rem',
                    fontSize: '0.75rem',
                    color: 'var(--color-on-surface-variant)',
                    fontWeight: 500,
                  }}
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section
        style={{
          background: 'var(--color-surface-container-low)',
          padding: '4rem var(--spacing-margin-mobile)',
          textAlign: 'center',
        }}
      >
        <div style={{ maxWidth: 'var(--spacing-container-max)', margin: '0 auto' }}>
          <h2
            className="font-nastaliq"
            style={{
              fontSize: '2rem',
              lineHeight: '4rem',
              fontWeight: 700,
              color: 'var(--color-primary)',
              marginBottom: '1rem',
            }}
          >
            آج ہی اپنا سیکھنے کا سفر شروع کریں
          </h2>
          <p
            className="font-naskh"
            style={{
              fontSize: '1.125rem',
              lineHeight: '2rem',
              color: 'var(--color-on-surface-variant)',
              marginBottom: '2rem',
              maxWidth: '36rem',
              margin: '0 auto 2rem',
            }}
          >
            ہزاروں سیکھنے والوں نے اپنی زندگی بدل لی ہے۔ آپ بھی شامل ہوں اور اپنی صلاحیتوں کو نکھاریں۔
          </p>
          <button className="btn-primary" style={{ padding: '1rem 3rem', fontSize: '1.125rem' }}>
            مفت شروع کریں
          </button>
        </div>
      </section>
    </>
  )
}
