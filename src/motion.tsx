/**
 * Les briques d'animation communes à tout le site.
 * Les choix (courbes, durées, raisons) sont expliqués dans MOTION.md.
 */
import { useEffect, useRef, useState, type ReactNode } from "react";
import { animate, motion, useInView, useReducedMotion, type Variants, type MotionStyle } from "motion/react";

export const EASE_OUT = [0.23, 1, 0.32, 1] as const;
export const EASE_IN_OUT = [0.77, 0, 0.175, 1] as const;

/** Une seule fois, un peu avant que l'élément soit entièrement visible. */
export const VIEW = { once: true, margin: "0px 0px -12% 0px" } as const;

/* ------------------------------------------------------------------ */
/* Apparition simple : fondu + petite montée                           */
/* ------------------------------------------------------------------ */

export const fadeUp: Variants = {
  hidden: { opacity: 0, transform: "translateY(16px)" },
  show: (i: number = 0) => ({
    opacity: 1,
    transform: "translateY(0px)",
    transition: { duration: 0.8, ease: EASE_OUT, delay: i * 0.07 },
  }),
};

type RevealProps = {
  children: ReactNode;
  className?: string;
  style?: MotionStyle;
  delay?: number;
  as?: "div" | "li" | "p" | "article";
};

export function Reveal({ children, className, style, delay = 0, as = "div" }: RevealProps) {
  const Comp = motion[as];
  return (
    <Comp
      className={className}
      style={style}
      initial="hidden"
      whileInView="show"
      viewport={VIEW}
      variants={fadeUp}
      custom={delay}
    >
      {children}
    </Comp>
  );
}

/** Conteneur qui décale l'apparition de ses enfants <StaggerItem>. */
export function Stagger({
  children,
  className,
  gap = 0.07,
  delay = 0,
  as = "div",
}: {
  children: ReactNode;
  className?: string;
  gap?: number;
  delay?: number;
  as?: "div" | "ul" | "ol";
}) {
  const Comp = motion[as];
  return (
    <Comp
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={VIEW}
      variants={{ hidden: {}, show: { transition: { staggerChildren: gap, delayChildren: delay } } }}
    >
      {children}
    </Comp>
  );
}

export const staggerItem: Variants = {
  hidden: { opacity: 0, transform: "translateY(18px)" },
  show: { opacity: 1, transform: "translateY(0px)", transition: { duration: 0.8, ease: EASE_OUT } },
};

/* ------------------------------------------------------------------ */
/* Mots qui montent derrière un masque                                 */
/* ------------------------------------------------------------------ */

export function Words({
  text,
  className,
  delay = 0,
  gap = 0.035,
  as = "h2",
}: {
  text: string;
  className?: string;
  delay?: number;
  gap?: number;
  as?: "h1" | "h2" | "h3" | "p";
}) {
  const Comp = motion[as];
  const words = text.split(" ");
  return (
    <Comp
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={VIEW}
      variants={{ hidden: {}, show: { transition: { staggerChildren: gap, delayChildren: delay } } }}
      aria-label={text}
    >
      {words.map((w, i) => (
        <span className="word" key={i} aria-hidden>
          <motion.span
            variants={{
              hidden: { transform: "translateY(105%)" },
              show: { transform: "translateY(0%)", transition: { duration: 0.9, ease: EASE_OUT } },
            }}
          >
            {w}
          </motion.span>
          {i < words.length - 1 ? " " : null}
        </span>
      ))}
    </Comp>
  );
}

/* ------------------------------------------------------------------ */
/* Photo qui se découvre : le masque s'ouvre, l'image se resserre      */
/* ------------------------------------------------------------------ */

export function RevealImage({
  src,
  alt,
  className = "",
  style,
  delay = 0,
  children,
  zoom = false,
  position,
}: {
  src: string;
  alt: string;
  className?: string;
  style?: MotionStyle;
  delay?: number;
  children?: ReactNode;
  zoom?: boolean;
  position?: string;
}) {
  return (
    <motion.div
      className={`media ${zoom ? "zoomable" : ""} ${className}`}
      style={style}
      initial={{ clipPath: "inset(0% 0% 100% 0%)" }}
      whileInView={{ clipPath: "inset(0% 0% 0% 0%)" }}
      viewport={VIEW}
      transition={{ duration: 1, ease: EASE_IN_OUT, delay }}
    >
      {/* Le resserrement porte sur l'enveloppe : l'image garde son propre zoom au survol */}
      <motion.div
        style={{ width: "100%", height: "100%" }}
        initial={{ transform: "scale(1.15)" }}
        whileInView={{ transform: "scale(1)" }}
        viewport={VIEW}
        transition={{ duration: 1.4, ease: EASE_OUT, delay }}
      >
        <img src={src} alt={alt} loading="lazy" decoding="async" style={position ? { objectPosition: position } : undefined} />
      </motion.div>
      {children}
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/* Chiffre qui compte (ou décompte) jusqu'à sa valeur                  */
/* ------------------------------------------------------------------ */

const fmt = (n: number, decimals: number) =>
  n
    .toLocaleString("fr-FR", { minimumFractionDigits: decimals, maximumFractionDigits: decimals })
    // espace fine insécable, comme dans la maquette (« 92 060 »)
    .replace(/[\s ]/g, " ");

export function CountUp({
  to,
  from = 0,
  decimals = 0,
  suffix = "",
  duration = 1.4,
  delay = 0,
  className,
}: {
  to: number;
  from?: number;
  decimals?: number;
  suffix?: string;
  duration?: number;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, VIEW);
  const reduce = useReducedMotion();
  const [value, setValue] = useState(reduce ? to : from);
  const [done, setDone] = useState(!!reduce);

  useEffect(() => {
    if (!inView || reduce) return;
    const controls = animate(from, to, {
      duration,
      delay,
      ease: EASE_OUT,
      onUpdate: (v) => setValue(v),
      onComplete: () => setDone(true),
    });
    return () => controls.stop();
  }, [inView, reduce, from, to, duration, delay]);

  // Chiffres à chasse fixe pendant le défilement (pas de tremblement),
  // chiffres proportionnels de la maquette une fois arrivé.
  return (
    <span ref={ref} className={`${done ? "" : "tnum"} ${className ?? ""}`}>
      {/* Le lecteur d'écran entend directement la valeur finale */}
      <span aria-hidden>
        {fmt(value, decimals)}
        {suffix}
      </span>
      <span className="sr-only">
        {fmt(to, decimals)}
        {suffix}
      </span>
    </span>
  );
}

/* ------------------------------------------------------------------ */
/* En-tête de section : étiquette + carré orange | titre + chapô       */
/* ------------------------------------------------------------------ */

export function SectionHead({ label, title, sub, id }: { label: string; title: string; sub?: string; id?: string }) {
  return (
    <div className="shead">
      <motion.div
        className="shead__label"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={VIEW}
        transition={{ duration: 0.6, ease: EASE_OUT }}
      >
        <span>{label}</span>
        {/* Le carré s'allume : repère de section tout au long de la page */}
        <motion.span
          className="shead__square"
          initial={{ opacity: 0, transform: "scale(0.6) rotate(-45deg)" }}
          whileInView={{ opacity: 1, transform: "scale(1) rotate(0deg)" }}
          viewport={VIEW}
          transition={{ duration: 0.7, ease: EASE_OUT, delay: 0.15 }}
        />
      </motion.div>
      <div>
        <Words text={title} className="shead__title" as="h2" />
        {sub ? (
          <motion.p
            className="shead__sub"
            id={id}
            initial={{ opacity: 0, transform: "translateY(10px)" }}
            whileInView={{ opacity: 1, transform: "translateY(0px)" }}
            viewport={VIEW}
            transition={{ duration: 0.8, ease: EASE_OUT, delay: 0.25 }}
          >
            {sub}
          </motion.p>
        ) : null}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Bouton pastille avec point (jamais de flèche dans un bouton texte)  */
/* ------------------------------------------------------------------ */

export function Btn({
  children,
  variant,
  dot = true,
  size,
  href = "#",
  onClick,
  type,
}: {
  children: ReactNode;
  variant: "orange" | "orange-encre" | "encre" | "blanc" | "contour" | "contour-clair";
  dot?: boolean;
  size?: "lg";
  href?: string;
  onClick?: () => void;
  type?: "submit" | "button";
}) {
  const cls = `btn btn--${variant} ${size === "lg" ? "btn--lg" : ""} ${dot ? "" : "btn--nodot"}`;
  const inner = (
    <>
      {dot ? <span className="btn__dot" aria-hidden /> : null}
      {children}
    </>
  );
  if (type || onClick)
    return (
      <button className={cls} type={type ?? "button"} onClick={onClick}>
        {inner}
      </button>
    );
  return (
    <a className={cls} href={href}>
      {inner}
    </a>
  );
}
