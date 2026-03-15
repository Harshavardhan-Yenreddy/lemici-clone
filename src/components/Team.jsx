import avatar from "../assets/gauri-vyas.png";

function LinkedIn() {
  return (
    <div
      style={{
        width: 18,
        height: 18,
        background: "#2563eb",
        borderRadius: 3,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        marginTop: 6,
      }}
    >
      <span style={{ color: "#fff", fontSize: 10 }}>in</span>
    </div>
  );
}

function Member({ name, role }) {
  return (
    <div style={{ textAlign: "center", width: 110 }}>
      <img
        src={avatar}
        style={{
          width: 70,
          height: 70,
          borderRadius: "50%",
          objectFit: "cover",
          marginBottom: 8,
        }}
      />

      <p style={{ fontSize: 13, fontWeight: 600 }}>{name}</p>

      <p style={{ fontSize: 12, color: "#8b5cf6" }}>{role}</p>

      <LinkedIn />
    </div>
  );
}

function Group({ title, members }) {
  return (
    <div
      style={{
        background: "#f3f0ff",
        borderRadius: 16,
        padding: 24,
      }}
    >
      <p style={{ fontSize: 12, color: "#6b7280", marginBottom: 16 }}>
        {title}
      </p>

      <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
        {members.map((m, i) => (
          <Member key={i} {...m} />
        ))}
      </div>
    </div>
  );
}

export default function Team() {
  const groups = [
    {
      title: "Product & engineering",
      members: [
        { name: "Gauri Vyas", role: "Product Manager" },
        { name: "Yash", role: "Product Manager" },
        { name: "Madhav", role: "Product Manager" },
      ],
    },
    {
      title: "Design and experience",
      members: [
        { name: "Abhishek Bhatt", role: "UX Designer" },
        { name: "Nikita Gulekar", role: "UI Designer" },
        { name: "Sakshi Saini", role: "UI/UX Designer" },
      ],
    },
    {
      title: "Data and research",
      members: [
        { name: "Pritesh Prakash Rane", role: "Founder" },
        { name: "Pritesh Prakash Rane", role: "Founder" },
        { name: "Pritesh Prakash Rane", role: "Founder" },
      ],
    },
    {
      title: "Growth and partnerships",
      members: [
        { name: "Pritesh Prakash Rane", role: "Founder" },
        { name: "Pritesh Prakash Rane", role: "Founder" },
        { name: "Pritesh Prakash Rane", role: "Founder" },
      ],
    },
  ];

  return (
    <section style={{ background: "#f9fafb", padding: "80px 0" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <h2 style={{ fontSize: 24, fontWeight: 700 }}>
          The architects of innovation
        </h2>

        <p style={{ color: "#6b7280", marginBottom: 30 }}>
          Behind the scenes, our researchers, engineers, designers and sector
          specialists are constantly expanding coverage.
        </p>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
          {groups.map((g, i) => (
            <Group key={i} {...g} />
          ))}
        </div>

        <div style={{ textAlign: "center", marginTop: 30 }}>
          <button
            style={{
              border: "1px solid #d1d5db",
              borderRadius: 999,
              padding: "8px 28px",
              background: "#fff",
              color: "#6b7280",
            }}
          >
            View All
          </button>
        </div>
      </div>
    </section>
  );
}