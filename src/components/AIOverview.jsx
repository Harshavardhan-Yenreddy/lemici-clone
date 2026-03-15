export default function AIOverview() {
  return (
    <section style={{ background: "#f8fafc", padding: "80px 0" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "0 48px" }}>

        <p style={{ textAlign: "center", fontSize: 15, color: "#111827", marginBottom: 40 }}>
          Our AI Overview
        </p>

        {/* Main Gradient Card */}
        <div
          style={{
            background: "linear-gradient(135deg,#eef2f7,#ede9fe)",
            borderRadius: 20,
            padding: 48,
            display: "flex",
            gap: 48,
            alignItems: "center",
          }}
        >

          {/* LEFT TEXT */}
          <div style={{ flex: 1, maxWidth: 430 }}>

            <h2 style={{ fontSize: 32, fontWeight: 700, marginBottom: 4 }}>
              Leverage AI to deliver faster,
            </h2>

            <h2 style={{ fontSize: 32, fontWeight: 700, fontStyle: "italic", marginBottom: 18 }}>
              Better Solutions
            </h2>

            <p style={{ fontSize: 14, color: "#6b7280", lineHeight: 1.7, marginBottom: 20 }}>
              Our AI assistant, LeMiCi, sits on top of the LeMiCi data graph.
              It understands entities, relationships and context, so you can:
            </p>

            <ul style={{ marginBottom: 28, paddingLeft: 18 }}>
              <li style={{ marginBottom: 8, fontSize: 14 }}>
                Ask plain language questions about companies, sectors and locations
              </li>
              <li style={{ marginBottom: 8, fontSize: 14 }}>
                Generate shortlists, comparisons and quick summaries
              </li>
              <li style={{ fontSize: 14 }}>
                Move from high level view to row level data without switching tools
              </li>
            </ul>

            <button
              style={{
                background: "linear-gradient(90deg,#7c3aed,#9333ea)",
                color: "#fff",
                border: "none",
                borderRadius: 999,
                padding: "12px 24px",
                fontSize: 14,
                cursor: "pointer",
              }}
            >
              See LeMiCi in action
            </button>
          </div>

          {/* RIGHT CHAT UI */}
          <div style={{ flex: 1, position: "relative" }}>

            {/* Speech Bubble */}
            <div
              style={{
                position: "absolute",
                top: -20,
                left: 30,
                background: "#fff",
                borderRadius: 30,
                padding: "12px 20px",
                fontSize: 13,
                boxShadow: "0 6px 14px rgba(0,0,0,0.12)",
              }}
            >
              Explore the power of AI and how it shapes the future of problem-solving
            </div>

            {/* Chat Container */}
            <div
              style={{
                background: "#fff",
                borderRadius: 14,
                padding: 20,
                boxShadow: "0 6px 14px rgba(0,0,0,0.08)",
              }}
            >

              {/* Header */}
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 14 }}>
                <span style={{ fontWeight: 600 }}>lemici</span>
                <span style={{ color: "#9ca3af" }}>•••</span>
              </div>

              {/* Product Response Card */}
              <div
                style={{
                  border: "1px solid #e5e7eb",
                  borderRadius: 12,
                  padding: 16,
                  fontSize: 13,
                  lineHeight: 1.6,
                  color: "#374151",
                  marginBottom: 16,
                }}
              >
                <strong>Simple Bat - Premium Cricket Bat</strong>

                <ul style={{ marginTop: 6, paddingLeft: 16 }}>
                  <li>Made from high-grade Kashmir/English Willow</li>
                  <li>Thick edges for strong hits</li>
                  <li>Lightweight and easy to handle</li>
                  <li>Shock-absorbent rubber grip</li>
                  <li>Available in multiple sizes</li>
                </ul>
              </div>

              {/* Input Area */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  border: "1px solid #e5e7eb",
                  borderRadius: 20,
                  padding: "8px 12px",
                }}
              >
                <input
                  placeholder="Ask anything"
                  style={{
                    border: "none",
                    outline: "none",
                    flex: 1,
                    fontSize: 13,
                  }}
                />

                <div
                  style={{
                    width: 28,
                    height: 28,
                    borderRadius: "50%",
                    background: "#8b5cf6",
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}