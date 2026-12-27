"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, MapPin, Recycle, ShieldCheck } from "lucide-react";

import { StartSellingButton } from "./StartSellingButton";

export function HeroSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="overflow-hidden bg-mint">
      <div className="container grid min-h-[540px] items-center gap-10 py-14 sm:py-16 lg:grid-cols-[1.05fr_.95fr] lg:py-20">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-leaf/20 bg-white px-4 py-2 text-xs font-bold uppercase tracking-widest text-leaf">
            The community marketplace
          </span>

          <h1 className="mt-6 max-w-xl text-4xl font-black leading-[1.08] tracking-tight text-ink sm:text-5xl lg:text-6xl">
            Give Pre-Loved Products a{" "}
            <span className="text-leaf">New Life</span>
          </h1>

          <p className="mt-6 max-w-lg text-base leading-7 text-gray-600 sm:text-lg sm:leading-8">
            Discover great deals on quality pre-owned products or turn your
            unused items into something valuable. Buy and sell easily with
            Bechedaw.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <StartSellingButton
              label="Start Selling"
              showIcon
              className="rounded-full bg-leaf px-7 py-3.5 text-sm font-semibold text-white shadow-sm hover:bg-leaf/90 sm:text-base"
            />

            <Link
              href="/browse"
              className="inline-flex items-center gap-2 rounded-full border border-ink/15 bg-white px-7 py-3.5 text-sm font-semibold text-ink transition hover:border-leaf hover:text-leaf active:scale-[0.98] sm:text-base"
            >
              Explore Listings
              <ArrowUpRight size={18} />
            </Link>
          </div>

          <div className="mt-10 flex flex-wrap gap-x-6 gap-y-3 text-sm text-gray-600">
            <span className="flex items-center gap-2">
              <ShieldCheck size={17} className="text-leaf" /> Verified sellers
            </span>
            <span className="flex items-center gap-2">
              <MapPin size={17} className="text-leaf" /> Local community
            </span>
            <span className="flex items-center gap-2">
              <Recycle size={17} className="text-leaf" /> Sustainable shopping
            </span>
          </div>
        </motion.div>

        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.55, delay: 0.1, ease: "easeOut" }}
          className="relative"
        >
          <div className="absolute -inset-5 rounded-[40px] bg-leaf/10 blur-2xl" />
          <div className="relative grid grid-cols-2 gap-4">
            <div className="space-y-4 pt-6 sm:pt-10">
              <div className="overflow-hidden rounded-3xl bg-white p-3 shadow-soft">
                <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-gray-100">
                  <Image
                    src="https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&w=800&q=80"
                    alt="Pre-owned vintage camera ready for a new owner"
                    fill
                    priority
                    sizes="(max-width: 768px) 45vw, 240px"
                    className="object-cover"
                  />
                </div>
                <p className="mt-3 text-sm font-bold text-ink">
                  Quality Electronics
                </p>
                <p className="text-xs text-gray-500">
                  Inspected &amp; ready to use
                </p>
              </div>

              <div className="rounded-3xl bg-ink p-5 text-white">
                <p className="text-xs font-medium text-white/60">
                  Buy thoughtfully
                </p>
                <p className="mt-1.5 text-xl font-bold sm:text-2xl">
                  Pass it on.
                </p>
              </div>
            </div>

            <div className="space-y-4">
              <div className="overflow-hidden rounded-3xl bg-[#f0dfc7] p-3 shadow-soft">
                <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-amber-100">
                  <Image
                    src="https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=800&q=80"
                    alt="Pre-loved living room furniture in great condition"
                    fill
                    priority
                    sizes="(max-width: 768px) 45vw, 240px"
                    className="object-cover"
                  />
                </div>
                <p className="mt-3 text-sm font-bold text-ink">
                  Good finds, nearby
                </p>
                <p className="text-xs text-gray-600">
                  Furniture, books &amp; more
                </p>
              </div>

              <div className="rounded-3xl bg-white p-5 shadow-soft">
                <p className="text-xs font-semibold uppercase tracking-widest text-leaf">
                  Made for trust
                </p>
                <p className="mt-1.5 text-xl font-bold text-ink sm:text-2xl">
                  People first.
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
