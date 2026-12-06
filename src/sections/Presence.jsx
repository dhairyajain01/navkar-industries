import { useState } from 'react';
import { MapPin, Truck, Factory, ShieldCheck } from 'lucide-react';
import Reveal from '../components/Reveal';

const CORRIDORS = [
  { id: 'udaipur', label: 'Udaipur (HQ)', cx: 170, cy: 190, detail: 'Manufacturing Plants, Lab & Bulk Dispatch Hub (5,000 MT/month)' },
  { id: 'gujarat', label: 'Gujarat', cx: 120, cy: 160, detail: 'Morbi Ceramics, Paints, Chemicals & Bathware Supply Corridor' },
  { id: 'maharashtra', label: 'Maharashtra', cx: 100, cy: 220, detail: 'Paints, Plastics, Masterbatches & Construction Hubs' },
  { id: 'north', label: 'Delhi-NCR & North', cx: 150, cy: 90, detail: 'Direct NH-48 Freight to Delhi-NCR, Haryana & Punjab' },
  { id: 'south', label: 'South & Central', cx: 190, cy: 300, detail: 'Scheduled Multi-Axle & Jumbo Bag Industrial Contracts' },
];

const highlights = [
  {
    icon: MapPin,
    title: 'Pan-India Supply',
    text: 'Active distribution channels supplying industrial mineral requirements across multiple regions of India.',
  },
  {
    icon: Truck,
    title: 'Reliable Logistics Coordination',
    text: 'Coordinated transportation and dispatch operations to ensure scheduled, safe deliveries to manufacturing hubs.',
  },
  {
    icon: Factory,
    title: 'Serving Diverse Sectors',
    text: 'Supplying bulk raw materials to ceramics, paints, plastics, construction, agriculture, and foundry industries.',
  },
  {
    icon: ShieldCheck,
    title: 'Consistent Consignment Quality',
    text: 'Quality inspection and standardized packaging protect product properties from our plant to your receiving dock.',
  },
];

export default function Presence() {
  const [activeCorridor, setActiveCorridor] = useState(CORRIDORS[0]);

  return (
    <section
      id="presence"
      style={{ backgroundColor: '#F8F7F4' }}
      className="py-20 px-6"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-14">
          <p
            className="text-xs font-semibold tracking-widest uppercase mb-3"
            style={{ color: '#F28C16', fontFamily: "'Inter', sans-serif" }}
          >
            PAN-INDIA DISTRIBUTION
          </p>
          <h2
            className="text-3xl md:text-4xl font-bold mb-4"
            style={{ color: '#17366A', fontFamily: "'Manrope', sans-serif" }}
          >
            Supplying Industries Across India
          </h2>
          <p
            className="max-w-2xl mx-auto text-base leading-relaxed"
            style={{ color: '#55565A', fontFamily: "'Inter', sans-serif" }}
          >
            From our own manufacturing and mineral processing facility, Navkar Industries fulfills
            orders for manufacturing units, industrial contractors, and processors nationwide.
          </p>
        </div>

        {/* Visual map representation */}
        <div className="flex flex-col lg:flex-row gap-8 items-stretch">
          {/* Schematic India silhouette with industrial styling */}
          <div
            className="flex-shrink-0 w-full lg:w-1/2 flex flex-col justify-center items-center p-5 md:p-8 border"
            style={{
              backgroundColor: '#ffffff',
              borderColor: '#e8e8e8',
              borderRadius: '3px',
              minHeight: 340,
            }}
          >
            <div style={{ textAlign: 'center', marginBottom: '16px' }}>
              <span
                style={{
                  fontSize: '11px',
                  fontWeight: 700,
                  color: '#17366A',
                  letterSpacing: '0.12em',
                  textTransform: 'uppercase',
                  fontFamily: "'Inter', sans-serif",
                }}
              >
                Nationwide Supply Reach
              </span>
            </div>

            <svg
              viewBox="0 0 340 400"
              xmlns="http://www.w3.org/2000/svg"
              className="w-60 h-72 opacity-80"
              aria-label="Schematic outline of India"
            >
              {/* Subtle grid lines background */}
              <defs>
                <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
                  <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#f0efe9" strokeWidth="1" />
                </pattern>
              </defs>
              <rect width="340" height="400" fill="url(#grid)" />

              {/* Schematic India outline */}
              <path
                d="
                  M 150 20
                  L 200 18
                  L 240 30
                  L 270 55
                  L 290 80
                  L 300 110
                  L 310 140
                  L 305 170
                  L 295 195
                  L 310 215
                  L 320 240
                  L 300 265
                  L 275 285
                  L 255 310
                  L 240 340
                  L 220 370
                  L 200 390
                  L 185 370
                  L 175 340
                  L 160 310
                  L 140 285
                  L 110 275
                  L 85 260
                  L 60 240
                  L 45 215
                  L 35 185
                  L 30 155
                  L 35 125
                  L 50 100
                  L 65 75
                  L 90 55
                  L 120 35
                  Z
                "
                fill="#f8f7f4"
                stroke="#17366A"
                strokeWidth="2.5"
                strokeLinejoin="round"
              />

              {/* Connecting supply lines */}
              <path
                className="presence-route-flow"
                d="M 170 190 L 150 90 M 170 190 L 200 130 M 170 190 L 120 160 M 170 190 L 220 190 M 170 190 L 100 220 M 170 190 L 260 230 M 170 190 L 190 300"
                stroke="#F28C16"
                strokeWidth="1.4"
                strokeDasharray="4 4"
                opacity="0.75"
              />

              {/* Central manufacturing hub marker */}
              <circle cx="170" cy="190" r="7" fill="#F28C16" />
              <circle className="presence-hub-ring" cx="170" cy="190" r="13" fill="none" stroke="#F28C16" strokeWidth="1.5" opacity="0.6" />

              {/* Distribution markers */}
              {[
                [150, 90],
                [200, 130],
                [120, 160],
                [220, 190],
                [260, 230],
                [100, 220],
                [190, 300],
              ].map(([cx, cy], i) => {
                const isSelected = activeCorridor.cx === cx && activeCorridor.cy === cy;
                return (
                  <circle
                    key={i}
                    cx={cx}
                    cy={cy}
                    r={isSelected ? '6.5' : '4'}
                    fill={isSelected ? '#08733D' : '#17366A'}
                  />
                );
              })}

              {/* Center label */}
              <text
                x="170"
                y="218"
                textAnchor="middle"
                fontSize="10"
                fill="#17366A"
                fontFamily="'Manrope', sans-serif"
                fontWeight="700"
                letterSpacing="1"
              >
                SUPPLY NETWORK
              </text>
            </svg>

            {/* Interactive Corridor Pills */}
            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '6px', marginTop: '12px' }}>
              {CORRIDORS.map((c) => {
                const active = activeCorridor.id === c.id;
                return (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => setActiveCorridor(c)}
                    style={{
                      padding: '5px 10px',
                      fontSize: '11.5px',
                      fontWeight: 600,
                      fontFamily: "'Inter', sans-serif",
                      borderRadius: '2px',
                      cursor: 'pointer',
                      border: `1px solid ${active ? '#17366A' : '#dcdad3'}`,
                      backgroundColor: active ? '#17366A' : '#F8F7F4',
                      color: active ? '#ffffff' : '#55565A',
                      transition: 'all 160ms ease',
                    }}
                  >
                    {c.label}
                  </button>
                );
              })}
            </div>

            <p
              style={{
                fontSize: '12.5px',
                color: '#17366A',
                fontWeight: 600,
                fontFamily: "'Inter', sans-serif",
                marginTop: '10px',
                textAlign: 'center',
              }}
            >
              {activeCorridor.detail}
            </p>
          </div>

          {/* Reach highlights */}
          <div className="w-full lg:w-1/2 flex flex-col justify-between gap-4">
            {highlights.map(({ icon: Icon, title, text }, idx) => (
              <Reveal key={title} delay={idx * 65}>
                <div
                  className="flex gap-4 items-start p-5 border card-hover-formal"
                  style={{
                    backgroundColor: '#ffffff',
                    borderColor: '#e8e8e8',
                    borderRadius: '3px',
                  }}
                >
                  <div
                    className="flex-shrink-0 w-11 h-11 flex items-center justify-center"
                    style={{
                      backgroundColor: '#17366A',
                      borderRadius: '2px',
                    }}
                  >
                    <Icon size={20} color="#F28C16" strokeWidth={1.75} />
                  </div>
                  <div>
                    <h3
                      className="text-base font-bold mb-1"
                      style={{ color: '#17366A', fontFamily: "'Manrope', sans-serif" }}
                    >
                      {title}
                    </h3>
                    <p className="text-sm leading-relaxed" style={{ color: '#55565A', fontFamily: "'Inter', sans-serif", margin: 0 }}>
                      {text}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
