import Reveal from '../components/Reveal';

const blocks = [
  {
    image: '/hero-plant.webp',
    alt: 'Industrial ball mill and cyclone separator grinding fine white mineral powder at Navkar Industries',
    heading: 'Mineral Grinding & Processing',
    text: 'Our manufacturing facility is equipped with industrial-grade grinding and milling equipment capable of processing raw mineral blocks into finely graded powders. The grinding process is carefully controlled to achieve the required fineness for each product.',
    imageLeft: true,
  },
  {
    image: '/minerals/calcite-powder.webp',
    alt: 'High-brightness calcite mineral powder sample tested for fineness and whiteness quality',
    heading: 'In-Process Quality Monitoring',
    text: 'Quality checks are integrated at each stage of processing. Raw material selection, in-process checks and final product inspection form part of our standard operating procedure to ensure each batch meets industrial requirements.',
    imageLeft: false,
  },
  {
    image: '/plant-sacks.webp',
    alt: 'Packaged industrial mineral powder HDPE sacks stacked inside Navkar Industries dispatch warehouse',
    heading: 'Packaging & Dispatch',
    text: 'Finished products are packed in industry-standard packaging suitable for safe transportation and storage. We coordinate dispatch logistics to ensure timely delivery to customers across India.',
    imageLeft: true,
  },
];

export default function Manufacturing() {
  return (
    <section
      id="manufacturing"
      style={{ backgroundColor: '#ffffff', padding: '80px 0' }}
    >
      <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '0 24px' }}>
        {/* Section header */}
        <div style={{ textAlign: 'center', marginBottom: '64px' }}>
          <span
            style={{
              display: 'inline-block',
              color: '#F28C16',
              fontFamily: "'Inter', system-ui, sans-serif",
              fontWeight: 600,
              fontSize: '13px',
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              marginBottom: '12px',
            }}
          >
            Manufacturing &amp; Processing
          </span>
          <h2
            style={{
              fontFamily: "'Manrope', system-ui, sans-serif",
              color: '#17366A',
              fontSize: 'clamp(28px, 4vw, 40px)',
              fontWeight: 700,
              lineHeight: 1.2,
              margin: 0,
            }}
          >
            From Raw Material to Finished Product
          </h2>
        </div>

        {/* Alternating blocks */}
        <div className="mfg-blocks" style={{ display: 'flex', flexDirection: 'column', gap: '72px' }}>
          {blocks.map((block, i) => (
            <Reveal key={i} delay={i * 60}>
              <div
                className="mfg-block"
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                  gap: '48px',
                  alignItems: 'center',
                }}
              >
                {/* Image */}
                <div
                  className="img-zoom-wrap"
                  style={{
                    order: block.imageLeft ? 0 : 1,
                    borderRadius: '3px',
                    overflow: 'hidden',
                    aspectRatio: '4/3',
                    backgroundColor: '#f3f4f6',
                    border: '1px solid #e5e7eb',
                  }}
                >
                  <img
                    src={block.image}
                    alt={block.alt}
                    className="img-zoom-formal"
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    display: 'block',
                  }}
                  loading="lazy"
                  decoding="async"
                />
              </div>

              {/* Text */}
              <div
                style={{
                  order: block.imageLeft ? 1 : 0,
                }}
              >
                <h3
                  style={{
                    fontFamily: "'Manrope', system-ui, sans-serif",
                    color: '#17366A',
                    fontSize: '24px',
                    fontWeight: 700,
                    marginBottom: '16px',
                    lineHeight: 1.3,
                  }}
                >
                  {block.heading}
                </h3>
                <p
                  style={{
                    fontFamily: "'Inter', system-ui, sans-serif",
                    color: '#55565A',
                    fontSize: '16px',
                    lineHeight: 1.75,
                    margin: 0,
                  }}
                >
                  {block.text}
                </p>
                <div
                  style={{
                    display: 'inline-block',
                    width: '48px',
                    height: '3px',
                    backgroundColor: '#F28C16',
                    marginTop: '24px',
                    borderRadius: '2px',
                  }}
                />
              </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
