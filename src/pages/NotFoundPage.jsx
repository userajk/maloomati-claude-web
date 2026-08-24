import { Link } from 'react-router-dom'
import Seo from '../components/Seo'
import Icon from '../components/Icon'

export default function NotFoundPage() {
  return (
    <>
      <Seo
        title="صفحہ نہیں ملا"
        description="معذرت، آپ کا مطلوبہ صفحہ موجود نہیں ہے۔"
        robots="noindex, follow"
      />
      <section
        style={{
          maxWidth: '36rem',
          margin: '0 auto',
          padding: '5rem var(--spacing-margin-mobile)',
          textAlign: 'center',
        }}
      >
        <Icon name="sentiment_dissatisfied" size="4rem" style={{ color: 'var(--color-outline)' }} />
        <h1
          className="font-nastaliq"
          style={{ fontSize: '2.5rem', lineHeight: '4.5rem', fontWeight: 700, color: 'var(--color-primary)', margin: '1rem 0 0.5rem' }}
        >
          ۴۰۴ - صفحہ نہیں ملا
        </h1>
        <p
          className="font-naskh"
          style={{ color: 'var(--color-on-surface-variant)', fontSize: '1.125rem', lineHeight: '2rem', marginBottom: '2rem' }}
        >
          معذرت، آپ کا مطلوبہ صفحہ موجود نہیں ہے یا منتقل ہو چکا ہے۔
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <Link to="/" className="btn-primary font-naskh" style={{ textDecoration: 'none' }}>
            ہوم پیج
          </Link>
          <Link to="/blog" className="btn-secondary font-naskh" style={{ textDecoration: 'none' }}>
            بلاگ دیکھیں
          </Link>
        </div>
      </section>
    </>
  )
}
