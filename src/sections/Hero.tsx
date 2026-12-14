import { motion } from "motion/react";
import { Btn, EASE_OUT } from "../motion";

const VALUES = ["Paix", "Dialogue", "Unité", "Travail", "Développement"];
const WORD = "Rassemblés";

/**
 * Séquence d'ouverture (vue une fois) :
 * photo qui se resserre → valeurs → accroche → lettres de « Rassemblés » → carré orange, le point final.
 */
export function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <motion.img
        className="hero__photo"
        src="/img/p108.jpeg"
        alt="Le Président Alassane Ouattara applaudit les militants lors d'un meeting du RHDP"
        initial={{ transform: "scale(1.08)" }}
        animate={{ transform: "scale(1)" }}
        transition={{ duration: 1.8, ease: EASE_OUT }}
        {...{ fetchpriority: "high" }}
      />
      <div className="hero__shade" aria-hidden />

      <div className="hero__content">
        <ul className="hero__values" aria-label="Nos valeurs">
          {VALUES.map((v, i) => (
            <motion.li
              key={v}
              initial={{ opacity: 0, transform: "translateX(-8px)" }}
              animate={{ opacity: 1, transform: "translateX(0px)" }}
              transition={{ duration: 0.7, ease: EASE_OUT, delay: 0.35 + i * 0.06 }}
            >
              <motion.span
                className="hero__dash"
                aria-hidden
                initial={{ transform: "scaleX(0)" }}
                animate={{ transform: "scaleX(1)" }}
                transition={{ duration: 0.6, ease: EASE_OUT, delay: 0.45 + i * 0.06 }}
              >
                —
              </motion.span>{" "}
              {v}
            </motion.li>
          ))}
        </ul>

        <motion.div
          className="hero__pitch"
          initial={{ opacity: 0, transform: "translateY(12px)" }}
          animate={{ opacity: 1, transform: "translateY(0px)" }}
          transition={{ duration: 0.9, ease: EASE_OUT, delay: 0.7 }}
        >
          <p>
            Le parti du Président Alassane Ouattara rassemble 92&#8239;060 comités de base dans les 47 régions du pays. Adhérez en ligne et trouvez le comité le plus proche de chez vous.
          </p>
          <div className="hero__actions">
            <Btn variant="orange" href="#agir">
              Adhérer en ligne
            </Btn>
            <Btn variant="contour-clair" dot={false} href="#bilan">
              Voir le bilan
            </Btn>
          </div>
        </motion.div>

        <h1 id="hero-title" className="hero__title" aria-label="Rassemblés">
          <span className="hero__mask" aria-hidden>
            {WORD.split("").map((c, i) => (
              <motion.span
                key={i}
                className="hero__char"
                initial={{ transform: "translateY(105%)" }}
                animate={{ transform: "translateY(0%)" }}
                transition={{ duration: 1, ease: EASE_OUT, delay: 0.5 + i * 0.035 }}
              >
                {c}
              </motion.span>
            ))}
          </span>
          {/* Le carré se pose en dernier : il ferme le mot comme un point final */}
          <motion.span
            className="hero__square"
            aria-hidden
            initial={{ opacity: 0, transform: "scale(0.6)" }}
            animate={{ opacity: 1, transform: "scale(1)" }}
            transition={{ duration: 0.6, ease: EASE_OUT, delay: 1.05 }}
          />
        </h1>
      </div>
    </section>
  );
}
