import img1 from "../assets/reason1.png";
import img2 from "../assets/reason2.png";
import img3 from "../assets/reason3.png";

const reasons = [
  {
    title: "AI powered business intelligence, built on real data",
    desc: "Our AI is grounded in a structured India dataset, not generic web scraping. That means answers that match company records, filings...",
    iconBg: "#ede9fe",
    icon: "🧠",
    img: img1,
  },
  {
    title: "Context rich coverage across India’s economy",
    desc: "From startups and SMEs to large enterprises, government schemes and local clusters, we connect the dots so you see how...",
    iconBg: "#d1fae5",
    icon: "📍",
    img: img2,
  },
  {
    title: "Local first, research backed approach",
    desc: "We blend public records with on the ground research, partner inputs and domain expertise, constantly refining quality...",
    iconBg: "#fde68a",
    icon: "📦",
    img: img3,
  },
];

export default function Reasons() {
  return (
    <section style={{ background: "#f9fafb", padding: "80px 0" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "0 48px" }}>
        
        <h2 style={{
          fontSize: 28,
          fontWeight: 700,
          marginBottom: 36
        }}>
          Three reasons teams <br /> choose LeMiCi
        </h2>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(3,1fr)",
          gap: 24
        }}>
          
          {reasons.map((r) => (
            <div
              key={r.title}
              style={{
                background: "#fff",
                border: "1px solid #e5e7eb",
                borderRadius: 16,
                padding: 24,
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
              }}
            >
              
              <div>
                {/* icon */}
                <div
                  style={{
                    width: 48,
                    height: 48,
                    borderRadius: "50%",
                    background: r.iconBg,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 20,
                    marginBottom: 14,
                  }}
                >
                  {r.icon}
                </div>

                {/* title */}
                <h3 style={{
                  fontSize: 16,
                  fontWeight: 600,
                  marginBottom: 10
                }}>
                  {r.title}
                </h3>

                {/* description */}
                <p style={{
                  fontSize: 13,
                  color: "#6b7280",
                  lineHeight: 1.6,
                  marginBottom: 12
                }}>
                  {r.desc}
                  <span style={{ color: "#2563eb", cursor: "pointer" }}>
                    Read More
                  </span>
                </p>
              </div>

              {/* bottom image */}
              <img
                src={r.img}
                alt="preview"
                style={{
                  width: "100%",
                  height: 140,
                  objectFit: "cover",
                  borderRadius: 12,
                }}
              />
            </div>
          ))}

        </div>
      </div>
    </section>
  );
}