import Link from "next/link";

const modules = [
  {
    title: "Availability Integrity",
    copy: "Date selections are conflict-checked against active and pending sessions.",
  },
  {
    title: "Transaction Assurance",
    copy: "Checkout uses Xendit with webhook reconciliation and payment status tracking.",
  },
  {
    title: "Account Operations",
    copy: "Customers can monitor bookings and send cancellation requests from one console.",
  },
] as const;

export default function OpsTrustModules() {
  return (
    <section className="ops-trust-modules" aria-labelledby="ops-trust-title">
      <div className="ops-trust-head">
        <h2 id="ops-trust-title">Operational confidence modules</h2>
        <p>All control-room interactions are backed by production booking rules and audited status transitions.</p>
      </div>
      <div className="ops-trust-grid">
        {modules.map((module) => (
          <article key={module.title}>
            <h3>{module.title}</h3>
            <p>{module.copy}</p>
          </article>
        ))}
      </div>
      <div className="ops-trust-links">
        <Link href="/terms">Terms</Link>
        <Link href="/privacy">Privacy</Link>
        <Link href="/booking-not-me">Dispute booking</Link>
      </div>
    </section>
  );
}
