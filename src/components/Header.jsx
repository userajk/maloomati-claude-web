import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import Icon from './Icon'

const navLinks = [
  { label: 'ہوم', path: '/' },
  { label: 'کورسز', path: '/blog' },
  { label: 'سکل پاتھز', path: '/page/skill-paths' },
  { label: 'ہمارے بارے میں', path: '/about' },
  { label: 'رابطہ', path: '/contact' },
]

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const location = useLocation()

  return (
    <nav
      className="sticky top-0 z-50 border-b"
      style={{
        background: '#ffffff',
        borderColor: 'var(--color-warm-border)',
        boxShadow: '0 1px 4px rgba(29,40,36,0.04)',
      }}
    >
      <div
        className="flex items-center justify-between"
        style={{
          maxWidth: 'var(--spacing-container-max)',
          margin: '0 auto',
          padding: '1rem var(--spacing-margin-mobile)',
        }}
      >
        {/* Logo - right side in RTL */}
        <Link to="/" className="flex items-center gap-3" style={{ textDecoration: 'none' }}>
          <span
            className="font-nastaliq"
            style={{
              fontSize: '2rem',
              lineHeight: '4rem',
              fontWeight: 700,
              color: 'var(--color-primary)',
            }}
          >
            معلوماتی
          </span>
          <span
            className="font-naskh hidden lg:inline-block"
            style={{
              color: 'var(--color-on-surface-variant)',
              fontSize: '0.8rem',
              borderRight: '1px solid var(--color-outline-variant)',
              paddingRight: '0.75rem',
              marginRight: '0.75rem',
            }}
          >
            ڈیجیٹل اور فنی ہنر سیکھنے کا اردو پلیٹ فارم
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => {
            const isActive = location.pathname === link.path
            return (
              <Link
                key={link.path}
                to={link.path}
                className="font-naskh"
                style={{
                  padding: '0.5rem 0.75rem',
                  fontSize: '0.875rem',
                  fontWeight: isActive ? 700 : 600,
                  color: isActive ? 'var(--color-primary)' : 'var(--color-on-surface-variant)',
                  textDecoration: 'none',
                  borderBottom: isActive ? '2px solid var(--color-primary)' : '2px solid transparent',
                  borderRadius: '0.25rem 0.25rem 0 0',
                  transition: 'all 0.2s',
                }}
              >
                {link.label}
              </Link>
            )
          })}
        </div>

        {/* Actions */}
        <div className="flex items-center gap-3">
          {/* Search */}
          <div
            className="hidden md:flex items-center"
            style={{
              background: 'var(--color-surface-container)',
              borderRadius: '9999px',
              padding: '0.5rem 1rem',
            }}
          >
            <Icon name="search" className="text-outline" />
            <input
              type="text"
              placeholder="تلاش کریں..."
              className="font-naskh"
              style={{
                background: 'transparent',
                border: 'none',
                outline: 'none',
                fontSize: '0.875rem',
                marginLeft: '0.5rem',
                width: '10rem',
                direction: 'rtl',
              }}
            />
          </div>

          <button className="btn-primary hidden sm:inline-block">شامل ہوں</button>
          <Link
            to="/login"
            className="font-naskh hidden sm:inline-block"
            style={{
              color: 'var(--color-primary)',
              fontWeight: 600,
              fontSize: '0.875rem',
              padding: '0.5rem 1rem',
              borderRadius: '9999px',
              textDecoration: 'none',
              transition: 'background 0.2s',
            }}
          >
            لاگ ان
          </Link>

          {/* Mobile menu toggle */}
          <button
            className="md:hidden"
            onClick={() => setMobileOpen(!mobileOpen)}
            style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--color-on-surface)' }}
          >
            <Icon name={mobileOpen ? 'close' : 'menu'} size="28px" />
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div
          className="md:hidden"
          style={{
            background: '#ffffff',
            borderTop: '1px solid var(--color-warm-border)',
            padding: '1rem',
          }}
        >
          {/* Mobile Search */}
          <div
            className="flex items-center mb-4"
            style={{
              background: 'var(--color-surface-container)',
              borderRadius: '9999px',
              padding: '0.5rem 1rem',
            }}
          >
            <Icon name="search" className="text-outline" />
            <input
              type="text"
              placeholder="تلاش کریں..."
              className="font-naskh"
              style={{
                background: 'transparent',
                border: 'none',
                outline: 'none',
                fontSize: '0.875rem',
                marginLeft: '0.5rem',
                width: '100%',
                direction: 'rtl',
              }}
            />
          </div>

          {navLinks.map((link) => {
            const isActive = location.pathname === link.path
            return (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setMobileOpen(false)}
                className="font-naskh block"
                style={{
                  padding: '0.75rem 0',
                  fontSize: '1rem',
                  fontWeight: isActive ? 700 : 400,
                  color: isActive ? 'var(--color-primary)' : 'var(--color-on-surface-variant)',
                  textDecoration: 'none',
                  borderBottom: '1px solid var(--color-surface-container)',
                }}
              >
                {link.label}
              </Link>
            )
          })}

          <div className="flex gap-3 mt-4">
            <button className="btn-primary" style={{ flex: 1 }}>شامل ہوں</button>
            <button className="btn-secondary" style={{ flex: 1 }}>لاگ ان</button>
          </div>
        </div>
      )}
    </nav>
  )
}
