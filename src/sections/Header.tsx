import { useEffect, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { Menu, Search, X } from "lucide-react";
import { Wordmark } from "../Wordmark";
import { EASE_OUT } from "../motion";

const LINKS = ["Le Rassemblement", "Bilan & Projet", "Sur le terrain", "Actualités", "Médiathèque", "Presse"];

/**
 * Transparent sur la photo d'ouverture, encre pleine après 80 px.
 * Se cache quand on descend, revient dès qu'on remonte : « Adhérer » reste à portée.
 */
export function Header() {
  const { scrollY } = useScroll();
  const [solid, setSolid] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setSolid(y > 80);
    setHidden(y > 600 && y > prev && !open);
  });

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className={`header ${solid ? "is-solid" : ""} ${hidden ? "is-hidden" : ""}`}>
      <motion.div
        className="header__inner"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, ease: EASE_OUT, delay: 0.2 }}
      >
        <Wordmark tone="dark" />
        <nav className="header__nav" aria-label="Navigation principale">
          {LINKS.map((l, i) => (
            <a key={l} href="#" className={`header__link ${i === 0 ? "is-active" : ""}`} aria-current={i === 0 ? "page" : undefined}>
              {l}
            </a>
          ))}
        </nav>
        <div className="header__actions">
          <button className="header__icon" aria-label="Rechercher sur le site">
            <Search size={20} strokeWidth={2} />
          </button>
          <a href="#agir" className="btn btn--blanc header__cta">
            Adhérer
          </a>
          <button className="header__icon header__burger" aria-label={open ? "Fermer le menu" : "Ouvrir le menu"} aria-expanded={open} onClick={() => setOpen((o) => !o)}>
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </motion.div>

      <AnimatePresence>
        {open && (
          <motion.nav
            className="header__panel"
            aria-label="Menu mobile"
            initial={{ opacity: 0, transform: "translateY(-8px)" }}
            animate={{ opacity: 1, transform: "translateY(0px)", transition: { duration: 0.24, ease: EASE_OUT } }}
            exit={{ opacity: 0, transform: "translateY(-8px)", transition: { duration: 0.16, ease: EASE_OUT } }}
          >
            {LINKS.map((l) => (
              <a key={l} href="#" onClick={() => setOpen(false)}>
                {l}
              </a>
            ))}
            <a href="#agir" className="btn btn--orange-encre btn--lg" onClick={() => setOpen(false)}>
              <span className="btn__dot" aria-hidden />
              Adhérer en ligne
            </a>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
