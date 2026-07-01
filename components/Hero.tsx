export default function Hero() {
  return (
    <section
      style={{
        background: "#000",
        color: "#fff",
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        flexDirection: "column",
      }}
    >
      <h1
        style={{
          fontSize: "72px",
          letterSpacing: "0.2em",
          margin: 0,
        }}
      >
        CANDYMONTRE
      </h1>

      <p
        style={{
          opacity: 0.7,
          marginTop: "24px",
          fontSize: "20px",
        }}
      >
        The beginning of something beautiful.
      </p>
    </section>
  );
}