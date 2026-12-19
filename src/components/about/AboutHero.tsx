
import Link from "next/link";
import { ArrowRight, ShoppingBag } from "lucide-react";

export function AboutHero() {
  return (
    <section className="relative overflow-hidden bg-[#F0F8F1]">
      <div className="container mx-auto grid items-center gap-12 px-4 py-20 md:grid-cols-2 md:py-28">
        <div>
          <span className="mb-5 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-green-700">
            <ShoppingBag size={16} />
            Welcome to Bechedaw
          </span>

          <h1 className="text-4xl font-extrabold leading-tight tracking-tight text-gray-900 md:text-6xl">
            Buy Better.
            <br />
            Sell Smarter.
            <br />
            <span className="text-green-600">
              Live Sustainable.
            </span>
          </h1>

          <p className="mt-6 max-w-lg text-lg leading-8 text-gray-600">
            Bechedaw is a modern online marketplace where
            people can buy and sell products easily, safely,
            and affordably. Give your unused items a new home.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href="/products"
              className="inline-flex items-center gap-2 rounded-xl bg-green-600 px-6 py-3 font-semibold text-white transition hover:bg-green-700"
            >
              Explore Products
              <ArrowRight size={18} />
            </Link>

            <Link
              href="/register"
              className="rounded-xl border border-gray-300 bg-white px-6 py-3 font-semibold text-gray-800 transition hover:bg-gray-50"
            >
              Start Selling
            </Link>
          </div>
        </div>

        <div className="relative">
          <div className="absolute -inset-5 rounded-3xl bg-green-200/50 blur-2xl" />
          <img
            src="https://images.unsplash.com/photo-1472851294608-062f824d29cc?w=1000"
            alt="Online marketplace shopping"
            className="relative h-[350px] w-full rounded-3xl object-cover shadow-xl md:h-[480px]"
          />
        </div>
      </div>
    </section>
  );
}
