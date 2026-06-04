import { BitcoinPrice, BlockHeight, HalvingCountdown } from "bitcoin-widgets";

const THEMES = [
  "minimal",
  "classic",
  "tech-dark",
  "tech-light",
  "terminal",
] as const;

const pageStyle: React.CSSProperties = {
  fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", monospace',
  maxWidth: 1100,
  margin: "2rem auto",
  padding: "0 1.5rem",
  background: "#1a1a1a",
  minHeight: "100vh",
  color: "#f0f0f0",
};

const sectionStyle: React.CSSProperties = {
  marginBottom: "3rem",
};

const sectionTitle: React.CSSProperties = {
  fontSize: 14,
  letterSpacing: "0.2em",
  textTransform: "uppercase",
  color: "#f0f0f0",
  marginBottom: "1.25rem",
  borderLeft: "3px solid #f7931a",
  paddingLeft: "0.6rem",
};

const rowStyle: React.CSSProperties = {
  display: "flex",
  flexWrap: "wrap",
  gap: "1.5rem",
  alignItems: "flex-start",
};

const cellStyle: React.CSSProperties = {
  display: "flex",
  flexDirection: "column",
  alignItems: "flex-start",
  gap: 8,
};

const themeLabel: React.CSSProperties = {
  fontSize: 12.5,
  color: "#f0f0f0",
  letterSpacing: "0.1em",
  textTransform: "uppercase",
};

const loadingBoxStyle: React.CSSProperties = {
  display: "inline-flex",
  alignItems: "center",
  gap: 8,
  background: "#1e2a1e",
  border: "1px solid #2d4a2d",
  borderRadius: 8,
  padding: "12px 16px",
  color: "#6bcc6b",
  fontSize: 14,
  fontFamily: "monospace",
};

const errorBoxStyle: React.CSSProperties = {
  display: "inline-flex",
  alignItems: "center",
  gap: 8,
  background: "#2a1e1e",
  border: "1px solid #4a2d2d",
  borderRadius: 8,
  padding: "12px 16px",
  color: "#ef4444",
  fontSize: 14,
  fontFamily: "monospace",
};

const customCardStyle: React.CSSProperties = {
  display: "inline-block",
  background: "#0d0d0d",
  border: "1px solid #2a2a2a",
  borderRadius: 8,
  padding: "12px 16px",
  fontFamily: "monospace",
  minWidth: 160,
};

export default function App() {
  return (
    <div style={pageStyle}>
      <h1
        style={{
          fontSize: 22.5,
          fontWeight: 700,
          color: "#f7931a",
          marginBottom: "0.25rem",
        }}
      >
        bitcoin-widgets
      </h1>
      <p style={{ fontSize: 15, color: "#f0f0f0", marginBottom: "2.5rem" }}>
        Theme showcase — pass <code style={{ color: "#f0f0f0" }}>theme="…"</code>{" "}
        to any widget
      </p>

      <div style={sectionStyle}>
        <div style={sectionTitle}>BitcoinPrice</div>
        <div style={rowStyle}>
          {THEMES.map((t) => (
            <div key={t} style={cellStyle}>
              <span style={themeLabel}>{t}</span>
              <BitcoinPrice theme={t} />
            </div>
          ))}
        </div>
      </div>

      <div style={sectionStyle}>
        <div style={sectionTitle}>BlockHeight</div>
        <div style={rowStyle}>
          {THEMES.map((t) => (
            <div key={t} style={cellStyle}>
              <span style={themeLabel}>{t}</span>
              <BlockHeight theme={t} />
            </div>
          ))}
        </div>
      </div>

      <div style={sectionStyle}>
        <div style={sectionTitle}>HalvingCountdown</div>
        <div style={rowStyle}>
          {THEMES.map((t) => (
            <div key={t} style={cellStyle}>
              <span style={themeLabel}>{t}</span>
              <HalvingCountdown theme={t} />
            </div>
          ))}
        </div>
      </div>

      <div
        style={{
          ...sectionStyle,
          borderTop: "1px solid #2a2a2a",
          paddingTop: "1.5rem",
        }}
      >
        <div style={sectionTitle}>Custom render prop — loading · error · data</div>
        <p style={{ fontSize: 14, color: "#a0a0a0", marginBottom: "1.5rem", lineHeight: 1.6 }}>
          Pass a function as <code style={{ color: "#f7931a" }}>children</code> to control
          all three states. The loading state flashes briefly on first load — the error state
          is simulated at the end of the row.
        </p>
        <div style={rowStyle}>
          <div style={cellStyle}>
            <span style={themeLabel}>BitcoinPrice · custom</span>
            <BitcoinPrice>
              {(data, loading, error) => {
                if (loading) return <div style={loadingBoxStyle}>⏳ Fetching BTC price…</div>;
                if (error) return <div style={errorBoxStyle}>⚠ {error.message}</div>;
                return (
                  <div style={customCardStyle}>
                    <div style={{ fontSize: 11, color: "#888", marginBottom: 4 }}>BITCOIN PRICE</div>
                    <div style={{ fontSize: 28, color: "#f7931a", fontWeight: 700 }}>
                      ${data!.usd.toLocaleString()}
                    </div>
                  </div>
                );
              }}
            </BitcoinPrice>
          </div>
          <div style={cellStyle}>
            <span style={themeLabel}>BlockHeight · custom</span>
            <BlockHeight>
              {(data, loading, error) => {
                if (loading) return <div style={loadingBoxStyle}>⏳ Fetching block…</div>;
                if (error) return <div style={errorBoxStyle}>⚠ {error.message}</div>;
                return (
                  <div style={customCardStyle}>
                    <div style={{ fontSize: 11, color: "#888", marginBottom: 4 }}>CHAIN TIP</div>
                    <div style={{ fontSize: 28, color: "#60a5fa", fontWeight: 700 }}>
                      #{data!.height.toLocaleString()}
                    </div>
                  </div>
                );
              }}
            </BlockHeight>
          </div>
          <div style={cellStyle}>
            <span style={themeLabel}>HalvingCountdown · custom</span>
            <HalvingCountdown>
              {(data, loading, error) => {
                if (loading) return <div style={loadingBoxStyle}>⏳ Fetching halving…</div>;
                if (error) return <div style={errorBoxStyle}>⚠ {error.message}</div>;
                return (
                  <div style={customCardStyle}>
                    <div style={{ fontSize: 11, color: "#888", marginBottom: 4 }}>BLOCKS TO HALVING</div>
                    <div style={{ fontSize: 28, color: "#a78bfa", fontWeight: 700 }}>
                      {data!.blocksUntilHalving.toLocaleString()}
                    </div>
                    {data!.estimatedTimestamp != null && (
                      <div style={{ fontSize: 11, color: "#666", marginTop: 4 }}>
                        est. {new Date(data!.estimatedTimestamp).toLocaleDateString()}
                      </div>
                    )}
                  </div>
                );
              }}
            </HalvingCountdown>
          </div>
          <div style={cellStyle}>
            <span style={themeLabel}>Error state (simulated)</span>
            <div style={errorBoxStyle}>⚠ Network request failed</div>
          </div>
        </div>
      </div>

      <div
        style={{
          ...sectionStyle,
          borderTop: "1px solid #2a2a2a",
          paddingTop: "1.5rem",
        }}
      >
        <div style={sectionTitle}>styleOverrides example</div>
        <div style={rowStyle}>
          <div style={cellStyle}>
            <span style={themeLabel}>BlockHeight — all slots</span>
            <BlockHeight
              theme="classic"
              styleOverrides={{
                container: { background: "#000d1a", borderColor: "#003080" },
                label: { color: "#7ec9ff" },
                valueRow: { background: "rgba(0,48,128,0.15)", borderRadius: 8, padding: "4px" },
                unit: { color: "#2479c8", borderColor: "#0033ff" },
                digit: { borderColor: "blue", color: "cyan", textShadow: "0 0 10px blue" },
              }}
            />
          </div>
          <div style={cellStyle}>
            <span style={themeLabel}>BitcoinPrice — all slots</span>
            <BitcoinPrice
              theme="tech-dark"
              styleOverrides={{
                container: { background: "#22051e", borderColor: "#57003a" },
                label: { color: "#ffbefc" },
                valueRow: { background: "rgba(87,0,58,0.25)", borderRadius: 8, padding: "4px" },
                unit: { color: "#e87be1", textShadow: "0 0 8px #5c014b" },
                digit: { color: "#f71ae8", textShadow: "0 0 8px rgba(26,41,247,0.8)", borderColor: "#57003a" },
                change: { fontWeight: 700, letterSpacing: "0.08em" },
              }}
            />
          </div>
          <div style={cellStyle}>
            <span style={themeLabel}>HalvingCountdown — all slots</span>
            <HalvingCountdown
              theme="classic"
              styleOverrides={{
                container: { background: "#1a0a35", borderRadius: 16, borderColor: "#7c3aed" },
                label: { color: "#c084fc" },
                valueRow: { background: "rgba(124,58,237,0.15)", borderRadius: 8, padding: "4px" },
                unit: { color: "#a855f7", borderColor: "#7c3aed" },
                digit: { borderColor: "#7c3aed", color: "#d8b4fe", textShadow: "0 0 8px #7c3aed" },
                meta: { color: "#a855f7", fontSize: 11, letterSpacing: "0.05em" },
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
