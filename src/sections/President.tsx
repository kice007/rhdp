import { motion } from "motion/react";
import { Btn, EASE_OUT, RevealImage, SectionHead, VIEW } from "../motion";

const STEPS = [
  ["Depuis 2011", "Président de la République"],
  ["1990-1993", "Premier ministre"],
  ["1988-1990", "Gouverneur de la BCEAO"],
  ["1984-1988", "Directeur général adjoint du FMI"],
];
const FACES = ["p017", "p018", "p019", "p011", "p009"];

export function President() {
  return (
    <section className="section" style={{ background: "var(--fond)" }} aria-label="Le Président">
      <div className="wrap">
        <SectionHead
          label="Le Président"
          title="Alassane Ouattara, président du RHDP et président de la République depuis 2011."
          sub="Économiste, ancien directeur général adjoint du FMI et gouverneur de la BCEAO, Premier ministre de Félix Houphouët-Boigny de 1990 à 1993. Il a réuni la grande famille houphouëtiste au sein du RHDP."
        />

        <div className="pres">
          <RevealImage src="/img/p016.webp" alt="Portrait officiel du Président Alassane Ouattara" className="pres__portrait" />
          <RevealImage src="/img/p123.webp" alt="Poignée de main sur la tribune du congrès du RHDP" className="pres__congres" delay={0.12} />

          <div className="pres__card">
            {/* Chronologie : les étapes apparaissent dans l'ordre, chaque filet se trace sous la sienne */}
            <ol className="pres__steps">
              {STEPS.map(([y, f], i) => (
                <motion.li
                  key={y}
                  className="pres__step"
                  initial={{ opacity: 0, transform: "translateY(8px)" }}
                  whileInView={{ opacity: 1, transform: "translateY(0px)" }}
                  viewport={VIEW}
                  transition={{ duration: 0.7, ease: EASE_OUT, delay: 0.3 + i * 0.12 }}
                >
                  <span className="pres__year">{y}</span>
                  <span className="pres__role">{f}</span>
                  {i < STEPS.length - 1 && (
                    <motion.span
                      className="pres__rule"
                      aria-hidden
                      initial={{ transform: "scaleX(0)" }}
                      whileInView={{ transform: "scaleX(1)" }}
                      viewport={VIEW}
                      transition={{ duration: 0.9, ease: EASE_OUT, delay: 0.45 + i * 0.12 }}
                    />
                  )}
                </motion.li>
              ))}
            </ol>
            <Btn variant="encre">Lire son parcours</Btn>
          </div>
        </div>

        <a href="#" className="instances" aria-label="Voir l'organigramme : Directoire, Secrétariat exécutif, Bureau politique">
          <motion.span
            className="instances__faces"
            initial="hidden"
            whileInView="show"
            viewport={VIEW}
            variants={{ hidden: {}, show: { transition: { staggerChildren: 0.06, delayChildren: 0.1 } } }}
            aria-hidden
          >
            {FACES.map((f) => (
              <motion.span
                key={f}
                className="instances__face"
                variants={{
                  hidden: { opacity: 0, transform: "translateX(-14px)" },
                  show: { opacity: 1, transform: "translateX(0px)", transition: { duration: 0.6, ease: EASE_OUT } },
                }}
              >
                <img src={`/img/${f}.webp`} alt="" />
              </motion.span>
            ))}
          </motion.span>
          <span className="instances__text">
            <span className="instances__title">Directoire, Secrétariat exécutif, Bureau politique</span>
            <span className="instances__detail">
              58 membres du Directoire · 110 au Secrétariat exécutif · 3&#8239;168 au Bureau politique · 7&#8239;902 au Conseil national
            </span>
          </span>
          <span className="lien-orange">Voir l'organigramme</span>
        </a>
      </div>
    </section>
  );
}
