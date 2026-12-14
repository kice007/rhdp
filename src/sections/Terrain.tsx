import { useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "motion/react";
import { MapPin } from "lucide-react";
import { CountUp, EASE_OUT, RevealImage, SectionHead, VIEW } from "../motion";

const LEVELS: [string, number, string][] = [
  ["01", 47, "régions politiques"],
  ["02", 350, "départements politiques"],
  ["03", 9206, "sections"],
  ["04", 92060, "comités de base"],
];

export function Terrain() {
  const [query, setQuery] = useState("Yopougon, Abidjan");
  const [searched, setSearched] = useState<string | null>(null);

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (query.trim()) setSearched(query.trim());
  };

  return (
    <section className="section" style={{ background: "#fff" }} aria-label="Sur le terrain">
      <div className="wrap">
        <SectionHead
          label="Sur le terrain"
          title="Le RHDP est déjà dans votre quartier."
          sub="Le parti s'appuie sur un maillage serré, des 47 régions politiques jusqu'aux comités de base. Tapez votre commune pour trouver le vôtre."
        />
        <div className="terrain">
          {/* Cascade : la pyramide se lit des régions jusqu'aux comités */}
          <ol className="levels">
            {LEVELS.map(([n, v, l], i) => (
              <li key={n} className="level">
                {i > 0 && (
                  <motion.span
                    className="level__line"
                    aria-hidden
                    initial={{ transform: "scaleX(0)" }}
                    whileInView={{ transform: "scaleX(1)" }}
                    viewport={VIEW}
                    transition={{ duration: 0.9, ease: EASE_OUT, delay: 0.1 + i * 0.15 }}
                  />
                )}
                <a href="#" className="level__link">
                  <span className="level__n">{n}</span>
                  <span>
                    <span className="level__v">
                      <CountUp to={v} duration={1.2 + i * 0.2} delay={0.1 + i * 0.15} />
                    </span>
                    <span className="level__l">{l}</span>
                  </span>
                </a>
              </li>
            ))}
          </ol>

          <RevealImage src="/img/k5_comite.webp" alt="Réunion d'un comité de base sous un préau, une militante prend la parole" className="terrain__photo">
            <div className="terrain__shade" aria-hidden />
            <motion.form
              className="finder"
              onSubmit={onSubmit}
              role="search"
              initial={{ opacity: 0, transform: "translateY(16px)" }}
              whileInView={{ opacity: 1, transform: "translateY(0px)" }}
              viewport={VIEW}
              transition={{ duration: 0.8, ease: EASE_OUT, delay: 0.6 }}
            >
              <label htmlFor="commune" className="finder__title">
                Trouver mon comité de base
              </label>
              <div className="finder__row">
                <div className="finder__field">
                  <MapPin size={18} color="var(--gris-meta)" aria-hidden />
                  <input id="commune" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Commune, quartier ou village" autoComplete="address-level2" />
                </div>
                <button type="submit" className="finder__btn">
                  Rechercher
                </button>
              </div>
              <AnimatePresence mode="wait" initial={false}>
                {searched ? (
                  <motion.p
                    key={searched}
                    className="finder__result"
                    role="status"
                    initial={{ opacity: 0, transform: "translateY(6px)", filter: "blur(2px)" }}
                    animate={{ opacity: 1, transform: "translateY(0px)", filter: "blur(0px)", transition: { duration: 0.24, ease: EASE_OUT } }}
                    exit={{ opacity: 0, filter: "blur(2px)", transition: { duration: 0.15 } }}
                  >
                    <strong>Recherche pour « {searched} »</strong> : démonstration. Le résultat viendra de l'annuaire des 92&#8239;060 comités de base.
                  </motion.p>
                ) : (
                  <motion.p key="aide" className="finder__help" exit={{ opacity: 0, transition: { duration: 0.15 } }}>
                    Commune, quartier ou village. Depuis l'étranger, choisissez votre pays : la diaspora a ses propres sections.
                  </motion.p>
                )}
              </AnimatePresence>
            </motion.form>
          </RevealImage>
        </div>
      </div>
    </section>
  );
}
