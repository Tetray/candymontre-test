export default function CinematicReveal() {
  return (
    <section
      style={{
        minHeight: "140vh",
        background: "#050505",
        color: "#F5F5F2",
        position: "relative",
      }}
    >
      <div
        style={{
          position: "sticky",
          top: 0,
          height: "100vh",
          display: "grid",
          placeItems: "center",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            width: "62vw",
            height: "62vw",
            maxWidth: "720px",
            maxHeight: "720px",
            borderRadius: "50%",
            background:
              "radial-gradient(circle at 40% 35%, #ffffff 0%, #8c7a64 12%, #1a1714 34%, #050505 68%)",
            filter: "blur(2px)",
            opacity: 0.9,
          }}
        />

        <div
          style={{
            position: "absolute",
            maxWidth: "760px",
            padding: "80px",
            textAlign: "center",
          }}
        >
          <p
            style={{
              fontSize: "14px",
              letterSpacing: "0.28em",
              textTransform: "uppercase",
              opacity: 0.55,
              marginBottom: "28px",
            }}
          >
            First Light
          </p>

          <h2
            style={{
              fontSize: "72px",
              lineHeight: 1,
              fontWeight: 400,
              margin: 0,
            }}
          >
            Precision should not feel cold.
          </h2>
        </div>
      </div>
    </section>
  );
}