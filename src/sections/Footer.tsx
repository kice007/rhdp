import { useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Check } from "lucide-react";
import { Btn, EASE_OUT, VIEW } from "../motion";

const LETTERS: [string, string][] = [
  ["R", "#fff"],
  ["H", "var(--orange)"],
  ["D", "#fff"],
  ["P", "#fff"],
];
// Le H orange arrive en dernier : il signe la page
const ORDER = [0, 3, 1, 2];

export function Footer() {
  const [done, setDone] = useState(false);
  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    setDone(true);
  };

  return (
    <footer className="footer">
      <div className="wrap">
        <motion.p className="footer__big" aria-label="RHDP" initial="hidden" whileInView="show" viewport={VIEW}>
          {LETTERS.map(([c, color], i) => (
            <span className={`footer__mask footer__mask--${c}`} key={i} aria-hidden>
              <motion.span
                style={{ color }}
                variants={{
                  hidden: { transform: "translateY(100%)" },
                  show: { transform: "translateY(0%)", transition: { duration: 1.1, ease: EASE_OUT, delay: 0.08 * ORDER[i] + (c === "H" ? 0.12 : 0) } },
                }}
              >
                {c}
              </motion.span>
            </span>
          ))}
        </motion.p>

        <div className="footer__join">
          <p className="footer__call">Rejoignez le Rassemblement.</p>
          <Btn variant="orange-encre" size="lg" href="#agir">
            Adhérer en ligne
          </Btn>
        </div>

        <div className="footer__cols">
          <div className="footer__news">
            <p className="footer__h">Lettre d'information</p>
            <form className="footer__form" onSubmit={onSubmit}>
              <label htmlFor="email" className="sr-only">
                Votre adresse e-mail
              </label>
              <input id="email" type="email" required placeholder="Votre adresse e-mail" disabled={done} />
              <button type="submit" className="footer__submit" disabled={done}>
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={done ? "ok" : "go"}
                    className="footer__submit-label"
                    initial={{ opacity: 0, filter: "blur(2px)" }}
                    animate={{ opacity: 1, filter: "blur(0px)", transition: { duration: 0.2 } }}
                    exit={{ opacity: 0, filter: "blur(2px)", transition: { duration: 0.12 } }}
                  >
                    {done ? (
                      <>
                        <Check size={15} aria-hidden /> Inscrit
                      </>
                    ) : (
                      "S'inscrire"
                    )}
                  </motion.span>
                </AnimatePresence>
              </button>
            </form>
            <p className="footer__wa">Ou suivez la chaîne WhatsApp officielle du RHDP.</p>
          </div>
          <div>
            <p className="footer__h">Siège</p>
            <p>Siège du RHDP, Cocody, Abidjan</p>
            <a href="tel:+2252722464741">+225 27 22 46 47 41</a>
            <a href="mailto:contact@rhdpofficiel.ci">contact@rhdpofficiel.ci</a>
          </div>
          <nav aria-label="Le site">
            <p className="footer__h">Le site</p>
            {["Le Rassemblement", "Bilan & Projet", "Sur le terrain", "Actualités"].map((l) => (
              <a key={l} href="#">
                {l}
              </a>
            ))}
          </nav>
          <nav aria-label="Ressources">
            <p className="footer__h" aria-hidden>
              &nbsp;
            </p>
            {["Médiathèque", "Espace presse", "Identité & logo", "Agir"].map((l) => (
              <a key={l} href="#">
                {l}
              </a>
            ))}
          </nav>
          <nav aria-label="Réseaux sociaux">
            <p className="footer__h">Réseaux</p>
            {["Facebook", "X", "TikTok", "YouTube"].map((l) => (
              <a key={l} href="#">
                {l}
              </a>
            ))}
          </nav>
        </div>

        <div className="footer__legal">
          <p>© 2026 RHDP · Rassemblement des Houphouëtistes pour la Démocratie et la Paix</p>
          <nav aria-label="Informations légales">
            {["Mentions légales", "Données personnelles", "Cookies", "Accessibilité"].map((l, i) => (
              <span key={l}>
                {i > 0 && " · "}
                <a href="#">{l}</a>
              </span>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}
