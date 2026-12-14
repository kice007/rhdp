import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Play, X } from "lucide-react";
import { EASE_OUT, SectionHead, VIEW } from "../motion";

const VIDEOS = [
  { id: "jMbPJLC3t14", dur: "1:25:55", date: "11/12/2026", title: "Journée internationale des volontaires 2026 : la célébration officielle" },
  { id: "GvXVRcxjkGY", dur: "16:44", date: "07/12/2026", title: "Première Édition du 7 décembre 2026" },
  { id: "m7VW_L44Osk", dur: "41:30", date: "07/12/2026", title: "Postface, le magazine du livre et de l'édition, avec Anita Moulot" },
];

export function WebTV() {
  const [playing, setPlaying] = useState<(typeof VIDEOS)[number] | null>(null);

  useEffect(() => {
    if (!playing) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setPlaying(null);
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [playing]);

  return (
    <section className="section" style={{ background: "#fff" }} aria-label="Rassemblement Web TV">
      <div className="wrap">
        <SectionHead
          label="Rassemblement Web TV"
          title="Les dernières vidéos de la chaîne du parti."
          sub="Cette rubrique se met à jour toute seule depuis YouTube : l'accueil reste vivant même sans nouvel article."
        />
        <div className="videos">
          {VIDEOS.map((v, i) => (
            <motion.article
              key={v.id}
              className="video"
              initial={{ opacity: 0, transform: "translateY(20px)" }}
              whileInView={{ opacity: 1, transform: "translateY(0px)" }}
              viewport={VIEW}
              transition={{ duration: 0.8, ease: EASE_OUT, delay: i * 0.08 }}
            >
              <button className="video__thumb media zoomable" onClick={() => setPlaying(v)} aria-label={`Regarder : ${v.title}`}>
                <img src={`/img/yt_${v.id}.webp`} alt="" loading="lazy" />
                {/* La pastille s'élargit au survol et annonce l'action */}
                <span className="video__pill">
                  <Play size={14} aria-hidden />
                  <span className="video__watch">Regarder</span>
                  <span>{v.dur}</span>
                </span>
              </button>
              <p className="video__date">{v.date}</p>
              <h3 className="video__title"><span>{v.title}</span></h3>
            </motion.article>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {playing && (
          <motion.div
            className="modal"
            role="dialog"
            aria-modal="true"
            aria-label={playing.title}
            onClick={() => setPlaying(null)}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, transition: { duration: 0.24, ease: EASE_OUT } }}
            exit={{ opacity: 0, transition: { duration: 0.16, ease: EASE_OUT } }}
          >
            <motion.div
              className="modal__box"
              onClick={(e) => e.stopPropagation()}
              initial={{ opacity: 0, transform: "scale(0.96)" }}
              animate={{ opacity: 1, transform: "scale(1)", transition: { duration: 0.24, ease: EASE_OUT } }}
              exit={{ opacity: 0, transform: "scale(0.97)", transition: { duration: 0.16, ease: EASE_OUT } }}
            >
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${playing.id}?autoplay=1&rel=0`}
                title={playing.title}
                allow="autoplay; encrypted-media; picture-in-picture"
                allowFullScreen
              />
              <button className="modal__close" onClick={() => setPlaying(null)} aria-label="Fermer la vidéo" autoFocus>
                <X size={20} />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
