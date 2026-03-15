import logo from "../assets/logo.png";

export default function Footer() {
  return (
    <footer style={{ background: "#f9fafb", padding: "70px 0 30px" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "0 40px" }}>

        {/* TOP GRID */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1.4fr 1fr 1fr 1fr",
            gap: 40,
            marginBottom: 50,
          }}
        >
          {/* LEFT COLUMN */}
          <div>
            <img src={logo} alt="lemici" style={{ width: 150, marginBottom: 10 }} />

            <p style={{ fontSize: 12, color: "#6b7280", marginBottom: 20 }}>
              Bengaluru | Mumbai | Hyderabad | Gurgaon
            </p>

            <h2
              style={{
                fontSize: 26,
                fontWeight: 700,
                color: "#14b8a6",
                marginBottom: 20,
              }}
            >
              Don’t be a Stranger
            </h2>

            <p style={{ fontSize: 12, color: "#6b7280" }}>Newsletter</p>

            <h3
              style={{
                fontSize: 16,
                fontWeight: 700,
                color: "#f59e0b",
                marginBottom: 6,
              }}
            >
              Stay in the loop
            </h3>

            <p style={{ fontSize: 12, color: "#6b7280", marginBottom: 12 }}>
              Select topics and stay current with our latest insights
            </p>

            <div style={{ display: "flex", gap: 10 }}>
              <input
                placeholder="Email"
                style={{
                  border: "1px solid #e5e7eb",
                  borderRadius: 20,
                  padding: "8px 14px",
                  fontSize: 13,
                  flex: 1,
                }}
              />

              <button
                style={{
                  background: "#7c3aed",
                  color: "#fff",
                  border: "none",
                  borderRadius: 20,
                  padding: "8px 18px",
                  fontSize: 13,
                  cursor: "pointer",
                }}
              >
                Subscribe
              </button>
            </div>
          </div>

          {/* OFFERINGS */}
          <div>
            <h4 style={{ fontWeight: 600, marginBottom: 14 }}>Offerings</h4>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 6 }}>
              <p>Startup Zone</p>
              <p>Government Navigator</p>

              <p>Franchise Zone</p>
              <p>Market & Industry Research</p>

              <p>Software Hunt</p>
              <p>eB2B Marketplace</p>

              <p>Business Directory</p>
              <p>Industry Solution</p>
            </div>
          </div>

          {/* CONNECT */}
          <div>
            <h4 style={{ fontWeight: 600, marginBottom: 14 }}>Connect</h4>

            <p>Contact</p>
            <p>Careers</p>
            <p>About Us</p>
            <p>Blogs</p>
          </div>

          {/* DISCOVER */}
          <div>
            <h4 style={{ fontWeight: 600, marginBottom: 14 }}>Discover</h4>

            <p>Experts</p>
            <p>Associations</p>
            <p>Events</p>
            <p>Professionals</p>
          </div>
        </div>

        {/* SOCIAL ICONS */}
        <div style={{ display: "flex", justifyContent: "flex-end", gap: 14, marginBottom: 30 }}>
          {["IG", "F", "T", "Y", "IN"].map((icon, i) => (
            <div
              key={i}
              style={{
                width: 36,
                height: 36,
                borderRadius: "50%",
                background: "#ede9fe",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 12,
                color: "#6b7280",
              }}
            >
              {icon}
            </div>
          ))}
        </div>

        {/* BOTTOM */}
        <div
          style={{
            borderTop: "1px solid #e5e7eb",
            paddingTop: 20,
            display: "flex",
            justifyContent: "space-between",
            fontSize: 12,
            color: "#9ca3af",
          }}
        >
          <p>
            Copyright © 2025 LeMiCi. All rights reserved. Empowering Local
            Businesses with Digital Growth.
          </p>

          <div style={{ display: "flex", gap: 18 }}>
            <p>FAQ</p>
            <p>Privacy Policy</p>
            <p>Cookie preferences</p>
            <p>Local language information</p>
            <p>Term of Use</p>
            <p>Accessibility Statement</p>
          </div>
        </div>
      </div>
    </footer>
  );
}