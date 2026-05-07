"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";

const heroEase: [number, number, number, number] = [0.22, 1, 0.36, 1];

type ControlRoomHeroProps = {
  fleetCount: number;
};

export default function ControlRoomHero({ fleetCount }: ControlRoomHeroProps) {
  const reduceMotion = useReducedMotion();

  return (
    <section className="control-hero" aria-labelledby="control-hero-title">
      <motion.p
        className="control-hero-kicker"
        initial={reduceMotion ? false : { opacity: 0, y: 8 }}
        animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: heroEase }}
      >
        Mission Control
      </motion.p>
      <motion.h1
        id="control-hero-title"
        className="control-hero-title"
        initial={reduceMotion ? false : { opacity: 0, y: 16 }}
        animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
        transition={{ duration: 0.68, delay: 0.08, ease: heroEase }}
      >
        Dispatch your next
        <br />
        road mission.
      </motion.h1>
      <motion.p
        className="control-hero-copy"
        initial={reduceMotion ? false : { opacity: 0, y: 12 }}
        animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
        transition={{ duration: 0.62, delay: 0.16, ease: heroEase }}
      >
        Site 3 runs a control-room interface: track fleet readiness, compare vehicles, and launch secure checkout with live
        availability intelligence.
      </motion.p>
      <div className="control-hero-actions">
        <Link href="#fleet-grid" className="control-pill control-pill-primary">
          Open fleet matrix
        </Link>
        <Link href="/auth/sign-in" className="control-pill">
          Operator sign-in
        </Link>
      </div>
      <div className="control-hero-stats" aria-label="Fleet status snapshots">
        <article>
          <p>Fleet online</p>
          <strong>{fleetCount}</strong>
        </article>
        <article>
          <p>Payment rail</p>
          <strong>Xendit live</strong>
        </article>
        <article>
          <p>Booking status</p>
          <strong>Synced</strong>
        </article>
      </div>
    </section>
  );
}
