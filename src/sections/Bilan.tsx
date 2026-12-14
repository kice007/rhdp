import { motion } from "motion/react";
import { Route, TrendingUp, Users } from "lucide-react";
import { Btn, CountUp, RevealImage, SectionHead, Stagger, staggerItem } from "../motion";

const THEMES = [
  { img: "k2_ecole", name: "Éducation", text: "Écoles construites et réhabilitées, collèges de proximité, enseignants recrutés.", alt: "Élèves en classe dans une école primaire" },
  { img: "k3_sante", name: "Santé", text: "Centres de santé, couverture maladie universelle, hôpitaux de référence.", alt: "Une infirmière reçoit une mère et son enfant dans un centre de santé" },
  { img: "k6_benevoles", name: "Emploi des jeunes", text: "Programmes d'insertion, formation professionnelle, appui à l'entrepreneuriat.", alt: "Jeunes bénévoles en t-shirt orange lors d'une action de terrain" },
];

export function Bilan() {
  return (
    <section id="bilan" className="section" style={{ background: "#fff" }} aria-label="Bilan en chiffres">
      <div className="wrap">
        <SectionHead
          label="Bilan & Projet"
          title="Des résultats qui se mesurent, pas des promesses."
          sub="Chaque chiffre renvoie à sa source et à une fiche thème : ce qui a été fait, où, et ce que prévoit le projet 2026-2030."
        />

        <Stagger className="figures" gap={0.08}>
          <motion.a href="#" className="figure" variants={staggerItem}>
            <div className="figure__top">
              <span>Croissance</span>
              <TrendingUp size={20} color="var(--orange-texte)" aria-hidden />
            </div>
            <div>
              <p className="figure__value">
                <CountUp to={8} suffix={" %"} delay={0.2} />
              </p>
              <p className="figure__label">de croissance moyenne du PIB par an</p>
              <p className="figure__src">2012-2019 · Source : RHDP</p>
            </div>
          </motion.a>

          <motion.a href="#" className="figure" variants={staggerItem}>
            <div className="figure__top">
              <span>Pauvreté</span>
              <Users size={20} color="var(--orange-texte)" aria-hidden />
            </div>
            <div>
              {/* Décompte 51 → 37 : on voit la pauvreté reculer */}
              <p className="figure__value">
                <CountUp from={51} to={37} suffix={" %"} duration={1.8} delay={0.3} />
              </p>
              <p className="figure__label">de taux de pauvreté, contre 51&nbsp;% en 2011</p>
              <p className="figure__src">2011-2019 · Source : RHDP</p>
            </div>
          </motion.a>

          <motion.a href="#" className="figure" variants={staggerItem}>
            <div className="figure__top">
              <span>Infrastructures</span>
              <Route size={20} color="var(--orange-texte)" aria-hidden />
            </div>
            <div>
              <p className="figure__value">
                <CountUp to={400} suffix={" km"} delay={0.4} />
              </p>
              <p className="figure__label">d'autoroutes construites</p>
              <p className="figure__src">depuis 2011 · Source : RHDP</p>
            </div>
          </motion.a>

          <motion.div variants={staggerItem} className="figure-photo-wrap">
            <RevealImage src="/img/k1_pont.webp" alt="Un grand pont à haubans au-dessus de la lagune d'Abidjan" className="figure-photo" delay={0.2} zoom>
              <div className="figure-photo__shade" aria-hidden />
              <div className="figure-photo__btn">
                <Btn variant="orange-encre" href="#">
                  Tout le bilan
                </Btn>
              </div>
            </RevealImage>
          </motion.div>
        </Stagger>

        <div className="themes">
          {THEMES.map((t, i) => (
            <article key={t.name} className="theme card-link">
              <RevealImage src={`/img/${t.img}.webp`} alt={t.alt} className="theme__img" zoom delay={i * 0.08} />
              <motion.div
                initial={{ opacity: 0, transform: "translateY(12px)" }}
                whileInView={{ opacity: 1, transform: "translateY(0px)" }}
                viewport={{ once: true, margin: "0px 0px -12% 0px" }}
                transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1], delay: 0.35 + i * 0.08 }}
              >
                <div className="theme__head">
                  <h3>
                    <a href="#">{t.name}</a>
                  </h3>
                  <span className="lien-orange">Voir la fiche</span>
                </div>
                <p className="theme__text">{t.text}</p>
              </motion.div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
