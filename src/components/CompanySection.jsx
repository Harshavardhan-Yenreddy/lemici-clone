// CompanySection: white bg, "Company" label, 2-col: heading+paragraph | bullet list
const bullets = [
  '20M+ public company and organisation profiles',
  '300K+ plus enriched contact and decision makers',
  '70 plus data sources stitched into one model',
  '170 plus sectors and micro clusters mapped across India',
];

export default function CompanySection() {
  return (
    <section style={{ background: '#fff', padding: '56px 0' }}>
      <div style={{ maxWidth: 1100, margin: '0 auto', padding: '0 48px' }}>
        <p style={{ fontSize: 12, color:  "#111827", marginBottom: 12, letterSpacing: '0.02em' }}>
          Company
        </p>
        <div className="flex gap-16">
          {/* Left */}
          <div style={{ flex: '1', maxWidth: 400 }}>
            <h2
              style={{
                fontSize: 22,
                fontWeight: 700,
                color: '#111827',
                lineHeight: 1.3,
                marginBottom: 14,
                letterSpacing: '-0.3px',
              }}
            >
              Designed to help you make data driven decisions
            </h2>
            <p style={{ fontSize: 13, color: '#6b7280', lineHeight: 1.75, fontWeight: 400 }}>
              LeMiCi is built on an intelligence model that helps market investors, investment banks
              and institutions. We combine structured data, thematic research and AI tools so teams
              can answer real questions about sectors, companies and programs without digging through
              dozens of disconnected sources.
            </p>
          </div>

          {/* Right */}
          <div style={{ flex: '1', paddingTop: 4 }}>
            <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: 11 }}>
              {bullets.map((b) => (
                <li key={b} style={{ display: 'flex', gap: 8, fontSize: 13, color: '#374151', lineHeight: 1.6 }}>
                  <span style={{ color: '#9ca3af', flexShrink: 0, marginTop: 1 }}>•</span>
                  {b}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
