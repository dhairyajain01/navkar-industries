import { useEffect, useState } from 'react';
import { ChevronDown, Factory, TrendingUp, Users, Truck, ArrowRight } from 'lucide-react';
import { navigateTo } from '../utils/seo';

const BG_IMAGE_URL = '/hero-plant.webp';

const HERO_METRICS = [
  { Icon: TrendingUp, value: '25,000 MT', label: 'Monthly Dispatch Capacity' },
  { Icon: Factory, value: '20+ Units', label: 'Mines & Milling Plants' },
  { Icon: Users, value: '200+ Clients', label: 'National & MNC Buyers' },
  { Icon: Truck, value: 'Pan-India', label: 'Direct Udaipur Logistics' },
];

const QUICK_MINERALS = [
  { name: 'Soapstone Powder', slug: 'soapstone-powder' },
  { name: 'Dolomite Powder', slug: 'dolomite-powder' },
  { name: 'Calcite Powder', slug: 'calcite-powder' },
  { name: 'Quartz Powder', slug: 'quartz-powder' },
];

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
        overflow: 'hidden',
        backgroundColor: '#0e2452',
      }}
    >
      {/* Animated background image layer */}
      <div
        aria-hidden="true"
        className="hero-bg-layer"
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: `url(${BG_IMAGE_URL})`,
          backgroundPosition: 'center',
          backgroundSize: 'cover',
          backgroundRepeat: 'no-repeat',
          pointerEvents: 'none',
        }}
      />

      {/* Gradient overlay */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'linear-gradient(105deg, rgba(12,30,68,0.94) 0%, rgba(23,54,106,0.84) 48%, rgba(15,35,71,0.52) 100%)',
          pointerEvents: 'none',
        }}
      />

      {/* Main content */}
      <div
        style={{
          position: 'relative',
          zIndex: 2,
          flex: 1,
          display: 'flex',
          alignItems: 'center',
          maxWidth: '1240px',
          width: '100%',
          margin: '0 auto',
          padding: '108px 24px 64px',
        }}
      >
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))',
            gap: '40px',
            alignItems: 'center',
            width: '100%',
          }}
        >
          {/* Left column: Headline & CTAs */}
          <div>
            <div
              className="hero-fade-1"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                backgroundColor: 'rgba(242,140,22,0.14)',
                border: '1px solid rgba(242,140,22,0.4)',
                borderRadius: '2px',
                padding: '5px 12px',
                marginBottom: '20px',
              }}
            >
              <span
                style={{
                  width: '7px',
                  height: '7px',
                  borderRadius: '50%',
                  backgroundColor: '#F28C16',
                }}
              />
              <span
                style={{
                  fontFamily: 'var(--font-sans, Inter, sans-serif)',
                  fontSize: '11px',
                  fontWeight: 700,
                  color: '#ffd08f',
                  textTransform: 'uppercase',
                  letterSpacing: '0.16em',
                }}
              >
                Est. 2009 • Udaipur, Rajasthan
              </span>
            </div>

            <h1
              className="hero-fade-2"
              style={{
                fontFamily: 'var(--font-heading, Manrope, sans-serif)',
                fontWeight: 800,
                fontSize: 'clamp(34px, 5.2vw, 64px)',
                lineHeight: 1.08,
                color: '#ffffff',
                margin: 0,
                marginBottom: '22px',
              }}
            >
              Quality Minerals.
              <br />
              Reliable Industrial
              <br />
              Solutions.
            </h1>

            <p
              className="hero-fade-3"
              style={{
                fontFamily: 'var(--font-sans, Inter, sans-serif)',
                fontSize: '16px',
                fontWeight: 400,
                lineHeight: 1.7,
                color: 'rgba(255,255,255,0.8)',
                maxWidth: '520px',
                marginBottom: '30px',
              }}
            >
              Navkar Industries is a dedicated manufacturer and supplier of non-metallic
              industrial minerals, operating automated processing plants in Udaipur to
              deliver consistent quality across India.
            </p>

            {/* CTA Buttons */}
            <div className="hero-fade-4" style={{ display: 'flex', gap: '14px', flexWrap: 'wrap', marginBottom: '24px' }}>
              <a
                href="#products"
                onClick={handleExplore}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  backgroundColor: '#F28C16',
                  color: '#ffffff',
                  fontFamily: 'var(--font-sans, Inter, sans-serif)',
                  fontWeight: 600,
                  fontSize: '15px',
                  padding: '13px 26px',
                  borderRadius: '3px',
                  textDecoration: 'none',
                  letterSpacing: '0.01em',
                  transition: 'background-color 0.2s ease, transform 0.2s ease',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = '#d97a0e';
                  e.currentTarget.style.transform = 'translateY(-2px)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = '#F28C16';
                  e.currentTarget.style.transform = 'translateY(0)';
                }}
              >
                Explore Products
                <ArrowRight size={16} />
              </a>

              <a
                href="#contact"
                onClick={handleContact}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  backgroundColor: 'rgba(255,255,255,0.06)',
                  color: '#ffffff',
                  fontFamily: 'var(--font-sans, Inter, sans-serif)',
                  fontWeight: 600,
                  fontSize: '15px',
                  padding: '13px 26px',
                  borderRadius: '3px',
                  textDecoration: 'none',
                  border: '1px solid rgba(255,255,255,0.38)',
                  letterSpacing: '0.01em',
                  transition: 'background-color 0.2s ease, color 0.2s ease, border-color 0.2s ease',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = '#ffffff';
                  e.currentTarget.style.color = '#17366A';
                  e.currentTarget.style.borderColor = '#ffffff';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.06)';
                  e.currentTarget.style.color = '#ffffff';
                  e.currentTarget.style.borderColor = 'rgba(255,255,255,0.38)';
                }}
              >
                Contact Us
              </a>
            </div>

            {/* Quick mineral links */}
            <div className="hero-fade-4" style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', alignItems: 'center' }}>
              <span style={{ fontSize: '11.5px', color: 'rgba(255,255,255,0.65)', fontFamily: "'Inter', sans-serif", marginRight: '4px' }}>
                Key Minerals:
              </span>
              {QUICK_MINERALS.map((m) => (
                <a
                  key={m.slug}
                  href={`/products/${m.slug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    navigateTo(`/products/${m.slug}`);
                  }}
                  style={{
                    fontSize: '12px',
                    fontWeight: 600,
                    color: 'rgba(255,255,255,0.9)',
                    backgroundColor: 'rgba(255,255,255,0.1)',
                    border: '1px solid rgba(255,255,255,0.18)',
                    padding: '4px 10px',
                    borderRadius: '2px',
                    textDecoration: 'none',
                    fontFamily: "'Inter', sans-serif",
                    transition: 'border-color 0.2s ease, background-color 0.2s ease',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = '#F28C16';
                    e.currentTarget.style.backgroundColor = 'rgba(242,140,22,0.22)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = 'rgba(255,255,255,0.18)';
                    e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.1)';
                  }}
                >
                  {m.name}
                </a>
              ))}
            </div>
          </div>

          {/* Right column: Frosted-glass Industrial Capability Panel */}
          <div
            className="hero-fade-3"
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(2, 1fr)',
              gap: '14px',
            }}
          >
            {HERO_METRICS.map(({ Icon, value, label }) => (
              <div
                key={label}
                className="hero-glass-card"
                style={{
                  borderRadius: '4px',
                  padding: '20px 18px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '10px',
                }}
              >
                <div
                  style={{
                    width: '38px',
                    height: '38px',
                    borderRadius: '3px',
                    backgroundColor: 'rgba(242,140,22,0.16)',
                    border: '1px solid rgba(242,140,22,0.35)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <Icon size={18} color="#F28C16" />
                </div>
                <div>
                  <div
                    style={{
                      fontFamily: "'Manrope', sans-serif",
                      fontSize: '20px',
                      fontWeight: 800,
                      color: '#ffffff',
                      lineHeight: 1.15,
                    }}
                  >
                    {value}
                  </div>
                  <div
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      fontSize: '12.5px',
                      color: 'rgba(255,255,255,0.75)',
                      marginTop: '4px',
                      lineHeight: 1.4,
                    }}
                  >
                    {label}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        style={{
          position: 'relative',
          zIndex: 2,
          paddingBottom: '18px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '4px',
          opacity: indicatorVisible ? 0.75 : 0,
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
          position: 'relative',
          zIndex: 2,
          height: '4px',
          width: '100%',
          backgroundColor: '#F28C16',
          flexShrink: 0,
        }}
      />

      <style>{`
        @keyframes heroScrollBounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(6px); }
        }
      `}</style>
    </section>
  );
}
