import banner from "../assets/bannerpic.png";

export default function Hero() {
  return (
    <section
      className="relative overflow-hidden"
      style={{
        backgroundImage: `url(${banner})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        paddingTop: 64,
      }}
    >
      {/* Dark overlay */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "rgba(0,0,0,0.55)",
        }}
      />

      <div
        className="mx-auto flex items-center justify-between relative"
        style={{ maxWidth: 1100, padding: "56px 48px 64px" }}
      >
        {/* Left */}
        <div style={{ maxWidth: 500 }}>
          <p
            style={{
              fontSize: 11,
              color: "#d1d5db",
              marginBottom: 10,
              letterSpacing: "0.02em",
            }}
          >
            About LeMiCi
          </p>

          <h1
            style={{
              fontSize: 36,
              fontWeight: 700,
              color: "#ffffff",
              lineHeight: 1.18,
              marginBottom: 16,
              letterSpacing: "-0.5px",
            }}
          >
            AI gives you Intelligence
            <br />
            Not just Information
          </h1>

          <p
            style={{
              fontSize: 13.5,
              color: "#d1d5db",
              lineHeight: 1.75,
              marginBottom: 28,
              maxWidth: 430,
              fontWeight: 400,
            }}
          >
            LeMiCi turns scattered public records, sector reports and local
            signals into structured intelligence that organisations can actually
            use. Our AI sits on top of deep India data so every search feels
            like talking to a domain aware analyst, not a generic chatbot.
          </p>

          <div className="flex items-center gap-3">
            <button
              style={{
                background: "#fff",
                color: "#111827",
                border: "none",
                borderRadius: 999,
                padding: "9px 20px",
                fontSize: 13,
                fontWeight: 500,
                cursor: "pointer",
                letterSpacing: "-0.1px",
              }}
            >
              Discover our platform
            </button>

            <button
              style={{
                background: "transparent",
                color: "#fff",
                border: "1px solid rgba(255,255,255,0.5)",
                borderRadius: 999,
                padding: "9px 20px",
                fontSize: 13,
                fontWeight: 500,
                cursor: "pointer",
                letterSpacing: "-0.1px",
              }}
            >
              Meet the team
            </button>
          </div>
        </div>

        {/* Right spacing (keeps layout same as design) */}
        <div style={{ width: 280, height: 200 }} />
      </div>
    </section>
  );
}