import { useState, useEffect } from 'react';
import { FileText, CheckCircle2, X, Search } from 'lucide-react';
import { products } from '../data/products';
import WhatsAppChoice from '../components/WhatsAppChoice';
import Reveal from '../components/Reveal';
import { navigateTo } from '../utils/seo';

function ProductModal({ product, onClose }) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, [onClose]);

  if (!product) return null;

  return (
    <div
      className="modal-backdrop-in"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      onClick={onClose}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: 'rgba(15, 23, 42, 0.7)',
        backdropFilter: 'blur(4px)',
        zIndex: 9999,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '16px',
      }}
    >
      <div
        className="modal-card-in"
        onClick={(e) => e.stopPropagation()}
        style={{
          backgroundColor: '#ffffff',
          borderRadius: '4px',
          maxWidth: '620px',
          width: '100%',
          maxHeight: '86vh',
          overflowY: 'auto',
          boxShadow: '0 20px 40px rgba(0, 0, 0, 0.25)',
          border: '1px solid #e5e7eb',
          position: 'relative',
        }}
      >
        {/* Modal Header */}
        <div
          style={{
            padding: '14px 20px',
            borderBottom: '1px solid #e5e7eb',
            display: 'flex',
            alignItems: 'flex-start',
            justifyContent: 'space-between',
            gap: '16px',
            backgroundColor: '#F8F7F4',
          }}
        >
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
              <span
                style={{
                  fontSize: '11px',
                  fontWeight: 700,
                  color: '#08733D',
                  backgroundColor: '#eaf5ee',
                  padding: '2px 8px',
                  borderRadius: '2px',
                  textTransform: 'uppercase',
                  letterSpacing: '0.05em',
                  fontFamily: "'Inter', sans-serif",
                }}
              >
                Manufactured Mineral
              </span>
              <span style={{ fontSize: '11px', color: '#55565A', fontFamily: "'Inter', sans-serif" }}>
                Navkar Industries, Udaipur
              </span>
            </div>
            <h3
              id="modal-title"
              style={{
                fontFamily: "'Manrope', sans-serif",
                color: '#17366A',
                fontSize: '20px',
                fontWeight: 800,
                margin: 0,
              }}
            >
              {product.name}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            style={{
              background: '#ffffff',
              border: '1px solid #e5e7eb',
              borderRadius: '50%',
              width: '36px',
              height: '36px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              color: '#55565A',
              transition: 'all 0.2s ease',
              flexShrink: 0,
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = '#17366A';
              e.currentTarget.style.color = '#ffffff';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = '#ffffff';
              e.currentTarget.style.color = '#55565A';
            }}
          >
            <X size={18} />
          </button>
        </div>

        {/* Modal Body */}
        <div style={{ padding: '18px 20px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '18px', marginBottom: '16px' }}>
            <div
              style={{
                aspectRatio: '16/10',
                borderRadius: '3px',
                overflow: 'hidden',
                backgroundColor: '#17366A',
                position: 'relative',
              }}
            >
              <img
                src={product.image}
                alt={`${product.name} — ${product.form} manufactured by Navkar Industries`}
                decoding="async"
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            </div>

            <div>
              <h4 style={{ fontFamily: "'Manrope', sans-serif", fontSize: '14px', fontWeight: 700, color: '#17366A', marginBottom: '8px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                Technical Overview
              </h4>
              <p style={{ color: '#55565A', fontSize: '14px', lineHeight: 1.65, fontFamily: "'Inter', sans-serif", margin: 0 }}>
                {product.description}
              </p>
            </div>
          </div>

          {/* Technical Specifications Matrix */}
          <div
            style={{
              backgroundColor: '#F8F7F4',
              border: '1px solid #edece8',
              borderRadius: '3px',
              padding: '12px 14px',
              marginBottom: '14px',
            }}
          >
            <h4 style={{ fontFamily: "'Manrope', sans-serif", fontSize: '13px', fontWeight: 700, color: '#17366A', marginBottom: '12px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              Supply & Specifications Data
            </h4>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '12px', fontSize: '13px', fontFamily: "'Inter', sans-serif" }}>
              <div>
                <span style={{ color: '#55565A', fontWeight: 600, display: 'block', fontSize: '12px' }}>Physical Form:</span>
                <span style={{ color: '#17366A', fontWeight: 600 }}>{product.form}</span>
              </div>
              <div>
                <span style={{ color: '#55565A', fontWeight: 600, display: 'block', fontSize: '12px' }}>Packaging Options:</span>
                <span style={{ color: '#17366A', fontWeight: 600 }}>{product.packaging}</span>
              </div>
              <div>
                <span style={{ color: '#55565A', fontWeight: 600, display: 'block', fontSize: '12px' }}>Dispatch Origin:</span>
                <span style={{ color: '#17366A', fontWeight: 600 }}>Udaipur Processing Plant</span>
              </div>
              <div>
                <span style={{ color: '#55565A', fontWeight: 600, display: 'block', fontSize: '12px' }}>Supply Coverage:</span>
                <span style={{ color: '#17366A', fontWeight: 600 }}>Pan-India Commercial Freight</span>
              </div>
            </div>
          </div>

          {/* Applications */}
          <div style={{ marginBottom: '14px' }}>
            <h4 style={{ fontFamily: "'Manrope', sans-serif", fontSize: '13px', fontWeight: 700, color: '#17366A', marginBottom: '8px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              Target Industrial Applications
            </h4>
            <p style={{ color: '#55565A', fontSize: '13.5px', lineHeight: 1.6, fontFamily: "'Inter', sans-serif", margin: 0 }}>
              {product.primaryIndustries}
            </p>
          </div>

          {/* Quality Assurance Note */}
          <div
            style={{
              display: 'flex',
              alignItems: 'flex-start',
              gap: '10px',
              padding: '10px 14px',
              backgroundColor: '#eaf5ee',
              border: '1px solid #cce8d5',
              borderRadius: '3px',
              marginBottom: '16px',
            }}
          >
            <CheckCircle2 size={18} color="#08733D" style={{ flexShrink: 0, marginTop: '2px' }} />
            <span style={{ fontSize: '12.5px', color: '#08733D', fontWeight: 600, fontFamily: "'Inter', sans-serif", lineHeight: 1.5 }}>
              {product.specNote}
            </span>
          </div>

          {/* Modal Actions */}
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px', flexWrap: 'wrap' }}>
            <button
              type="button"
              onClick={onClose}
              style={{
                padding: '10px 20px',
                backgroundColor: '#ffffff',
                border: '1px solid #d1d5db',
                borderRadius: '3px',
                color: '#55565A',
                fontSize: '13px',
                fontWeight: 600,
                cursor: 'pointer',
                fontFamily: "'Inter', sans-serif",
              }}
            >
              Close
            </button>
            <WhatsAppChoice label="Contact on WhatsApp" productName={product.name} padding="10px 20px" fontSize="13px" iconSize={16} align="right" />
          </div>
        </div>
      </div>
    </div>
  );
}

function ProductCard({ product, onOpenModal }) {
  const [hovered, setHovered] = useState(false);
  const [imgError, setImgError] = useState(false);

  return (
    <div
      className="card-hover-formal"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        backgroundColor: '#ffffff',
        border: `1px solid ${hovered ? '#17366A' : '#e5e7eb'}`,
        borderRadius: '4px',
        overflow: 'hidden',
        boxShadow: '0 2px 6px rgba(0,0,0,0.04)',
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
      }}
    >
      {/* Product image */}
      <div
        onClick={() => onOpenModal(product)}
        style={{
          position: 'relative',
          aspectRatio: '16/10',
          overflow: 'hidden',
          backgroundColor: '#eef1f6',
          cursor: 'pointer',
        }}
        title="Click to view full specifications"
      >
        {imgError ? (
          <div
            style={{
              width: '100%',
              height: '100%',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              backgroundColor: '#17366A',
              color: '#ffffff',
              padding: '16px',
              textAlign: 'center',
            }}
          >
            <span style={{ fontSize: '11px', color: '#F28C16', letterSpacing: '0.12em', textTransform: 'uppercase', fontWeight: 700, marginBottom: '4px' }}>
              Industrial Mineral
            </span>
            <span style={{ fontSize: '16px', fontWeight: 700, fontFamily: "'Manrope', sans-serif" }}>
              {product.name}
            </span>
          </div>
        ) : (
          <img
            src={product.image}
            alt={`${product.name} — ${product.form} manufactured by Navkar Industries`}
            onError={() => setImgError(true)}
            loading="lazy"
            decoding="async"
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              display: 'block',
              transition: 'transform 0.4s ease',
              transform: hovered ? 'scale(1.03)' : 'scale(1)',
            }}
          />
        )}
        <div
          style={{
            position: 'absolute',
            bottom: 0,
            left: 0,
            right: 0,
            height: '3px',
            backgroundColor: hovered ? '#F28C16' : 'transparent',
            transition: 'background-color 0.2s ease',
          }}
        />
      </div>

      {/* Card body */}
      <div
        style={{
          padding: '20px',
          display: 'flex',
          flexDirection: 'column',
          flexGrow: 1,
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '8px', marginBottom: '8px' }}>
          <h3
            style={{
              fontFamily: "'Manrope', system-ui, sans-serif",
              color: '#17366A',
              fontSize: '17px',
              fontWeight: 700,
              lineHeight: 1.3,
              margin: 0,
            }}
          >
            <a
              href={`/products/${product.slug}`}
              onClick={(e) => {
                e.preventDefault();
                navigateTo(`/products/${product.slug}`);
              }}
              style={{ color: 'inherit', textDecoration: 'none' }}
            >
              {product.name}
            </a>
          </h3>
          <span
            style={{
              fontSize: '11px',
              fontWeight: 600,
              color: '#08733D',
              backgroundColor: '#eaf5ee',
              padding: '2px 8px',
              borderRadius: '2px',
              whiteSpace: 'nowrap',
              fontFamily: "'Inter', sans-serif",
            }}
          >
            Manufactured
          </span>
        </div>

        <p
          style={{
            color: '#55565A',
            fontSize: '13.5px',
            lineHeight: 1.6,
            fontFamily: "'Inter', sans-serif",
            marginBottom: '16px',
            minHeight: '44px',
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
          }}
        >
          {product.shortDescription}
        </p>

        {/* Product details / specifications summary */}
        <div
          style={{
            backgroundColor: '#F8F7F4',
            border: '1px solid #edece8',
            borderRadius: '2px',
            padding: '12px',
            marginBottom: '16px',
            display: 'flex',
            flexDirection: 'column',
            gap: '6px',
            fontSize: '12px',
            fontFamily: "'Inter', sans-serif",
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', gap: '8px' }}>
            <span style={{ color: '#55565A', fontWeight: 600 }}>Form:</span>
            <span style={{ color: '#17366A', fontWeight: 500, textAlign: 'right' }}>{product.form}</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', gap: '8px' }}>
            <span style={{ color: '#55565A', fontWeight: 600 }}>Supply Area:</span>
            <span style={{ color: '#17366A', fontWeight: 500, textAlign: 'right' }}>Pan-India</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', gap: '8px' }}>
            <span style={{ color: '#55565A', fontWeight: 600 }}>Packaging:</span>
            <span style={{ color: '#17366A', fontWeight: 500, textAlign: 'right' }}>Standard / Bulk</span>
          </div>
        </div>

        {/* Actions: Quick specs popup + crawlable dedicated product page link */}
        <div style={{ marginTop: 'auto', display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <button
            type="button"
            onClick={() => onOpenModal(product)}
            style={{
              width: '100%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px',
              backgroundColor: hovered ? '#10264b' : '#17366A',
              border: 'none',
              borderRadius: '2px',
              padding: '10px 12px',
              cursor: 'pointer',
              color: '#ffffff',
              fontSize: '13px',
              fontWeight: 600,
              fontFamily: "'Inter', sans-serif",
              transition: 'background-color 0.2s ease',
            }}
          >
            <FileText size={15} color="#F28C16" />
            View Details &amp; Specifications
          </button>
          <a
            href={`/products/${product.slug}`}
            onClick={(e) => {
              e.preventDefault();
              navigateTo(`/products/${product.slug}`);
            }}
            style={{
              display: 'block',
              textAlign: 'center',
              fontSize: '12px',
              fontWeight: 600,
              color: '#08733D',
              textDecoration: 'none',
              fontFamily: "'Inter', sans-serif",
              padding: '4px 0',
            }}
          >
            Open {product.name} Page →
          </a>
        </div>
      </div>
    </div>
  );
}

const INDUSTRY_FILTERS = [
  { key: 'all', label: 'All Minerals', match: [] },
  { key: 'paints', label: 'Paints & Coatings', match: ['Paint', 'Coatings'] },
  { key: 'ceramics', label: 'Ceramics & Glass', match: ['Ceramics', 'Glass'] },
  { key: 'plastics', label: 'Plastics & Rubber', match: ['Plastics', 'Rubber', 'Masterbatches'] },
  { key: 'construction', label: 'Construction & Foundry', match: ['Construction', 'Foundry', 'Steel'] },
  { key: 'agri', label: 'Agriculture & Filtration', match: ['Agriculture', 'Agricultural', 'Water Filtration'] },
];

export default function Products() {
  // Modal state: for viewing full technical datasheet in popup
  const [modalProduct, setModalProduct] = useState(null);
  const [showAllMobile, setShowAllMobile] = useState(false);
  const [activeFilter, setActiveFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const currentFilter = INDUSTRY_FILTERS.find((f) => f.key === activeFilter) || INDUSTRY_FILTERS[0];
  const q = searchQuery.trim().toLowerCase();
  const filteredProducts = products.filter((p) => {
    const matchesTab =
      activeFilter === 'all' ||
      currentFilter.match.some((kw) => p.primaryIndustries.toLowerCase().includes(kw.toLowerCase()));
    if (!matchesTab) return false;
    if (!q) return true;
    return (
      p.name.toLowerCase().includes(q) ||
      p.form.toLowerCase().includes(q) ||
      p.primaryIndustries.toLowerCase().includes(q) ||
      p.shortDescription.toLowerCase().includes(q)
    );
  });

  return (
    <section
      id="products"
      style={{ backgroundColor: '#F8F7F4', padding: '80px 0' }}
    >
      <div
        style={{
          maxWidth: '1280px',
          margin: '0 auto',
          padding: '0 24px',
        }}
      >
        {/* Section header */}
        <Reveal className="section-header-compact" style={{ textAlign: 'center', marginBottom: '56px' }}>
          <p
            style={{
              color: '#F28C16',
              fontSize: '12px',
              fontWeight: 700,
              letterSpacing: '0.15em',
              textTransform: 'uppercase',
              marginBottom: '12px',
              fontFamily: "'Inter', sans-serif",
            }}
          >
            OUR PRODUCTS
          </p>
          <h2
            style={{
              fontFamily: "'Manrope', system-ui, sans-serif",
              color: '#17366A',
              fontSize: 'clamp(28px, 4vw, 42px)',
              fontWeight: 800,
              lineHeight: 1.2,
              marginBottom: '16px',
            }}
          >
            Industrial Mineral Catalogue
          </h2>
          <p
            style={{
              color: '#55565A',
              fontSize: '16px',
              lineHeight: 1.7,
              fontFamily: "'Inter', sans-serif",
              maxWidth: '680px',
              margin: '0 auto',
            }}
          >
            Navkar Industries manufactures and supplies a comprehensive range of industrial
            mineral powders, granules and natural stone from our own processing facility.
          </p>
        </Reveal>

        {/* Instant Search + Result Count */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '12px',
            marginBottom: '18px',
          }}
        >
          <div style={{ position: 'relative', width: '100%', maxWidth: '380px' }}>
            <Search
              size={16}
              color="#55565A"
              style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }}
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search mineral or industry (e.g. paint, silica, ceramic)..."
              aria-label="Search industrial minerals"
              style={{
                width: '100%',
                padding: '10px 14px 10px 38px',
                borderRadius: '3px',
                border: '1px solid #d7d4cc',
                backgroundColor: '#ffffff',
                fontSize: '13.5px',
                fontFamily: "'Inter', sans-serif",
                color: '#17366A',
                outline: 'none',
              }}
            />
          </div>
          <span
            style={{
              fontSize: '12px',
              fontWeight: 600,
              color: '#55565A',
              backgroundColor: '#ffffff',
              border: '1px solid #e5e7eb',
              padding: '7px 12px',
              borderRadius: '2px',
              fontFamily: "'Inter', sans-serif",
            }}
          >
            Showing {filteredProducts.length} of {products.length} minerals
          </span>
        </div>

        {/* Industry Application Filter Tabs */}
        <div
          className="mobile-product-filters"
          role="tablist"
          aria-label="Filter minerals by target industry"
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'center',
            gap: '8px',
            marginBottom: '32px',
          }}
        >
          {INDUSTRY_FILTERS.map((f) => {
            const selected = activeFilter === f.key;
            return (
              <button
                key={f.key}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => {
                  setActiveFilter(f.key);
                  setShowAllMobile(false);
                }}
                style={{
                  padding: '8px 14px',
                  borderRadius: '2px',
                  fontSize: '12.5px',
                  fontWeight: 600,
                  fontFamily: "'Inter', sans-serif",
                  cursor: 'pointer',
                  border: `1px solid ${selected ? '#17366A' : '#dcdad3'}`,
                  backgroundColor: selected ? '#17366A' : '#ffffff',
                  color: selected ? '#ffffff' : '#55565A',
                  transition: 'all 180ms ease',
                }}
              >
                {f.label}
              </button>
            );
          })}
        </div>

        {/* Product grid */}
        {filteredProducts.length === 0 ? (
          <div
            style={{
              textAlign: 'center',
              backgroundColor: '#ffffff',
              border: '1px solid #e5e7eb',
              borderRadius: '4px',
              padding: '36px 20px',
            }}
          >
            <p style={{ fontFamily: "'Manrope', sans-serif", fontSize: '16px', fontWeight: 700, color: '#17366A', marginBottom: '10px' }}>
              No minerals match "{searchQuery}"
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setActiveFilter('all');
              }}
              style={{
                backgroundColor: '#17366A',
                color: '#ffffff',
                border: 'none',
                borderRadius: '2px',
                padding: '8px 18px',
                fontSize: '13px',
                fontWeight: 600,
                cursor: 'pointer',
              }}
            >
              Reset Filters
            </button>
          </div>
        ) : (
        <div
          key={`${activeFilter}-${q}`}
          className={`filter-grid-animate${showAllMobile || activeFilter !== 'all' || q ? '' : ' products-collapsed'}`}
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 280px), 1fr))',
            gap: '24px',
            alignItems: 'stretch', // all cards compact and equal height
          }}
        >
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onOpenModal={(prod) => setModalProduct(prod)}
            />
          ))}
        </div>
        )}

        {/* Mobile Show All / Less toggle (only when showing All Minerals without search) */}
        {activeFilter === 'all' && !q && (
          <div className="mobile-show-toggle" style={{ justifyContent: 'center', marginTop: '20px' }}>
            <button
              type="button"
              onClick={() => setShowAllMobile((v) => !v)}
              style={{
                backgroundColor: '#17366A',
                color: '#ffffff',
                border: 'none',
                borderRadius: '3px',
                padding: '11px 24px',
                fontSize: '13.5px',
                fontWeight: 600,
                fontFamily: "'Inter', sans-serif",
                cursor: 'pointer',
              }}
            >
              {showAllMobile ? 'Show Fewer Products' : `View All ${products.length} Products (${products.length - 4} more)`}
            </button>
          </div>
        )}
      </div>

      {/* Full Technical Datasheet Modal */}
      {modalProduct && (
        <ProductModal
          product={modalProduct}
          onClose={() => setModalProduct(null)}
        />
      )}
    </section>
  );
}
