import { MotionReveal } from "./MotionReveal";
import { StartSellingButton } from "./StartSellingButton";

export function FinalCtaSection() {
  return (
    <section id="start-selling" className="container pb-16 pt-4">
      <MotionReveal>
        <div className="relative overflow-hidden rounded-3xl bg-ink px-6 py-12 text-white shadow-soft sm:px-12 sm:py-16">
          <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-leaf/25 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-20 -left-16 h-64 w-64 rounded-full bg-leaf/15 blur-3xl" />

          <div className="relative mx-auto flex max-w-3xl flex-col items-start justify-between gap-6 md:flex-row md:items-center">
            <div className="max-w-xl">
              <p className="text-xs font-bold uppercase tracking-widest text-emerald-300">
                Sell on Bechedaw
              </p>
              <h2 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">
                Ready to Turn Your Unused Items Into Value?
              </h2>
              <p className="mt-3 text-base leading-relaxed text-white/75">
                Join Bechedaw and connect with buyers looking for great
                pre-owned products.
              </p>
            </div>

            <StartSellingButton
              label="Start Selling"
              showIcon
              className="shrink-0 rounded-full bg-leaf px-7 py-3.5 text-sm font-semibold text-white shadow-sm hover:bg-leaf/90 sm:text-base"
            />
          </div>
        </div>
      </MotionReveal>
    </section>
  );
}
