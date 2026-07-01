export default function ArchitectureSection() {
  return (
    <section
      style={{
        background: "#0B0B0B",
        color: "#F5F5F2",
        minHeight: "80vh",
        display: "flex",
        alignItems: "center",
        padding: "120px 80px",
      }}
    >
      <div
        style={{
          maxWidth: "820px",
        }}
      >
        <p
          style={{
            fontSize: "18px",
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            opacity: 0.5,
            marginBottom: "32px",
          }}
        >
          Object 001
        </p>

        <h2
          style={{
            fontSize: "56px",
            lineHeight: 1.08,
            fontWeight: 400,
            margin: 0,
            marginBottom: "40px",
          }}
        >
          A watch conceived less as an accessory than as a small architectural
          object for the wrist.
        </h2>

        <p
          style={{
            fontSize: "22px",
            lineHeight: 1.7,
            opacity: 0.72,
            maxWidth: "640px",
          }}
        >
          Candymontre begins with the contrast between precision and desire:
          fine mechanics, soft surfaces, disciplined geometry, and a trace of
          something almost improper.
        </p>
      </div>
    </section>
  );
}