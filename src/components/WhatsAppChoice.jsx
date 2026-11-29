import { useState, useEffect, useRef } from 'react'
import { Hand, FileText, ChevronRight } from 'lucide-react'
import WhatsAppIcon from './WhatsAppIcon'
import { buildWhatsAppLink, buildWhatsAppGreetingLink } from '../data/products'

/**
 * WhatsApp button that lets the visitor choose between a Greeting and an Enquiry message.
 * Props:
 *  - label: button text
 *  - productName: optional, pre-fills the product in the Enquiry message
 *  - padding / fontSize / iconSize / fullWidth: small style tweaks
 *  - openDirection: 'up' (default) or 'down'
 */
export default function WhatsAppChoice({
  label = 'Chat on WhatsApp',
  productName,
  padding = '10px 18px',
  fontSize = '13.5px',
  iconSize = 17,
  fullWidth = false,
  openDirection = 'up',
  align = 'left',
}) {
  const [open, setOpen] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    if (!open) return
    const onDown = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false)
    }
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false) }
    document.addEventListener('mousedown', onDown)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onDown)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  const options = [
    { key: 'greeting', Icon: Hand, title: 'Greeting', text: 'Say hello & introduce yourself', href: buildWhatsAppGreetingLink() },
    { key: 'enquiry', Icon: FileText, title: 'Enquiry', text: productName ? `Enquire about ${productName}` : 'Share your mineral requirement', href: buildWhatsAppLink(productName) },
  ]

  return (
    <div ref={ref} style={{ position: 'relative', display: fullWidth ? 'block' : 'inline-block' }}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-haspopup="menu"
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '8px',
          width: fullWidth ? '100%' : 'auto',
          backgroundColor: open ? '#1da851' : '#25D366',
          color: '#ffffff',
          padding,
          border: 'none',
          borderRadius: '2px',
          cursor: 'pointer',
          fontWeight: 600,
          fontSize,
          fontFamily: "'Inter', sans-serif",
          transition: 'background-color 0.2s ease',
        }}
        onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = '#1da851' }}
        onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = open ? '#1da851' : '#25D366' }}
      >
        <WhatsAppIcon size={iconSize + 3} color="#ffffff" />
        {label}
      </button>

      {open && (
        <div
          role="menu"
          style={{
            position: 'absolute',
            [openDirection === 'down' ? 'top' : 'bottom']: 'calc(100% + 8px)',
            [align === 'right' ? 'right' : 'left']: 0,
            zIndex: 60,
            width: '280px',
            maxWidth: 'calc(100vw - 48px)',
            backgroundColor: '#ffffff',
            border: '1px solid #e5e7eb',
            borderRadius: '4px',
            boxShadow: '0 12px 32px rgba(0,0,0,0.2)',
            padding: '10px',
            display: 'flex',
            flexDirection: 'column',
            gap: '8px',
            textAlign: 'left',
          }}
        >
          {options.map(({ key, Icon, title, text, href }) => (
            <a
              key={key}
              role="menuitem"
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                padding: '10px 12px',
                border: '1px solid #e5e7eb',
                borderRadius: '3px',
                backgroundColor: '#ffffff',
                textDecoration: 'none',
                transition: 'background-color 0.15s ease, border-color 0.15s ease',
              }}
              onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = '#f8f7f4'; e.currentTarget.style.borderColor = '#17366A' }}
              onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = '#ffffff'; e.currentTarget.style.borderColor = '#e5e7eb' }}
            >
              <span style={{ width: '34px', height: '34px', borderRadius: '50%', backgroundColor: '#eaf5ee', color: '#08733D', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <Icon size={16} />
              </span>
              <span style={{ flexGrow: 1, minWidth: 0 }}>
                <span style={{ display: 'block', fontFamily: "'Manrope', sans-serif", fontWeight: 700, fontSize: '13.5px', color: '#17366A' }}>{title}</span>
                <span style={{ display: 'block', fontFamily: "'Inter', sans-serif", fontSize: '11.5px', color: '#55565A', marginTop: '1px' }}>{text}</span>
              </span>
              <ChevronRight size={15} color="#55565A" />
            </a>
          ))}
        </div>
      )}
    </div>
  )
}
