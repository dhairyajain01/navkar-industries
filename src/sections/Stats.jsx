import { Layers, TrendingUp, Users, Factory } from 'lucide-react';
import Reveal from '../components/Reveal';

const stats = [
  {
    icon: Layers,
    value: '17 Years',
    label: 'Industry Experience',
    note: 'Established in 2009 in non-metallic minerals',
  },
  {
    icon: TrendingUp,
    value: '25,000 MT',
    label: 'Monthly Dispatch Volume',
    note: 'Continuous bulk supply capacity across India',
  },
  {
    icon: Users,
    value: '200+ Companies',
    label: 'Corporate Clients Served',
    note: 'Supplying premier national & multinational brands',
  },
  {
    icon: Factory,
    value: '20+ Units',
    label: 'Mines & Processing Facilities',
    note: 'Integrated automated processing plants & warehouses',
  },
];

export default function Stats() {
  return (
    <section
      id="capacity"
      style={{ backgroundColor: '#17366A' }}
      className="py-20 px-6"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-14">
          <p
            className="text-xs font-semibold tracking-widest uppercase mb-3"
            style={{ color: '#F28C16', fontFamily: "'Inter', sans-serif" }}
          >
            PRODUCTION &amp; OPERATIONAL SCALE
          </p>
          <h2
            className="text-3xl md:text-4xl font-bold"
            style={{ color: '#ffffff', fontFamily: "'Manrope', sans-serif" }}
          >
            Manufacturing Power in Numbers
          </h2>
          <p
            className="text-sm mt-3 max-w-xl mx-auto"
            style={{ color: 'rgba(255,255,255,0.7)', fontFamily: "'Inter', sans-serif" }}
          >
            Verified capacity and infrastructure delivering reliable mineral processing, bulk storage, and pan-India dispatch.
          </p>
        </div>

        {/* Stat blocks */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map(({ icon: Icon, value, label, note }, i) => (
            <Reveal key={label} delay={i * 70}>
              <div
                className="relative flex flex-col items-center text-center p-8 h-full"
                style={{
                  backgroundColor: 'rgba(255,255,255,0.04)',
                  border: '1px solid rgba(255,255,255,0.1)',
                  borderRadius: '3px',
                  transition: 'border-color 240ms ease, background-color 240ms ease',
                }}
              >
              {/* Top orange accent line */}
              <div
                className="absolute top-0 left-0 right-0"
                style={{ height: '3px', backgroundColor: '#F28C16' }}
              />

              {/* Icon */}
              <div
                className="mt-2 mb-5 w-12 h-12 flex items-center justify-center"
                style={{
                  backgroundColor: 'rgba(242,140,22,0.12)',
                  borderRadius: '2px',
                  border: '1px solid rgba(242,140,22,0.25)',
                }}
              >
                <Icon size={24} color="#F28C16" strokeWidth={1.75} />
              </div>

              {/* Value */}
              <p
                className="text-2xl md:text-3xl font-extrabold mb-2 leading-none"
                style={{ color: '#ffffff', fontFamily: "'Manrope', sans-serif" }}
              >
                {value}
              </p>

              {/* Label */}
              <p
                className="text-sm font-semibold mb-1"
                style={{ color: '#F28C16', fontFamily: "'Manrope', sans-serif" }}
              >
                {label}
              </p>

              {/* Note */}
              <p
                className="text-xs"
                style={{ color: 'rgba(255,255,255,0.6)', fontFamily: "'Inter', sans-serif" }}
              >
                {note}
              </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
