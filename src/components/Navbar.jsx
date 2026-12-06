import { useState, useEffect, useRef } from 'react';
import { Menu, X } from 'lucide-react';
import { navigateTo } from '../utils/seo';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Products', href: '#products' },
  { label: 'Infrastructure', href: '#infrastructure' },
  { label: 'Manufacturing', href: '#manufacturing' },
  { label: 'Our Presence', href: '#presence' },
  { label: 'Milestones', href: '#milestones' },
  { label: 'Our Clients', href: '#clients' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState('#home');
  const progressRef = useRef(null);

  useEffect(() => {
    let ticking = false;

    const updateScroll = () => {
      ticking = false;
      const y = window.scrollY;
      setScrolled((prev) => (prev !== (y > 10) ? y > 10 : prev));

      if (progressRef.current) {
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const ratio = docHeight > 0 ? Math.min(1, Math.max(0, y / docHeight)) : 0;
        progressRef.current.style.transform = `scaleX(${ratio})`;
      }

      let current = '#home';
      for (const link of NAV_LINKS) {
        const el = document.querySelector(link.href);
        if (el && el.getBoundingClientRect().top <= 140) {
          current = link.href;
        }
      }
      setActiveId((prev) => (prev !== current ? current : prev));
    };

    const handleScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(updateScroll);
      }
    };

    updateScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e, href) => {
    e.preventDefault();
    setMenuOpen(false);
    navigateTo(href === '#home' ? '/' : `/${href}`);
  };

  return (
    <header
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 50,
        backgroundColor: scrolled ? 'rgba(255, 255, 255, 0.92)' : '#ffffff',
        backdropFilter: scrolled ? 'blur(12px)' : 'none',
        WebkitBackdropFilter: scrolled ? 'blur(12px)' : 'none',
        borderBottom: '1px solid #e8e8e8',
        boxShadow: scrolled ? '0 4px 20px rgba(23,54,106,0.08)' : 'none',
        transition: 'box-shadow 0.3s ease, background-color 0.3s ease',
      }}
    >
      <div
        className="navbar-inner"
        style={{
          maxWidth: '1280px',
          margin: '0 auto',
          padding: '0 24px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        {/* Brand Logo & Name */}
        <a
          href="#home"
          onClick={(e) => handleNavClick(e, '#home')}
          style={{
            textDecoration: 'none',
            display: 'flex',
            alignItems: 'center',
            gap: '14px',
          }}
        >
          <img
            src="/logo.webp"
            alt="Navkar Industries Official Logo"
            decoding="async"
            className="navbar-logo-img"
            style={{
              objectFit: 'contain',
              borderRadius: '3px',
              display: 'block',
            }}
          />
          <div style={{ display: 'flex', flexDirection: 'column', lineHeight: 1 }}>
            <span
              className="navbar-brand-name"
              style={{
                fontFamily: "'Manrope', sans-serif",
                fontWeight: 900,
                color: '#17366A',
                letterSpacing: '0.04em',
              }}
            >
              NAVKAR
            </span>
            <span
              className="navbar-brand-sub"
              style={{
                fontFamily: "'Manrope', sans-serif",
                fontWeight: 800,
                color: '#08733D',
                letterSpacing: '0.24em',
                marginTop: '4px',
              }}
            >
              — INDUSTRIES —
            </span>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
          }}
          className="desktop-nav"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeId === link.href;
            return (
            <a
              key={link.href}
              href={link.href}
              className={`nav-link-formal${isActive ? ' is-active' : ''}`}
              onClick={(e) => handleNavClick(e, link.href)}
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: '15px',
                fontWeight: 600,
                color: isActive ? '#17366A' : '#55565A',
                textDecoration: 'none',
                padding: '8px 14px',
                borderRadius: '2px',
                transition: 'color 0.2s ease, background-color 0.2s ease',
                whiteSpace: 'nowrap',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = '#17366A';
                e.currentTarget.style.backgroundColor = '#f8f7f4';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = isActive ? '#17366A' : '#55565A';
                e.currentTarget.style.backgroundColor = 'transparent';
              }}
            >
              {link.label}
            </a>
            );
          })}
        </nav>

        {/* Mobile Hamburger */}
        <button
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          style={{
            display: 'none',
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            padding: '6px',
            color: '#17366A',
          }}
          className="mobile-menu-btn"
        >
          {menuOpen ? <X size={30} /> : <Menu size={30} />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      <div
        style={{
          maxHeight: menuOpen ? '520px' : '0',
          overflow: 'hidden',
          transition: 'max-height 0.3s ease',
          backgroundColor: '#ffffff',
          borderTop: menuOpen ? '1px solid #e8e8e8' : 'none',
        }}
        className="mobile-nav"
      >
        <nav style={{ display: 'flex', flexDirection: 'column', padding: '12px 24px 20px' }}>
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="nav-link-formal"
              onClick={(e) => handleNavClick(e, link.href)}
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: '15px',
                fontWeight: 600,
                color: '#17366A',
                textDecoration: 'none',
                padding: '12px 0',
                borderBottom: '1px solid #f0f0f0',
              }}
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>

      {/* Responsive styles */}
      <style>{`
        .navbar-inner {
          height: 88px;
        }
        .navbar-logo-img {
          height: 74px;
          width: 74px;
        }
        .navbar-brand-name {
          font-size: 32px;
        }
        .navbar-brand-sub {
          font-size: 13px;
        }

        @media (max-width: 1360px) {
          .desktop-nav {
            gap: 2px !important;
          }
          .desktop-nav a {
            padding: 8px 9px !important;
            font-size: 14px !important;
          }
        }

        @media (max-width: 1240px) {
          .navbar-inner {
            height: 74px !important;
          }
          .navbar-logo-img {
            height: 60px !important;
            width: 60px !important;
          }
          .navbar-brand-name {
            font-size: 24px !important;
          }
          .navbar-brand-sub {
            font-size: 10px !important;
          }
          .desktop-nav {
            display: none !important;
          }
          .mobile-menu-btn {
            display: flex !important;
          }
        }

        @media (min-width: 1241px) {
          .mobile-nav {
            display: none !important;
          }
        }
      `}</style>
      {/* Scroll progress indicator (GPU-composited scaleX, zero layout thrash) */}
      <div
        ref={progressRef}
        aria-hidden="true"
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          bottom: 0,
          height: '2px',
          backgroundColor: '#F28C16',
          transform: 'scaleX(0)',
          transformOrigin: 'left center',
          pointerEvents: 'none',
        }}
      />
    </header>
  );
}
