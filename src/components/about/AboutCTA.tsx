
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function AboutCTA() {
  return (
    <section className="px-4 pb-20">
      <div className="container mx-auto overflow-hidden rounded-3xl bg-green-600 px-6 py-16 text-center md:px-16">
        <h2 className="text-3xl font-bold text-white md:text-4xl">
          Ready to Buy or Sell?
        </h2>

        <p className="mx-auto mt-5 max-w-xl leading-7 text-green-50">
          Join Bechedaw today and become part of a smarter
          buying and selling community.
        </p>

        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link
            href="/products"
            className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 font-semibold text-green-700 transition hover:bg-green-50"
          >
            Explore Products
            <ArrowRight size={18} />
          </Link>

          <Link
            href="/register"
            className="rounded-xl border border-white/40 px-6 py-3 font-semibold text-white transition hover:bg-white/10"
          >
            Join Bechedaw
          </Link>
        </div>
      </div>
    </section>
  );
}
