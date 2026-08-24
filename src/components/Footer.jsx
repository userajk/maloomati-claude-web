import { Link } from 'react-router-dom'
import Icon from './Icon'

const quickLinks = [
  { label: 'ہوم', path: '/' },
  { label: 'ہمارے بارے میں', path: '/about' },
  { label: 'بلاگ', path: '/blog' },
  { label: 'رابطہ کریں', path: '/contact' },
]

const categories = [
  { label: 'ڈیجیٹل ہنر', path: '/page/digital-skills' },
  { label: 'فنی ہنر', path: '/page/technical-skills' },
  { label: 'کیریئر رہنمائی', path: '/page/career-guidance' },
]

const supportLinks = [
  { label: 'عمومی سوالات', path: '/page/faq' },
  { label: 'رازداری پالیسی', path: '/privacy-policy' },
  { label: 'شرائط و ضوابط', path: '/terms' },
]

const linkStyle = {
  color: 'var(--color-on-primary-container)',
  opacity: 0.8,
  textDecoration: 'none',
  fontSize: '1rem',
  lineHeight: '2rem',
  transition: 'opacity 0.2s',
  display: 'block',
  fontFamily: 'var(--font-naskh)',
}

export default function Footer() {
  return (
    <footer style={{ background: 'var(--color-primary-container)' }}>
      <div
        style={{
          maxWidth: 'var(--spacing-container-max)',
          margin: '0 auto',
          padding: '3rem var(--spacing-margin-mobile)',
        }}
      >
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '2rem',
          }}
        >
          {/* Brand */}
          <div>
            <div
              className="font-nastaliq"
              style={{
                fontSize: '2rem',
                lineHeight: '4rem',
                fontWeight: 700,
                color: 'var(--color-on-primary-container)',
                marginBottom: '0.5rem',
              }}
            >
              معلوماتی
            </div>
            <p
              className="font-naskh"
              style={{
                color: 'var(--color-on-primary-container)',
                opacity: 0.8,
                fontSize: '1rem',
                lineHeight: '2rem',
              }}
            >
              ڈیجیٹل اور فنی ہنر سیکھنے کا قابل اعتماد اردو پلیٹ فارم۔ آج ہی اپنا سفر شروع کریں۔
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4
              className="font-naskh"
              style={{
                fontSize: '1.25rem',
                lineHeight: '2.5rem',
                fontWeight: 700,
                color: 'var(--color-secondary-fixed-dim)',
                marginBottom: '0.75rem',
              }}
            >
              فوری لنکس
            </h4>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
              {quickLinks.map((link) => (
                <li key={link.path} style={{ marginBottom: '0.25rem' }}>
                  <Link to={link.path} style={linkStyle}
                    onMouseEnter={(e) => { e.target.style.opacity = 1; e.target.style.color = 'var(--color-tertiary-fixed-dim)' }}
                    onMouseLeave={(e) => { e.target.style.opacity = 0.8; e.target.style.color = 'var(--color-on-primary-container)' }}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h4
              className="font-naskh"
              style={{
                fontSize: '1.25rem',
                lineHeight: '2.5rem',
                fontWeight: 700,
                color: 'var(--color-secondary-fixed-dim)',
                marginBottom: '0.75rem',
              }}
            >
              زمرہ جات
            </h4>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
              {categories.map((link) => (
                <li key={link.path} style={{ marginBottom: '0.25rem' }}>
                  <Link to={link.path} style={linkStyle}
                    onMouseEnter={(e) => { e.target.style.opacity = 1; e.target.style.color = 'var(--color-tertiary-fixed-dim)' }}
                    onMouseLeave={(e) => { e.target.style.opacity = 0.8; e.target.style.color = 'var(--color-on-primary-container)' }}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4
              className="font-naskh"
              style={{
                fontSize: '1.25rem',
                lineHeight: '2.5rem',
                fontWeight: 700,
                color: 'var(--color-secondary-fixed-dim)',
                marginBottom: '0.75rem',
              }}
            >
              مدد و تعاون
            </h4>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
              {supportLinks.map((link) => (
                <li key={link.path} style={{ marginBottom: '0.25rem' }}>
                  <Link to={link.path} style={linkStyle}
                    onMouseEnter={(e) => { e.target.style.opacity = 1; e.target.style.color = 'var(--color-tertiary-fixed-dim)' }}
                    onMouseLeave={(e) => { e.target.style.opacity = 0.8; e.target.style.color = 'var(--color-on-primary-container)' }}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="flex gap-4 mt-4">
              <Link to="/contact" aria-label="رابطہ کریں" style={{ ...linkStyle, display: 'inline' }}>
                <Icon name="share" />
              </Link>
              <a
                href="mailto:info@maloomati.com"
                aria-label="ای میل بھیجیں"
                style={{ ...linkStyle, display: 'inline' }}
              >
                <Icon name="mail" />
              </a>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div
          className="font-naskh"
          style={{
            marginTop: '2.5rem',
            paddingTop: '1.5rem',
            borderTop: '1px solid rgba(130, 170, 157, 0.2)',
            textAlign: 'center',
            color: 'var(--color-on-primary-container)',
            opacity: 0.8,
            fontSize: '0.875rem',
          }}
        >
          © ۲۰۲۵ معلوماتی۔ تمام حقوق محفوظ ہیں۔
        </div>
      </div>
    </footer>
  )
}
