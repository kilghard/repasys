export default function HomePage() {
  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        background: "linear-gradient(135deg, #0f4c3a 0%, #1a7a5a 50%, #2d9b6e 100%)",
        color: "white",
        textAlign: "center",
        padding: "2rem",
      }}
    >
      <h1 style={{ fontSize: "3rem", marginBottom: "0.5rem", fontWeight: 700 }}>
        Repasys
      </h1>
      <p style={{ fontSize: "1.25rem", opacity: 0.9, maxWidth: "500px" }}>
        Reusable Packaging System
      </p>
      <div
        style={{
          marginTop: "3rem",
          padding: "2rem",
          background: "rgba(255,255,255,0.1)",
          borderRadius: "12px",
          maxWidth: "500px",
        }}
      >
        <p style={{ fontSize: "1rem", lineHeight: 1.6 }}>
          Track and manage reusable packaging assets with GS1 standard
          identifiers. Each packaging item gets a unique digital passport
          accessible via its GRAI code.
        </p>
      </div>
    </div>
  );
}
