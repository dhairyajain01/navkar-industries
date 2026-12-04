import { useEffect, useState } from 'react';
import { ChevronDown } from 'lucide-react';

const BG_IMAGE_URL = '/hero-plant.webp';

export default function Hero() {
  const [indicatorVisible, setIndicatorVisible] = useState(true);

  useEffect(() => {
    const handleScroll = () => {
      setIndicatorVisible(window.scrollY < 80);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleExplore = (e) => {
    e.preventDefault();
    const target = document.querySelector('#products');
    if (target) target.scrollIntoView({ behavior: 'smooth' });
  };

  const handleContact = (e) => {
    e.preventDefault();
    const target = document.querySelector('#contact');
    if (target) target.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      style={{
        position: 'relative',
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        background: `linear-gradient(90deg, rgba(14,36,82,0.92) 0%, rgba(23,54,106,0.76) 42%, rgba(23,54,106,0.28) 78%, rgba(23,54,106,0.18) 100%), url(${BG_IMAGE_URL}) center/cover no-repeat`,
      }}
    >
      {/* Main content */}
      <div
        style={{
          flex: 1,
          display: 'flex',
          alignItems: 'center',
          maxWidth: '1280px',
          margin: '0 auto',
          width: '100%',
          padding: '0 24px',
          paddingTop: '88px', // offset for fixed navbar
        }}
      >
        <div style={{ maxWidth: '680px' }}>
          {/* Label */}
          <p
            className="hero-fade-1"
            style={{
              fontFamily: 'var(--font-sans, Inter, sans-serif)',
              fontSize: '11px',
              fontWeight: 600,
              color: '#F28C16',
              textTransform: 'uppercase',
              letterSpacing: '0.22em',
              marginBottom: '20px',
            }}
          >
            Industrial Minerals Manufacturer
          </p>

          {/* Headline */}
          <h1
            className="hero-fade-2"
            style={{
              fontFamily: 'var(--font-heading, Manrope, sans-serif)',
              fontWeight: 800,
              fontSize: 'clamp(48px, 6vw, 72px)',
              lineHeight: 1.08,
              color: '#ffffff',
              margin: 0,
              marginBottom: '28px',
            }}
          >
            Quality Minerals.
            <br />
            Reliable Industrial
            <br />
            Solutions.
          </h1>

          {/* Subtext */}
          <p
            className="hero-fade-3"
            style={{
              fontFamily: 'var(--font-sans, Inter, sans-serif)',
              fontSize: '17px',
              fontWeight: 400,
              lineHeight: 1.7,
              color: 'rgba(255,255,255,0.72)',
              maxWidth: '520px',
              marginBottom: '40px',
            }}
          >
            Navkar Industries is a dedicated manufacturer and supplier of
            industrial minerals, operating our own processing facility to
            deliver consistent quality across India.
          </p>

          {/* CTA Buttons */}
          <div className="hero-fade-4" style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
            <a
              href="#products"
              onClick={handleExplore}
              style={{
                display: 'inline-block',
                backgroundColor: '#F28C16',
                color: '#ffffff',
                fontFamily: 'var(--font-sans, Inter, sans-serif)',
                fontWeight: 600,
                fontSize: '15px',
                padding: '14px 28px',
                borderRadius: '4px',
                textDecoration: 'none',
                letterSpacing: '0.01em',
                transition: 'background-color 0.2s ease, transform 0.15s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = '#d97a0e';
                e.currentTarget.style.transform = 'translateY(-1px)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = '#F28C16';
                e.currentTarget.style.transform = 'translateY(0)';
              }}
            >
              Explore Products
            </a>

            <a
              href="#contact"
              onClick={handleContact}
              style={{
                display: 'inline-block',
                backgroundColor: 'transparent',
                color: '#ffffff',
                fontFamily: 'var(--font-sans, Inter, sans-serif)',
                fontWeight: 600,
                fontSize: '15px',
                padding: '14px 28px',
                borderRadius: '4px',
                textDecoration: 'none',
                border: '1px solid rgba(255,255,255,0.4)',
                letterSpacing: '0.01em',
                transition: 'background-color 0.2s ease, color 0.2s ease, border-color 0.2s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = '#ffffff';
                e.currentTarget.style.color = '#17366A';
                e.currentTarget.style.borderColor = '#ffffff';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'transparent';
                e.currentTarget.style.color = '#ffffff';
                e.currentTarget.style.borderColor = 'rgba(255,255,255,0.4)';
              }}
            >
              Contact Us
            </a>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        style={{
          position: 'absolute',
          bottom: '52px',
          left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '4px',
          opacity: indicatorVisible ? 0.7 : 0,
          transition: 'opacity 0.4s ease',
          pointerEvents: 'none',
        }}
      >
        <span
          style={{
            fontFamily: 'var(--font-sans, Inter, sans-serif)',
            fontSize: '10px',
            color: '#ffffff',
            letterSpacing: '0.15em',
            textTransform: 'uppercase',
          }}
        >
          Scroll
        </span>
        <ChevronDown
          size={20}
          color="#ffffff"
          style={{ animation: 'heroScrollBounce 1.6s ease-in-out infinite' }}
        />
      </div>

      {/* Orange decorative strip at bottom */}
      <div
        style={{
          height: '4px',
          width: '100%',
          backgroundColor: '#F28C16',
          flexShrink: 0,
        }}
      />

      {/* Keyframe animation for scroll indicator */}
      <style>{`
        @keyframes heroScrollBounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(6px); }
        }
      `}</style>
    </section>
  );
}
