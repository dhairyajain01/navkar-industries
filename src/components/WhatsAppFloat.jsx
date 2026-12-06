import { useState, useEffect, useRef } from 'react'
import { X, Hand, FileText, ChevronRight, ArrowUp } from 'lucide-react'
import WhatsAppIcon from './WhatsAppIcon'
import { buildWhatsAppLink, buildWhatsAppGreetingLink } from '../data/products'

const styles = `
  @keyframes wa-pulse {
    0% { transform: scale(1); box-shadow: 0 0 0 0 rgba(37,211,102,0.45); }
    70% { transform: scale(1.04); box-shadow: 0 0 0 8px rgba(37,211,102,0); }
    100% { transform: scale(1); box-shadow: 0 0 0 0 rgba(37,211,102,0); }
  }
  @keyframes wa-panel-in {
    from { opacity: 0; transform: translateY(10px); }
    to { opacity: 1; transform: translateY(0); }
  }
  .wa-float-btn { animation: wa-pulse 3s ease-in-out infinite; }
  .wa-float-btn.open, .wa-float-btn:hover {
    animation: none;
    transform: scale(1.06);
    box-shadow: 0 6px 20px rgba(37,211,102,0.45);
  }
  .wa-panel { animation: wa-panel-in 0.2s ease; }
  .wa-option { transition: background-color 0.15s ease, border-color 0.15s ease; }
  .wa-option:hover { background-color: #f8f7f4 !important; border-color: #17366A !important; }
  @media (max-width: 640px) {
    .wa-float-btn { width: 48px !important; height: 48px !important; }
    .wa-panel { width: calc(100vw - 32px) !important; }
  }
`

const OPTIONS = [
  {
    key: 'greeting',
    Icon: Hand,
    title: 'Greeting',
    text: 'Say hello and introduce yourself',
    href: () => buildWhatsAppGreetingLink(),
  },
  {
    key: 'enquiry',
    Icon: FileText,
    title: 'Enquiry',
    text: 'Share your mineral requirement',
    href: () => buildWhatsAppLink(),
  },
]

export default function WhatsAppFloat() {
  const [open, setOpen] = useState(false)
  const [showTop, setShowTop] = useState(false)
  const wrapperRef = useRef(null)

  useEffect(() => {
    const onScroll = () => {
      const next = window.scrollY > 450
      setShowTop((prev) => (prev !== next ? next : prev))
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    const onClickOutside = (e) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target)) setOpen(false)
    }
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false) }
    document.addEventListener('mousedown', onClickOutside)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onClickOutside)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <>
      <style>{styles}</style>

      <div
        ref={wrapperRef}
        style={{
          position: 'fixed',
          bottom: '24px',
          right: '24px',
          zIndex: 100,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-end',
          gap: '12px',
        }}
      >
        {open && (
          <div
            className="wa-panel"
            role="dialog"
            aria-label="WhatsApp chat options"
            style={{
              width: '300px',
              backgroundColor: '#ffffff',
              border: '1px solid #e5e7eb',
              borderRadius: '4px',
              boxShadow: '0 12px 32px rgba(0,0,0,0.18)',
              overflow: 'hidden',
            }}
          >
            <div
              style={{
                backgroundColor: '#17366A',
                color: '#ffffff',
                padding: '14px 16px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}
            >
              <div>
                <p style={{ margin: 0, fontFamily: "'Manrope', sans-serif", fontWeight: 800, fontSize: '15px' }}>
                  Navkar Industries
                </p>
                <p style={{ margin: '2px 0 0', fontFamily: "'Inter', sans-serif", fontSize: '12px', color: 'rgba(255,255,255,0.75)' }}>
                  How would you like to start the chat?
                </p>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close"
                style={{ background: 'none', border: 'none', color: '#ffffff', cursor: 'pointer', padding: '4px', display: 'flex' }}
              >
                <X size={18} />
              </button>
            </div>

            <div style={{ padding: '12px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {OPTIONS.map(({ key, Icon, title, text, href }) => (
                <a
                  key={key}
                  className="wa-option"
                  href={href()}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setOpen(false)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    padding: '12px',
                    border: '1px solid #e5e7eb',
                    borderRadius: '3px',
                    backgroundColor: '#ffffff',
                    textDecoration: 'none',
                  }}
                >
                  <span
                    style={{
                      width: '38px',
                      height: '38px',
                      borderRadius: '50%',
                      backgroundColor: '#eaf5ee',
                      color: '#08733D',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                    }}
                  >
                    <Icon size={18} />
                  </span>
                  <span style={{ flexGrow: 1 }}>
                    <span style={{ display: 'block', fontFamily: "'Manrope', sans-serif", fontWeight: 700, fontSize: '14px', color: '#17366A' }}>
                      {title}
                    </span>
                    <span style={{ display: 'block', fontFamily: "'Inter', sans-serif", fontSize: '12px', color: '#55565A', marginTop: '1px' }}>
                      {text}
                    </span>
                  </span>
                  <ChevronRight size={16} color="#55565A" />
                </a>
              ))}
            </div>
          </div>
        )}

        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '10px' }}>
          {showTop && !open && (
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              aria-label="Scroll back to top"
              style={{
                width: '40px',
                height: '40px',
                borderRadius: '50%',
                border: '1px solid #d1d5db',
                backgroundColor: '#ffffff',
                color: '#17366A',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                boxShadow: '0 4px 12px rgba(0,0,0,0.12)',
                transition: 'transform 0.2s ease, background-color 0.2s ease',
              }}
            >
              <ArrowUp size={18} />
            </button>
          )}
          <button
            type="button"
            className={`wa-float-btn${open ? ' open' : ''}`}
            onClick={() => setOpen((v) => !v)}
            aria-label="Open WhatsApp chat options"
            aria-expanded={open}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: '54px',
              height: '54px',
              borderRadius: '50%',
              border: 'none',
              cursor: 'pointer',
              backgroundColor: '#25D366',
              color: '#ffffff',
              boxShadow: '0 4px 16px rgba(37,211,102,0.35)',
              flexShrink: 0,
              transition: 'transform 0.2s ease, box-shadow 0.2s ease',
            }}
          >
            {open ? <X size={26} /> : <WhatsAppIcon size={32} color="#ffffff" />}
          </button>
        </div>
      </div>
    </>
  )
}
