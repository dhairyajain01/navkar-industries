import Reveal from '../components/Reveal';

const steps = [
  'Raw Material Inspection',
  'Grinding Process Control',
  'In-Process Quality Check',
  'Particle Size Verification',
  'Final Dispatch Inspection',
];

export default function Quality() {
  return (
    <section
      id="quality"
      style={{ backgroundColor: '#ffffff', padding: '80px 0' }}
    >
      <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '0 24px' }}>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '64px',
            alignItems: 'center',
          }}
        >
          {/* LEFT — text */}
          <div>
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
              Quality Assurance
            </span>
            <h2
              style={{
                fontFamily: "'Manrope', system-ui, sans-serif",
                color: '#17366A',
                fontSize: 'clamp(26px, 3.5vw, 38px)',
                fontWeight: 700,
                lineHeight: 1.2,
                margin: '0 0 24px 0',
              }}
            >
              Consistent Quality at Every Stage
            </h2>
            <p
              style={{
                fontFamily: "'Inter', system-ui, sans-serif",
                color: '#55565A',
                fontSize: '16px',
                lineHeight: 1.75,
                marginBottom: '20px',
              }}
            >
              At Navkar Industries, quality is embedded into every step of our manufacturing process. From the selection of raw mineral inputs to the final inspection before dispatch, we follow systematic procedures to ensure each product meets industrial requirements.
            </p>
            <p
              style={{
                fontFamily: "'Inter', system-ui, sans-serif",
                color: '#55565A',
                fontSize: '16px',
                lineHeight: 1.75,
                margin: 0,
              }}
            >
              Our in-house quality monitoring covers raw material assessment, in-process checks and batch-level product inspection, allowing us to maintain consistent product characteristics across supply batches.
            </p>
          </div>

          {/* RIGHT — step list */}
          <div>
            {steps.map((step, i) => {
              const isLast = i === steps.length - 1;
              return (
                <Reveal key={i} delay={i * 65}>
                <div
                  style={{ display: 'flex', alignItems: 'flex-start', gap: '16px' }}
                >
                  {/* Number + connector */}
                  <div
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      flexShrink: 0,
                    }}
                  >
                    {/* Number square */}
                    <div
                      style={{
                        width: '36px',
                        height: '36px',
                        backgroundColor: '#17366A',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        borderRadius: '3px',
                        flexShrink: 0,
                      }}
                    >
                      <span
                        style={{
                          color: '#ffffff',
                          fontFamily: "'Manrope', system-ui, sans-serif",
                          fontWeight: 700,
                          fontSize: '14px',
                          lineHeight: 1,
                        }}
                      >
                        {i + 1}
                      </span>
                    </div>
                    {/* Vertical connector line */}
                    {!isLast && (
                      <div
                        style={{
                          width: '2px',
                          flex: 1,
                          minHeight: '28px',
                          backgroundColor: '#e0e5ef',
                          margin: '4px 0',
                        }}
                      />
                    )}
                  </div>

                  {/* Step label */}
                  <div
                    style={{
                      paddingTop: '6px',
                      paddingBottom: isLast ? '0' : '28px',
                    }}
                  >
                    <p
                      style={{
                        fontFamily: "'Inter', system-ui, sans-serif",
                        color: '#1a1a1a',
                        fontSize: '16px',
                        fontWeight: 500,
                        lineHeight: 1.4,
                        margin: 0,
                      }}
                    >
                      {step}
                    </p>
                  </div>
                </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
