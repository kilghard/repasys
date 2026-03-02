function parseGRAI(code: string) {
  // GRAI-170 structure after AI 8003:
  // Indicator (1 digit) + Company Prefix + Asset Type (13 digits total) + Check Digit (1) + Serial (up to 16 chars)
  // Total fixed part: 14 digits, then variable serial

  if (code.length < 14) return null;

  const indicator = code[0];
  const companyPrefixAndAssetType = code.slice(1, 13);
  const checkDigit = code[13];
  const serial = code.slice(14) || null;

  return {
    full: code,
    indicator,
    companyPrefixAndAssetType,
    checkDigit,
    serial,
    grai: code.slice(0, 14),
  };
}

export default async function PassportPage({
  params,
}: {
  params: Promise<{ path: string[] }>;
}) {
  const { path } = await params;
  const ai = path[0]; // Application Identifier, e.g. "8003"
  const code = path.slice(1).join("/"); // The rest of the path

  if (ai !== "8003") {
    return <ErrorPage message={`Unsupported GS1 Application Identifier: (${ai}). Only (8003) GRAI is supported.`} />;
  }

  if (!code) {
    return <ErrorPage message="Incomplete GRAI code. Please provide the full identifier including the serial number." />;
  }

  const parsed = parseGRAI(code);

  if (!parsed) {
    return <ErrorPage message={`Invalid GRAI code: "${code}". The code must be at least 14 characters.`} />;
  }

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#fafafa",
        padding: "2rem",
      }}
    >
      <div
        style={{
          maxWidth: "600px",
          margin: "0 auto",
        }}
      >
        <div
          style={{
            background: "#0f4c3a",
            color: "white",
            padding: "0.5rem 1rem",
            borderRadius: "8px",
            fontSize: "0.75rem",
            fontWeight: 600,
            letterSpacing: "0.05em",
            textTransform: "uppercase",
            display: "inline-block",
            marginBottom: "1rem",
          }}
        >
          Packaging Passport
        </div>

        <h1 style={{ fontSize: "1.5rem", margin: "0 0 0.25rem 0", color: "#1a1a1a" }}>
          Reusable Packaging Item
        </h1>
        <p style={{ color: "#888", fontSize: "0.875rem", margin: "0 0 2rem 0" }}>
          GS1 GRAI Identifier
        </p>

        <Section title="GS1 Element String">
          <Row label="Application Identifier" value={`(${ai}) GRAI`} />
          <Row label="Full Code" value={parsed.full} mono />
        </Section>

        <Section title="Parsed GRAI-170 Fields">
          <Row label="Indicator" value={parsed.indicator} />
          <Row label="Company Prefix + Asset Type" value={parsed.companyPrefixAndAssetType} mono />
          <Row label="Check Digit" value={parsed.checkDigit} />
          <Row label="Serial Component" value={parsed.serial || "—"} mono />
        </Section>

        <Section title="Identifiers">
          <Row label="GRAI (without serial)" value={parsed.grai} mono />
          {parsed.serial && (
            <Row label="GRAI (with serial)" value={parsed.full} mono />
          )}
        </Section>

        <div
          style={{
            marginTop: "2rem",
            padding: "1rem",
            background: "#f0f7f4",
            borderRadius: "8px",
            border: "1px solid #d0e8db",
            fontSize: "0.8rem",
            color: "#555",
            lineHeight: 1.6,
          }}
        >
          This is a digital passport for a reusable packaging asset identified
          by GS1 GRAI (Global Returnable Asset Identifier) standard (AI 8003).
        </div>
      </div>
    </div>
  );
}

function ErrorPage({ message }: { message: string }) {
  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        background: "#fafafa",
        padding: "2rem",
        textAlign: "center",
      }}
    >
      <div
        style={{
          background: "#fee",
          border: "1px solid #fcc",
          borderRadius: "8px",
          padding: "2rem",
          maxWidth: "500px",
        }}
      >
        <h1 style={{ fontSize: "1.25rem", color: "#c33", marginTop: 0 }}>
          Invalid Request
        </h1>
        <p style={{ color: "#666", lineHeight: 1.6 }}>{message}</p>
      </div>
    </div>
  );
}

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div
      style={{
        background: "white",
        border: "1px solid #e0e0e0",
        borderRadius: "8px",
        marginBottom: "1rem",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          padding: "0.75rem 1rem",
          borderBottom: "1px solid #e0e0e0",
          fontSize: "0.75rem",
          fontWeight: 600,
          color: "#888",
          textTransform: "uppercase",
          letterSpacing: "0.05em",
        }}
      >
        {title}
      </div>
      <div>{children}</div>
    </div>
  );
}

function Row({
  label,
  value,
  mono,
}: {
  label: string;
  value: string;
  mono?: boolean;
}) {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "0.625rem 1rem",
        borderBottom: "1px solid #f0f0f0",
        fontSize: "0.875rem",
      }}
    >
      <span style={{ color: "#666" }}>{label}</span>
      <span
        style={{
          color: "#1a1a1a",
          fontWeight: 500,
          fontFamily: mono ? "monospace" : "inherit",
          wordBreak: "break-all",
          textAlign: "right",
          marginLeft: "1rem",
        }}
      >
        {value}
      </span>
    </div>
  );
}
