import { useRef, useState } from "react";
import { motion, useMotionValueEvent, useScroll } from "motion/react";
import { Btn, RevealImage, SectionHead } from "../motion";

const STEPS = [
  ["01.", "Vous", "Nom, téléphone et photo de votre pièce d'identité."],
  ["02.", "Votre comité", "Commune ou quartier : le comité le plus proche est proposé."],
  ["03.", "Confirmation", "Accusé de réception par SMS ou WhatsApp."],
];

/** Les numéros passent du gris à l'orange au fil du défilement : les étapes se lisent comme un parcours. */
export function Agir() {
  const listRef = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: listRef, offset: ["start 85%", "end 55%"] });
  const [reached, setReached] = useState(0);
  useMotionValueEvent(scrollYProgress, "change", (p) => setReached(Math.min(3, Math.floor(p * 3.2 + 0.15))));

  return (
    <section id="agir" className="section" style={{ background: "var(--fond)" }} aria-label="Agir">
      <div className="wrap">
        <SectionHead
          label="Agir"
          title="Adhérez en trois minutes, depuis votre téléphone."
          sub="Votre demande de numéro E-Militant part directement à votre comité de base. Le formulaire papier reste disponible dans toutes les sections."
        />
        <div className="agir">
          <div className="agir__col">
            <ol className="agir__steps" ref={listRef}>
              {STEPS.map(([n, t, d], i) => (
                <li key={n} className={`agir__step ${i < reached ? "is-on" : ""}`}>
                  <span className="agir__n">{n}</span>
                  <span>
                    <span className="agir__t">{t}</span>
                    <span className="agir__d">{d}</span>
                  </span>
                </li>
              ))}
            </ol>
            <motion.div className="agir__btns">
              <Btn variant="encre">Commencer l'adhésion</Btn>
              <Btn variant="contour" dot={false}>
                Devenir bénévole
              </Btn>
            </motion.div>
          </div>
          <RevealImage src="/img/k4_adhesion.webp" alt="Une jeune femme en t-shirt orange remplit son adhésion sur son téléphone, dans une rue animée" className="agir__photo1" />
          <RevealImage src="/img/p142.webp" alt="Une militante du RHDP en foulard orange, souriante, lors d'un meeting" className="agir__photo2" delay={0.15} />
        </div>
      </div>
    </section>
  );
}
