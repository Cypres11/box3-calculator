import { useState } from "react";

const HEFFINGSVRIJ = 57000;
const BELASTING_TARIEF = 0.36;

const formatEuro = (val) =>
  new Intl.NumberFormat("nl-NL", { style: "currency", currency: "EUR", maximumFractionDigits: 0 }).format(val);

const InputField = ({ label, value, onChange, hint }) => (
  <div style={{ marginBottom: "1.2rem" }}>
    <label style={{ display: "block", fontSize: "0.78rem", fontFamily: "'DM Mono', monospace", letterSpacing: "0.08em", color: "#8a9bb0", marginBottom: "0.4rem", textTransform: "uppercase" }}>
      {label}
    </label>
    <div style={{ position: "relative" }}>
      <span style={{ position: "absolute", left: "14px", top: "50%", transform: "translateY(-50%)", color: "#4a90d9", fontFamily: "'DM Mono', monospace", fontSize: "1rem", pointerEvents: "none" }}>€</span>
      <input
        type="number"
        min="0"
        value={value}
        onChange={(e) => onChange(Number(e.target.value) || 0)}
        style={{
          width: "100%", boxSizing: "border-box",
          padding: "0.75rem 0.75rem 0.75rem 2.2rem",
          background: "rgba(255,255,255,0.04)",
          border: "1px solid rgba(74,144,217,0.25)",
          borderRadius: "10px",
          color: "#e8f0ff",
          fontFamily: "'DM Mono', monospace",
          fontSize: "1rem",
          outline: "none",
          transition: "border-color 0.2s",
        }}
        onFocus={e => e.target.style.borderColor = "#4a90d9"}
        onBlur={e => e.target.style.borderColor = "rgba(74,144,217,0.25)"}
      />
    </div>
    {hint && <p style={{ margin: "0.3rem 0 0", fontSize: "0.72rem", color: "#5a7090", fontFamily: "Georgia, serif", fontStyle: "italic" }}>{hint}</p>}
  </div>
);

const ResultRow = ({ label, value, highlight, sub }) => (
  <div style={{
    display: "flex", justifyContent: "space-between", alignItems: "center",
    padding: sub ? "0.4rem 0" : "0.65rem 0",
    borderBottom: "1px solid rgba(255,255,255,0.05)",
    opacity: sub ? 0.7 : 1,
  }}>
    <span style={{ fontFamily: sub ? "Georgia, serif" : "'DM Mono', monospace", fontSize: sub ? "0.82rem" : "0.85rem", color: sub ? "#7a90a8" : "#a0b8d0", fontStyle: sub ? "italic" : "normal" }}>{label}</span>
    <span style={{
      fontFamily: "'DM Mono', monospace",
      fontSize: highlight ? "1.3rem" : "0.9rem",
      fontWeight: highlight ? "700" : "400",
      color: highlight ? "#4af0a0" : value < 0 ? "#f07070" : "#c8e0ff",
    }}>
      {formatEuro(value)}
    </span>
  </div>
);

export default function Box3Calculator() {
  const [aandelenBegin, setAandelenBegin] = useState(20000);
  const [aandelenEind, setAandelenEind] = useState(23500);
  const [dividend, setDividend] = useState(400);
  const [transactiekosten, setTransactiekosten] = useState(50);
  const [spaargeld, setSpaargeld] = useState(50000);
  const [spaarrente, setSpaarrente] = useState(1000);
  const [overigVermogen, setOverigVermogen] = useState(0);
  const [overigRendement, setOverigRendement] = useState(0);
  const [partner, setPartner] = useState(false);

  const heffingsvrij = partner ? HEFFINGSVRIJ * 2 : HEFFINGSVRIJ;

  const koerswinst = aandelenEind - aandelenBegin;
  const aandelenRendement = koerswinst + dividend - transactiekosten;
  const totaalVermogen = aandelenEind + spaargeld + overigVermogen;
  const totaalRendement = aandelenRendement + spaarrente + overigRendement;
  const belastbaarVermogen = Math.max(0, totaalVermogen - heffingsvrij);
  const belastbaarRendement = belastbaarVermogen > 0
    ? totaalRendement * (belastbaarVermogen / totaalVermogen)
    : 0;
  const belasting = Math.max(0, belastbaarRendement * BELASTING_TARIEF);
  const effectiefPercentage = totaalVermogen > 0 ? (totaalRendement / totaalVermogen * 100).toFixed(2) : 0;

  return (
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(135deg, #060d1a 0%, #0d1e35 50%, #091628 100%)",
      fontFamily: "Georgia, serif",
      padding: "2rem 1rem",
      display: "flex",
      alignItems: "flex-start",
      justifyContent: "center",
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Mono:ital,wght@0,300;0,400;0,500;1,300&display=swap');
        * { box-sizing: border-box; }
        input[type=number]::-webkit-inner-spin-button { -webkit-appearance: none; }
        input[type=number] { -moz-appearance: textfield; }
        .card { background: rgba(255,255,255,0.03); border: 1px solid rgba(74,144,217,0.15); border-radius: 16px; padding: 1.5rem; }
        .toggle { cursor: pointer; user-select: none; }
        .toggle:hover { opacity: 0.8; }
      `}</style>

      <div style={{ width: "100%", maxWidth: "760px" }}>

        {/* Header */}
        <div style={{ marginBottom: "2rem", paddingBottom: "1.5rem", borderBottom: "1px solid rgba(74,144,217,0.2)" }}>
          <div style={{ display: "flex", alignItems: "baseline", gap: "1rem", marginBottom: "0.4rem" }}>
            <span style={{ fontFamily: "'DM Mono', monospace", fontSize: "0.7rem", letterSpacing: "0.2em", color: "#4a90d9", textTransform: "uppercase" }}>Belastingdienst NL · 2025</span>
          </div>
          <h1 style={{ margin: 0, fontSize: "clamp(1.8rem, 4vw, 2.6rem)", fontWeight: "400", color: "#e8f4ff", letterSpacing: "-0.02em", lineHeight: 1.1 }}>
            Box 3 Belasting<br />
            <span style={{ color: "#4a90d9" }}>Calculator</span>
          </h1>
          <p style={{ margin: "0.6rem 0 0", color: "#5a7a9a", fontSize: "0.9rem" }}>Werkelijk rendement methode · Aanslagjaar 2025</p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "1.2rem", marginBottom: "1.2rem" }}>

          {/* Aandelen */}
          <div className="card">
            <div style={{ display: "flex", alignItems: "center", gap: "0.6rem", marginBottom: "1.2rem" }}>
              <div style={{ width: "8px", height: "8px", borderRadius: "2px", background: "#4a90d9" }} />
              <h2 style={{ margin: 0, fontSize: "0.8rem", fontFamily: "'DM Mono', monospace", letterSpacing: "0.1em", color: "#c0d8f0", textTransform: "uppercase" }}>Aandelen & Beleggingen</h2>
            </div>
            <InputField label="Waarde 1 januari" value={aandelenBegin} onChange={setAandelenBegin} hint="Slotkoers begin belastingjaar" />
            <InputField label="Waarde 31 december" value={aandelenEind} onChange={setAandelenEind} hint="Slotkoers einde belastingjaar" />
            <InputField label="Ontvangen dividend" value={dividend} onChange={setDividend} hint="Bruto dividend (vóór dividendbelasting)" />
            <InputField label="Transactiekosten" value={transactiekosten} onChange={setTransactiekosten} hint="Aan- en verkoopkosten broker" />
          </div>

          {/* Sparen & overig */}
          <div style={{ display: "flex", flexDirection: "column", gap: "1.2rem" }}>
            <div className="card">
              <div style={{ display: "flex", alignItems: "center", gap: "0.6rem", marginBottom: "1.2rem" }}>
                <div style={{ width: "8px", height: "8px", borderRadius: "2px", background: "#4af0a0" }} />
                <h2 style={{ margin: 0, fontSize: "0.8rem", fontFamily: "'DM Mono', monospace", letterSpacing: "0.1em", color: "#c0d8f0", textTransform: "uppercase" }}>Spaargeld</h2>
              </div>
              <InputField label="Saldo 1 januari" value={spaargeld} onChange={setSpaargeld} />
              <InputField label="Ontvangen rente" value={spaarrente} onChange={setSpaarrente} />
            </div>

            <div className="card">
              <div style={{ display: "flex", alignItems: "center", gap: "0.6rem", marginBottom: "1.2rem" }}>
                <div style={{ width: "8px", height: "8px", borderRadius: "2px", background: "#f0a04a" }} />
                <h2 style={{ margin: 0, fontSize: "0.8rem", fontFamily: "'DM Mono', monospace", letterSpacing: "0.1em", color: "#c0d8f0", textTransform: "uppercase" }}>Overig Vermogen</h2>
              </div>
              <InputField label="Overig vermogen" value={overigVermogen} onChange={setOverigVermogen} hint="Crypto, obligaties, vastgoed, etc." />
              <InputField label="Overig rendement" value={overigRendement} onChange={setOverigRendement} hint="Huur, rente, waardestijging" />
            </div>
          </div>
        </div>

        {/* Partner toggle */}
        <div className="card toggle" style={{ marginBottom: "1.2rem", display: "flex", justifyContent: "space-between", alignItems: "center" }}
          onClick={() => setPartner(!partner)}>
          <div>
            <div style={{ fontFamily: "'DM Mono', monospace", fontSize: "0.8rem", color: "#c0d8f0", letterSpacing: "0.05em" }}>Fiscaal partner</div>
            <div style={{ fontSize: "0.75rem", color: "#5a7a9a", marginTop: "0.2rem" }}>Heffingsvrij vermogen verdubbelt naar {formatEuro(HEFFINGSVRIJ * 2)}</div>
          </div>
          <div style={{
            width: "44px", height: "24px", borderRadius: "12px",
            background: partner ? "#4a90d9" : "rgba(255,255,255,0.1)",
            position: "relative", transition: "background 0.2s",
          }}>
            <div style={{
              position: "absolute", top: "3px",
              left: partner ? "23px" : "3px",
              width: "18px", height: "18px", borderRadius: "50%",
              background: "white", transition: "left 0.2s",
            }} />
          </div>
        </div>

        {/* Resultaat */}
        <div className="card" style={{ borderColor: "rgba(74,240,160,0.2)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "0.6rem", marginBottom: "1.2rem" }}>
            <div style={{ width: "8px", height: "8px", borderRadius: "2px", background: "#4af0a0" }} />
            <h2 style={{ margin: 0, fontSize: "0.8rem", fontFamily: "'DM Mono', monospace", letterSpacing: "0.1em", color: "#c0d8f0", textTransform: "uppercase" }}>Berekening</h2>
          </div>

          <ResultRow label="Koerswinst aandelen" value={koerswinst} sub />
          <ResultRow label="Dividend" value={dividend} sub />
          <ResultRow label="Transactiekosten (−)" value={-transactiekosten} sub />
          <ResultRow label="Aandelenrendement" value={aandelenRendement} />
          <ResultRow label="Spaarrendement" value={spaarrente} sub />
          <ResultRow label="Overig rendement" value={overigRendement} sub />

          <div style={{ margin: "0.8rem 0", borderTop: "1px solid rgba(74,144,217,0.3)" }} />

          <ResultRow label="Totaal vermogen" value={totaalVermogen} />
          <ResultRow label={`Heffingsvrij (${partner ? "met" : "zonder"} partner)`} value={-heffingsvrij} sub />
          <ResultRow label="Belastbaar vermogen" value={belastbaarVermogen} />
          <ResultRow label="Totaal werkelijk rendement" value={totaalRendement} />
          <ResultRow label="Belastbaar rendement" value={belastbaarRendement} sub />
          <ResultRow label={`Belasting (${(BELASTING_TARIEF * 100).toFixed(0)}%)`} value={belasting} />

          <div style={{ margin: "1rem 0 0.5rem", borderTop: "2px solid rgba(74,240,160,0.3)" }} />

          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "0.8rem 0" }}>
            <div>
              <div style={{ fontFamily: "'DM Mono', monospace", fontSize: "0.75rem", color: "#7a9ab8", letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: "0.2rem" }}>Te betalen box 3 belasting</div>
              <div style={{ fontSize: "0.75rem", color: "#4a7090", fontStyle: "italic" }}>Effectief rendement: {effectiefPercentage}%</div>
            </div>
            <div style={{ fontFamily: "'DM Mono', monospace", fontSize: "2rem", fontWeight: "700", color: "#4af0a0" }}>
              {formatEuro(belasting)}
            </div>
          </div>
        </div>

        <p style={{ textAlign: "center", fontSize: "0.7rem", color: "#3a5068", marginTop: "1.5rem", fontStyle: "italic" }}>
          Indicatieve berekening · Raadpleeg een belastingadviseur voor uw aangifte · Tarieven 2025
        </p>
      </div>
    </div>
  );
}
