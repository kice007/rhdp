/** Logotype provisoire : sigle RHDP en Roba (H orange), filet, nom complet — comme la maquette. */
export function Wordmark({ tone = "dark", compact = false }: { tone?: "dark" | "light"; compact?: boolean }) {
  const ink = tone === "dark" ? "#fff" : "var(--encre)";
  const sub = tone === "dark" ? "#C9CEC9" : "var(--gris-texte)";
  return (
    <a href="#" className="wordmark" aria-label="RHDP, retour à l'accueil" style={{ color: ink }}>
      <span className="wordmark__sigle" aria-hidden>
        <span className="wordmark__r">R</span>
        <span className="wordmark__h">H</span>
        <span className="wordmark__dp">DP</span>
      </span>
      {!compact && (
        <>
          <span className="wordmark__rule" style={{ background: tone === "dark" ? "#C9CEC9" : "var(--ligne)" }} aria-hidden />
          <span className="wordmark__name" style={{ color: sub }} aria-hidden>
            Rassemblement des Houphouëtistes
            <br />
            pour la Démocratie et la Paix
          </span>
        </>
      )}
    </a>
  );
}
