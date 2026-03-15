import pritesh from "../assets/pritesh-rane.png";
import sanjana from "../assets/sanjana-ranade.png";
import ankit from "../assets/ankit-chitmirwal.png";

const founders = [
  {
    name: "Pritesh Rane",
    role: "Co-Founder",
    desc: "Leads product and data strategy",
    img: pritesh,
  },
  {
    name: "Sanjana Ranade",
    role: "Co-Founder",
    desc: "Lead market intelligence strategy",
    img: sanjana,
  },
  {
    name: "Ankit Chitmirwal",
    role: "Co-Founder",
    desc: "Leads technology and team execution",
    img: ankit,
  },
];

function LinkedIn() {
  return (
    <div
      style={{
        width: 22,
        height: 22,
        background: "#2563eb",
        borderRadius: 4,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        marginTop: 8,
      }}
    >
      <span style={{ color: "#fff", fontWeight: 700, fontSize: 11 }}>in</span>
    </div>
  );
}

export default function Founders() {
  return (
    <section style={{ background: "#fff", padding: "80px 0" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto", textAlign: "center" }}>
        <p style={{ fontSize: 15, color:  "#111827" }}>Our Founders</p>

        <h2 style={{ fontSize: 28, fontWeight: 700, marginBottom: 10 }}>
          Brains Behind the Innovation
        </h2>

        <p style={{ color: "#6b7280", maxWidth: 500, margin: "0 auto 50px" }}>
          A cross functional team of builders, researchers and operators
          focused on one problem: how to make India's economic data easier to
          explore, trust and act on.
        </p>

        <div style={{ display: "flex", justifyContent: "center", gap: 32 }}>
          {founders.map((f) => (
            <div
              key={f.name}
              style={{
                width: 220,
                padding: 24,
                borderRadius: 16,
                border: "1px solid #e5e7eb",
                background: "#fff",
                textAlign: "center",
              }}
            >
              <img
                src={f.img}
                alt={f.name}
                style={{
                  width: 96,
                  height: 96,
                  borderRadius: "50%",
                  objectFit: "cover",
                  marginBottom: 12,
                }}
              />

              <h3 style={{ fontSize: 16, fontWeight: 600 }}>{f.name}</h3>

              <p style={{ color: "#8b5cf6", fontSize: 13 }}>{f.role}</p>

              <p style={{ fontSize: 13, color: "#6b7280" }}>{f.desc}</p>

              <LinkedIn />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}