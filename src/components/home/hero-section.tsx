import Link from "next/link";
import { ArrowUpRight, ShieldCheck, Recycle, MapPin } from "lucide-react";
export function HeroSection() {
  return (
    <section className="overflow-hidden bg-mint">
      <div className="container grid min-h-[520px] items-center gap-10 py-16 md:grid-cols-[1.05fr_.95fr]">
        <div>
          <span className="inline-flex rounded-full border border-leaf/20 bg-white px-4 py-2 text-xs font-bold uppercase tracking-widest text-leaf">
            The community marketplace
          </span>
          <h1 className="mt-6 max-w-xl text-5xl font-black leading-[1.06] tracking-tight md:text-6xl">
            Your next great find is{" "}
            <span className="text-leaf">closer than you think.</span>
          </h1>
          <p className="mt-6 max-w-lg text-lg leading-8 text-gray-600">
            Give pre-loved products a new home. Discover trusted local sellers,
            fair prices, and things worth keeping.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/browse"
              className="inline-flex items-center gap-2 rounded-full bg-leaf px-6 py-3.5 font-semibold text-white"
            >
              Explore listings <ArrowUpRight size={18} />
            </Link>
            <Link
              href="/register"
              className="rounded-full border border-ink/15 bg-white px-6 py-3.5 font-semibold"
            >
              Start selling
            </Link>
          </div>
          <div className="mt-10 flex flex-wrap gap-6 text-sm text-gray-600">
            <span className="flex items-center gap-2">
              <ShieldCheck size={17} className="text-leaf" /> Verified sellers
            </span>
            <span className="flex items-center gap-2">
              <MapPin size={17} className="text-leaf" /> Local community
            </span>
            <span className="flex items-center gap-2">
              <Recycle size={17} className="text-leaf" /> Less waste
            </span>
          </div>
        </div>
        <div className="relative">
          <div className="absolute -inset-5 rounded-[40px] bg-leaf/10 blur-2xl" />
          <div className="relative grid grid-cols-2 gap-4">
            <div className="space-y-4 pt-10">
              <div className="rounded-3xl bg-white p-3 shadow-soft">
                <div className="h-44 rounded-2xl bg-[linear-gradient(135deg,#d8e7dc,#8caf96)]" />
                <p className="mt-3 font-bold">A little more life</p>
                <p className="text-xs text-gray-500">
                  Find your everyday favorite
                </p>
              </div>
              <div className="rounded-3xl bg-ink p-5 text-white">
                <p className="text-sm text-white/60">Buy thoughtfully</p>
                <p className="mt-2 text-2xl font-bold">Pass it on.</p>
              </div>
            </div>
            <div className="space-y-4">
              <div className="rounded-3xl bg-[#f0dfc7] p-3 shadow-soft">
                <div className="h-48 rounded-2xl bg-[linear-gradient(135deg,#f4e9d8,#b58a5c)]" />
                <p className="mt-3 font-bold">Good finds, nearby</p>
                <p className="text-xs text-gray-500">A smarter second life</p>
              </div>
              <div className="rounded-3xl bg-white p-5 shadow-soft">
                <p className="text-xs font-semibold uppercase tracking-widest text-leaf">
                  Made for trust
                </p>
                <p className="mt-2 text-2xl font-bold">People first.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
