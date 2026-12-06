import Reveal from '../components/Reveal';

const milestones = [
  {
    year: '2009',
    title: 'Establishment & First Processing Plant',
    text: 'Commenced non-metallic mineral operations with the commissioning of our first dedicated talc and mineral processing facility with a capacity of 500+ MT per month.',
  },
  {
    year: '2010',
    title: 'Capacity Multiplication & Product Expansion',
    text: 'Multiplied monthly production output and expanded the product portfolio to include dolomite, calcite, quartz, feldspar, and specialized mineral powders.',
  },
  {
    year: '2024',
    title: 'Govt. Recognition & Automated Modernization',
    text: 'Awarded for Best Mining Operation by the Government of Rajasthan. Completely modernized plants with digital processing, automated milling systems, and advanced laboratories.',
  },
];

export default function Milestones() {
  return (
    <section
      id="milestones"
      style={{ backgroundColor: '#ffffff' }}
      className="py-12 md:py-20 px-4 md:px-6"
    >
      <div className="max-w-4xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-16">
          <p
            className="text-xs font-semibold tracking-widest uppercase mb-3"
            style={{ color: '#F28C16', fontFamily: "'Inter', sans-serif" }}
          >
            ACHIEVEMENTS & MILESTONES
          </p>
          <h2
            className="text-3xl md:text-4xl font-bold"
            style={{ color: '#17366A', fontFamily: "'Manrope', sans-serif" }}
          >
            Our 17-Year Growth Journey
          </h2>
          <p
            className="text-sm mt-3 max-w-lg mx-auto"
            style={{ color: '#55565A', fontFamily: "'Inter', sans-serif" }}
          >
            Milestones tracing our evolution into one of Rajasthan's leading automated industrial mineral producers.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Center connector line — hidden on mobile */}
          <div
            className="hidden md:block absolute left-1/2 top-0 bottom-0 -translate-x-1/2"
            style={{ width: 2, backgroundColor: '#e5e3de' }}
          />

          <div className="flex flex-col gap-10">
            {milestones.map((item, idx) => {
              const isLeft = idx % 2 === 0;
              return (
                <Reveal key={idx} delay={idx * 70}>
                <div
                  className="relative flex flex-col md:flex-row items-start md:items-center gap-6"
                >
                  {/* Left slot (desktop) */}
                  <div className="hidden md:flex justify-end w-5/12 order-1">
                    {isLeft && (
                      <div
                        className="p-5 border text-right"
                        style={{
                          backgroundColor: '#ffffff',
                          borderColor: '#e8e8e8',
                          borderRadius: '3px',
                          maxWidth: 320,
                          boxShadow: '0 2px 8px rgba(0,0,0,0.03)',
                        }}
                      >
                        <h3
                          className="text-base font-bold mb-1"
                          style={{ color: '#17366A', fontFamily: "'Manrope', sans-serif" }}
                        >
                          {item.title}
                        </h3>
                        <p
                          className="text-sm leading-relaxed"
                          style={{ color: '#55565A', fontFamily: "'Inter', sans-serif", margin: 0 }}
                        >
                          {item.text}
                        </p>
                      </div>
                    )}
                  </div>

                  {/* Center year badge */}
                  <div className="hidden md:flex order-2 w-2/12 justify-center">
                    <div
                      className="w-16 h-12 flex items-center justify-center text-xs font-bold z-10"
                      style={{
                        backgroundColor: '#17366A',
                        color: '#F28C16',
                        fontFamily: "'Manrope', sans-serif",
                        border: '2px solid #F28C16',
                        borderRadius: '2px',
                        flexShrink: 0,
                        letterSpacing: '0.05em',
                      }}
                    >
                      {item.year}
                    </div>
                  </div>

                  {/* Right slot (desktop) */}
                  <div className="hidden md:flex justify-start w-5/12 order-3">
                    {!isLeft && (
                      <div
                        className="p-5 border text-left"
                        style={{
                          backgroundColor: '#ffffff',
                          borderColor: '#e8e8e8',
                          borderRadius: '3px',
                          maxWidth: 320,
                          boxShadow: '0 2px 8px rgba(0,0,0,0.03)',
                        }}
                      >
                        <h3
                          className="text-base font-bold mb-1"
                          style={{ color: '#17366A', fontFamily: "'Manrope', sans-serif" }}
                        >
                          {item.title}
                        </h3>
                        <p
                          className="text-sm leading-relaxed"
                          style={{ color: '#55565A', fontFamily: "'Inter', sans-serif", margin: 0 }}
                        >
                          {item.text}
                        </p>
                      </div>
                    )}
                  </div>

                  {/* Mobile layout */}
                  <div
                    className="flex md:hidden gap-4 items-start w-full pl-4"
                    style={{ borderLeft: '3px solid #17366A' }}
                  >
                    <div>
                      <span
                        className="inline-block text-xs font-bold mb-2 px-3 py-1"
                        style={{
                          backgroundColor: '#17366A',
                          color: '#F28C16',
                          fontFamily: "'Manrope', sans-serif",
                          borderRadius: '2px',
                        }}
                      >
                        {item.year}
                      </span>
                      <h3
                        className="text-base font-bold mb-1"
                        style={{ color: '#17366A', fontFamily: "'Manrope', sans-serif" }}
                      >
                        {item.title}
                      </h3>
                      <p
                        className="text-sm leading-relaxed"
                        style={{ color: '#55565A', fontFamily: "'Inter', sans-serif", margin: 0 }}
                      >
                        {item.text}
                      </p>
                    </div>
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
