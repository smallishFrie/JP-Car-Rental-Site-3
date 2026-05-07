"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useHeroMotion } from "./hero-motion-context";

const premiumEase: [number, number, number, number] = [0.76, 0, 0.24, 1];

function splitWords(text: string) {
  return text.split(/\s+/).filter(Boolean);
}

function scrollToFleet(event: React.MouseEvent<HTMLAnchorElement>) {
  event.preventDefault();
  const section = document.getElementById("cars");
  section?.scrollIntoView({ behavior: "smooth", block: "start" });
}

export default function HeroCopy() {
  const reduceMotion = useReducedMotion();
  const heroMotion = useHeroMotion();
  const words = splitWords("JP Car Rental");

  return (
    <motion.div className="hero-copy" style={heroMotion ? { y: heroMotion.textY } : undefined}>
      <div className="hero-copy-inner">
        <motion.span
          className="hero-kicker"
          initial={reduceMotion ? false : { opacity: 0, y: 10 }}
          animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: premiumEase }}
        >
          Retro rides. Neon nights. Real bookings.
        </motion.span>

        <h1 className="hero-title" aria-label="JP Car Rental">
          {words.map((word, index) => (
            <motion.span
              key={word}
              style={{ display: "inline-block", marginRight: "0.22em", overflow: "hidden" }}
              initial={
                reduceMotion
                  ? false
                  : {
                      opacity: 0,
                      y: "0.78em",
                      clipPath: "inset(100% 0% 0% 0%)",
                    }
              }
              animate={
                reduceMotion
                  ? undefined
                  : {
                      opacity: 1,
                      y: "0em",
                      clipPath: "inset(0% 0% 0% 0%)",
                    }
              }
              transition={{
                duration: 0.86,
                ease: premiumEase,
                delay: reduceMotion ? 0 : 0.12 + index * 0.09,
              }}
            >
              {word}
            </motion.span>
          ))}
        </h1>

        <motion.p
          className="hero-subline"
          initial={reduceMotion ? false : { opacity: 0, y: 18 }}
          animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: premiumEase, delay: reduceMotion ? 0 : 0.5 }}
        >
          Manila city-pop energy meets rental precision. Explore rare-ready builds, lock your dates, and check out in one smooth sequence.
        </motion.p>

        <motion.div
          className="hero-ctas"
          initial={reduceMotion ? false : { opacity: 0, y: 12 }}
          animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.74, ease: premiumEase, delay: reduceMotion ? 0 : 0.62 }}
        >
          <a href="#cars" onClick={scrollToFleet} className="hero-cta-main">
            Browse machines
          </a>
          <a href="/auth/sign-in" className="hero-cta-ghost">
            Enter account
          </a>
        </motion.div>

        <motion.div
          className="hero-stat-grid"
          initial={reduceMotion ? false : { opacity: 0, y: 16 }}
          animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.76, ease: premiumEase, delay: reduceMotion ? 0 : 0.74 }}
        >
          <article className="hero-stat-tile">
            <p>Live fleet</p>
            <strong>{String(12).padStart(2, "0")} units</strong>
          </article>
          <article className="hero-stat-tile">
            <p>Typical pickup prep</p>
            <strong>~18 min</strong>
          </article>
          <article className="hero-stat-tile">
            <p>Booking flow</p>
            <strong>3-step secure</strong>
          </article>
        </motion.div>
      </div>
    </motion.div>
  );
}
