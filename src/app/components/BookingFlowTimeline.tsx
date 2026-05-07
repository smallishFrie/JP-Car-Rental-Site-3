const steps = [
  {
    title: "1. Lock Dates",
    copy: "Choose your pickup/return windows from live blocked-date intelligence.",
  },
  {
    title: "2. Verify Inputs",
    copy: "Confirm driver identity fields, location preferences, and mission notes.",
  },
  {
    title: "3. Secure Payment",
    copy: "Proceed through Xendit checkout, then track status in your account console.",
  },
] as const;

export default function BookingFlowTimeline() {
  return (
    <section className="booking-flow-timeline" aria-labelledby="booking-flow-timeline-title">
      <h2 id="booking-flow-timeline-title">Booking pipeline</h2>
      <ol>
        {steps.map((step) => (
          <li key={step.title}>
            <h3>{step.title}</h3>
            <p>{step.copy}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
