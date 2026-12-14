import { motion } from "motion/react";
import { MapPin } from "lucide-react";
import { Btn, EASE_OUT, SectionHead, VIEW } from "../motion";

// Exemples fictifs : le site actuel ne publie que des événements passés.
const EVENTS = [
  { img: "p118", m: "Janv.", d: "17", title: "Réunion des comités de base de Yopougon", place: "Mairie annexe de Yopougon · 16 h", alt: "Militantes en réunion, bras levés" },
  { img: "p091", m: "Janv.", d: "24", title: "Séminaire de formation des secrétaires de section", place: "Siège du RHDP, Cocody · 9 h", alt: "Salle de séminaire avec un orateur au pupitre" },
  { img: "p090", m: "Févr.", d: "07", title: "Rencontre régionale des militants du Poro", place: "Korhogo · 10 h", alt: "Un responsable du parti s'adresse aux militants sur une estrade" },
];

export function Agenda() {
  return (
    <section className="section dark" style={{ background: "var(--encre)" }} aria-label="Agenda">
      <div className="wrap">
        <SectionHead
          label="Agenda"
          title="Les prochains rendez-vous, près de chez vous."
          sub="Meetings, réunions de comités et formations. Seuls les événements à venir s'affichent ici ; les comptes rendus passent dans les actualités."
        />
        <div className="events">
          {EVENTS.map((e, i) => (
            <motion.article
              key={e.d + e.m}
              className="event card-link zoomable"
              initial={{ opacity: 0, transform: "translateY(24px)" }}
              whileInView={{ opacity: 1, transform: "translateY(0px)" }}
              viewport={VIEW}
              transition={{ duration: 0.8, ease: EASE_OUT, delay: i * 0.08 }}
            >
              <div className="media event__img">
                <img src={`/img/${e.img}.webp`} alt={e.alt} loading="lazy" />
                {/* La date se pose après la carte : l'œil va d'abord à elle */}
                <motion.time
                  className="event__date"
                  initial={{ opacity: 0, transform: "translateY(-10px)" }}
                  whileInView={{ opacity: 1, transform: "translateY(0px)" }}
                  viewport={VIEW}
                  transition={{ duration: 0.6, ease: EASE_OUT, delay: 0.35 + i * 0.08 }}
                >
                  <span className="event__month">{e.m}</span>
                  <span className="event__day tnum">{e.d}</span>
                </motion.time>
              </div>
              <div className="event__body">
                <p className="event__place">
                  <MapPin size={14} aria-hidden />
                  {e.place}
                </p>
                <h3 className="event__title">
                  <a href="#">{e.title}</a>
                </h3>
              </div>
            </motion.article>
          ))}
        </div>
        <div className="events__foot">
          <p>Ajoutez un rendez-vous à votre agenda ou recevez le rappel sur WhatsApp.</p>
          <Btn variant="blanc">Tout l'agenda</Btn>
        </div>
      </div>
    </section>
  );
}
