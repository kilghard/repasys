export default function IdHomePage() {
  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        background: "#fafafa",
        color: "#1a1a1a",
        textAlign: "center",
        padding: "2rem",
      }}
    >
      <div
        style={{
          background: "#0f4c3a",
          color: "white",
          padding: "0.75rem 1.5rem",
          borderRadius: "8px",
          fontSize: "0.875rem",
          fontWeight: 600,
          letterSpacing: "0.05em",
          textTransform: "uppercase",
          marginBottom: "1.5rem",
        }}
      >
        Repasys ID
      </div>
      <h1 style={{ fontSize: "2rem", marginBottom: "0.5rem" }}>
        Reusable Packaging Passports
      </h1>
      <p
        style={{
          fontSize: "1rem",
          color: "#666",
          maxWidth: "450px",
          lineHeight: 1.6,
        }}
      >
        Every reusable packaging item has a unique digital passport identified by
        its GS1 GRAI code. Scan the QR code or enter the URL to view the
        passport.
      </p>
      <div
        style={{
          marginTop: "2rem",
          padding: "1.5rem",
          background: "white",
          border: "1px solid #e0e0e0",
          borderRadius: "8px",
          maxWidth: "500px",
          width: "100%",
        }}
      >
        <p style={{ fontSize: "0.875rem", color: "#888", margin: 0 }}>
          Example URL
        </p>
        <code
          style={{
            display: "block",
            marginTop: "0.5rem",
            fontSize: "0.8rem",
            color: "#0f4c3a",
            wordBreak: "break-all",
          }}
        >
          id.repasys.be/8003/05419980660121000jy3661x8fy2fw
        </code>
      </div>
    </div>
  );
}
