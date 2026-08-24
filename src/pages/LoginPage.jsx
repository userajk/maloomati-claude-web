import { Link } from 'react-router-dom'
import Seo from '../components/Seo'
import Icon from '../components/Icon'

export default function LoginPage() {
  return (
    <>
      <Seo
        title="لاگ ان / شامل ہوں"
        description="معلوماتی میں لاگ ان کریں یا نیا اکاؤنٹ بنائیں اور ڈیجیٹل و فنی ہنر سیکھنا شروع کریں۔"
        path="/login"
        robots="noindex, follow"
      />
      <section
        style={{
          maxWidth: '28rem',
          margin: '0 auto',
          padding: '4rem var(--spacing-margin-mobile)',
        }}
      >
        <div className="card-base" style={{ padding: '2.5rem', textAlign: 'center' }}>
          <div
            style={{
              background: 'var(--color-secondary-container)',
              width: '4rem',
              height: '4rem',
              borderRadius: '9999px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 1.5rem',
            }}
          >
            <Icon name="login" size="1.75rem" className="text-secondary" />
          </div>
          <h1
            className="font-nastaliq"
            style={{ fontSize: '2rem', lineHeight: '3.5rem', fontWeight: 700, color: 'var(--color-primary)', marginBottom: '0.75rem' }}
          >
            خوش آمدید
          </h1>
          <p
            className="font-naskh"
            style={{ color: 'var(--color-on-surface-variant)', fontSize: '1rem', lineHeight: '2rem', marginBottom: '2rem' }}
          >
            سیکھنے کا سفر جاری رکھنے کے لیے لاگ ان کریں یا نیا اکاؤنٹ بنائیں۔
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <button className="btn-primary" style={{ width: '100%' }}>لاگ ان کریں</button>
            <button className="btn-secondary" style={{ width: '100%' }}>نیا اکاؤنٹ بنائیں</button>
          </div>

          <Link
            to="/"
            className="font-naskh"
            style={{ display: 'inline-block', marginTop: '2rem', color: 'var(--color-brand-teal)', textDecoration: 'none', fontWeight: 600, fontSize: '0.875rem' }}
          >
            ہوم پیج پر واپس جائیں
          </Link>
        </div>
      </section>
    </>
  )
}
