import { useState } from 'react'
import Icon from '../components/Icon'
import Seo from '../components/Seo'

export default function ContactPage() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' })

  const handleSubmit = (e) => {
    e.preventDefault()
  }

  const inputStyle = {
    width: '100%',
    padding: '0.75rem 1rem',
    border: '1px solid var(--color-outline-variant)',
    borderRadius: '0.5rem',
    fontFamily: 'var(--font-naskh)',
    fontSize: '1rem',
    direction: 'rtl',
    outline: 'none',
    background: '#ffffff',
    transition: 'border-color 0.2s',
    boxSizing: 'border-box',
  }

  const labelStyle = {
    display: 'block',
    fontFamily: 'var(--font-naskh)',
    fontSize: '0.875rem',
    fontWeight: 600,
    color: 'var(--color-on-surface)',
    marginBottom: '0.5rem',
  }

  return (
    <section
      style={{
        maxWidth: 'var(--spacing-container-max)',
        margin: '0 auto',
        padding: '3rem var(--spacing-margin-mobile)',
      }}
    >
      <Seo
        title="رابطہ کریں"
        description="معلوماتی سے رابطہ کریں۔ اپنے سوالات، تجاویز یا رہنمائی کے لیے ای میل یا واٹس ایپ پر ہم سے جڑیں۔"
        path="/contact"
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
        رابطہ کریں
      </h1>
      <p
        className="font-naskh"
        style={{
          textAlign: 'center',
          color: 'var(--color-on-surface-variant)',
          fontSize: '1.125rem',
          lineHeight: '2rem',
          marginBottom: '3rem',
          maxWidth: '36rem',
          margin: '0 auto 3rem',
        }}
      >
        آپ کا کوئی بھی سوال ہو، ہم سے رابطہ کریں۔ ہم جلد از جلد جواب دیں گے۔
      </p>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '3rem',
          maxWidth: '56rem',
          margin: '0 auto',
        }}
      >
        {/* Contact Form */}
        <div className="card-base" style={{ padding: '2rem' }}>
          <form onSubmit={handleSubmit}>
            <div style={{ marginBottom: '1.5rem' }}>
              <label style={labelStyle}>نام</label>
              <input
                type="text"
                style={inputStyle}
                placeholder="آپ کا نام"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              />
            </div>
            <div style={{ marginBottom: '1.5rem' }}>
              <label style={labelStyle}>ای میل</label>
              <input
                type="email"
                style={{ ...inputStyle, direction: 'ltr', textAlign: 'right' }}
                placeholder="your@email.com"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              />
            </div>
            <div style={{ marginBottom: '1.5rem' }}>
              <label style={labelStyle}>پیغام</label>
              <textarea
                style={{ ...inputStyle, minHeight: '8rem', resize: 'vertical' }}
                placeholder="اپنا پیغام لکھیں..."
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              />
            </div>
            <button type="submit" className="btn-primary" style={{ width: '100%' }}>
              پیغام بھیجیں
            </button>
          </form>
        </div>

        {/* Contact Info */}
        <div>
          <div className="card-base" style={{ padding: '1.5rem', marginBottom: '1rem' }}>
            <div className="flex items-center gap-3">
              <div
                style={{
                  background: 'var(--color-secondary-container)',
                  width: '3rem',
                  height: '3rem',
                  borderRadius: '9999px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                <Icon name="mail" size="1.25rem" />
              </div>
              <div>
                <h4 className="font-naskh" style={{ fontWeight: 700, color: 'var(--color-primary)', margin: 0 }}>ای میل</h4>
                <p className="font-naskh" style={{ color: 'var(--color-on-surface-variant)', margin: 0 }}>info@maloomati.com</p>
              </div>
            </div>
          </div>
          <div className="card-base" style={{ padding: '1.5rem', marginBottom: '1rem' }}>
            <div className="flex items-center gap-3">
              <div
                style={{
                  background: 'var(--color-secondary-container)',
                  width: '3rem',
                  height: '3rem',
                  borderRadius: '9999px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                <Icon name="chat" size="1.25rem" />
              </div>
              <div>
                <h4 className="font-naskh" style={{ fontWeight: 700, color: 'var(--color-primary)', margin: 0 }}>واٹس ایپ</h4>
                <p className="font-naskh" style={{ color: 'var(--color-on-surface-variant)', margin: 0 }}>+92 XXX XXXXXXX</p>
              </div>
            </div>
          </div>
          <div className="card-base" style={{ padding: '1.5rem' }}>
            <div className="flex items-center gap-3">
              <div
                style={{
                  background: 'var(--color-secondary-container)',
                  width: '3rem',
                  height: '3rem',
                  borderRadius: '9999px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                <Icon name="schedule" size="1.25rem" />
              </div>
              <div>
                <h4 className="font-naskh" style={{ fontWeight: 700, color: 'var(--color-primary)', margin: 0 }}>اوقات</h4>
                <p className="font-naskh" style={{ color: 'var(--color-on-surface-variant)', margin: 0 }}>پیر تا جمعہ، صبح ۹ تا شام ۶</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
