
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function ContactCTA() {
  return (
    <section className="px-4 pb-20">
      <div className="container mx-auto rounded-3xl bg-green-600 px-6 py-14 text-center">
        <h2 className="text-3xl font-bold text-white md:text-4xl">
          Explore the Bechedaw Marketplace
        </h2>

        <p className="mx-auto mt-4 max-w-xl leading-7 text-green-50">
          Discover amazing products, find great deals,
          and become part of our growing community.
        </p>

        <Link
          href="/products"
          className="mt-8 inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 font-semibold text-green-700 transition hover:bg-green-50"
        >
          Explore Products
          <ArrowRight size={18} />
        </Link>
      </div>
    </section>
  );
}
