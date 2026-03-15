import joinus from "../assets/joinus.png";

export default function JoinUs() {
  return (
    <section
      style={{
        padding: "80px 0",
        background: "#f9fafb",
      }}
    >
      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "0 48px" }}>
        
        {/* Banner */}
        <div
          style={{
            backgroundImage: `url(${joinus})`,
            backgroundSize: "cover",
            backgroundPosition: "right center",
            borderRadius: 24,
            padding: "60px 70px",
            color: "#fff",
            position: "relative",
            overflow: "hidden",
          }}
        >
          
          {/* Dark overlay */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              background:
                "linear-gradient(90deg, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.65) 40%, rgba(0,0,0,0.15) 100%)",
              borderRadius: 24,
            }}
          />

          {/* Content */}
          <div style={{ position: "relative", maxWidth: 520 }}>
            <h2
              style={{
                fontSize: 32,
                fontWeight: 700,
                marginBottom: 16,
              }}
            >
              Join Us
            </h2>

            <p
              style={{
                fontSize: 14,
                lineHeight: 1.7,
                color: "#d1d5db",
                marginBottom: 22,
              }}
            >
              We are always looking for people who are curious about how India
              works and excited to build new tools around data and AI. Whether
              you come from research, engineering, design or industry, if you
              enjoy messy problems and collaborative teams, we would love to
              hear from you.
            </p>

            <ul
              style={{
                marginBottom: 26,
                paddingLeft: 18,
                lineHeight: 1.8,
                color: "#e5e7eb",
                fontSize: 14,
              }}
            >
              <li>Work at the intersection of data, AI and economic research</li>
              <li>Ship visible work that powers real products and decisions</li>
              <li>Learn across sectors, not just one narrow niche</li>
            </ul>

            <div style={{ display: "flex", gap: 18 }}>
              <button
                style={{
                  background: "#fff",
                  color: "#111827",
                  border: "none",
                  borderRadius: 999,
                  padding: "10px 22px",
                  fontWeight: 500,
                  cursor: "pointer",
                }}
              >
                View open roles
              </button>

              <a
                href="#"
                style={{
                  color: "#60a5fa",
                  textDecoration: "none",
                  fontWeight: 500,
                }}
              >
                Write to Us →
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}