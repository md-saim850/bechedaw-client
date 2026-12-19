const steps = [
  "Create your buyer or seller account",
  "Browse products or publish a listing",
  "Pay securely and arrange delivery",
  "Confirm delivery and share a review",
];
export function HowItWorks() {
  return (
    <section className="container py-16">
      <p className="text-xs font-bold uppercase tracking-widest text-leaf">
        Simple by design
      </p>
      <h2 className="mt-2 text-3xl font-bold">A better way to pass it on</h2>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {steps.map((s, i) => (
          <div
            key={s}
            className="rounded-2xl border border-black/5 bg-white p-6"
          >
            <p className="text-sm font-black text-leaf">0{i + 1}</p>
            <p className="mt-5 font-semibold leading-6">{s}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
