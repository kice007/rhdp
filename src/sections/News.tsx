import { motion } from "motion/react";
import { FileText } from "lucide-react";
import { RevealImage, Reveal, SectionHead, Stagger, staggerItem } from "../motion";

const SIDE = [
  { img: "p002", meta: "Mobilisation · 23 oct. 2025", title: "Mobilisation RHDP : Abidjan vibre pour le Président", alt: "Foule de militants lors d'un meeting à Abidjan" },
  { img: "p003", meta: "Bilan · 21 oct. 2025", title: "Le bilan du RHDP au centre de la mobilisation à Treichville", alt: "Tribune d'un meeting du RHDP à Treichville" },
  { img: "p096", meta: "Femmes · 18 oct. 2025", title: "L'autonomisation des femmes, l'engagement du RHDP", alt: "Le Président Alassane Ouattara au pupitre" },
];

export function News() {
  return (
    <section className="section" style={{ background: "var(--fond)" }} aria-labelledby="une">
      <div className="wrap">
        <SectionHead
          label="À la une"
          title="Ce qui se passe au RHDP, chaque semaine."
          sub="Articles, communiqués et prises de parole du parti. Chaque article peut être filtré par thème et par région."
        />
        <div className="news">
          <Reveal as="article" className="news__main card-link">
            <RevealImage src="/img/p001.webp" alt="Le Président Alassane Ouattara salue la foule, pouce levé" className="news__main-img" zoom />
            <div className="news__main-body">
              <p className="meta">Vie du parti · 4 novembre 2025 · 1 min</p>
              <h3 className="news__main-title">
                <a href="#">Victoire d'Alassane Ouattara : le Conseil constitutionnel valide l'élection</a>
              </h3>
              <p className="news__main-sum">
                Le Conseil constitutionnel confirme la réélection du Président avec 89,77&nbsp;% des suffrages exprimés à l'élection présidentielle 2025.
              </p>
            </div>
          </Reveal>

          <Stagger className="news__side" delay={0.15} gap={0.08}>
            {SIDE.map((a) => (
              <motion.article key={a.img} className="news__item card-link zoomable" variants={staggerItem}>
                <div className="media news__thumb">
                  <img src={`/img/${a.img}.webp`} alt={a.alt} loading="lazy" />
                </div>
                <div>
                  <p className="meta meta--sm">{a.meta}</p>
                  <h3 className="news__item-title">
                    <a href="#">{a.title}</a>
                  </h3>
                </div>
              </motion.article>
            ))}
            <motion.a href="#" className="news__press" variants={staggerItem}>
              <FileText size={22} color="var(--orange)" aria-hidden />
              <span className="news__press-text">
                <span className="meta meta--sm">Dernier communiqué · PDF</span>
                <span className="news__press-title">Législatives : liste complète des candidats RHDP 2025</span>
              </span>
              <span className="lien-orange">Lire</span>
            </motion.a>
          </Stagger>
        </div>
      </div>
    </section>
  );
}
