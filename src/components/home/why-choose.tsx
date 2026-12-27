import {
  BadgeCheck,
  Lock,
  ShieldCheck,
  Sparkles,
  Star,
  type LucideIcon,
} from "lucide-react";

import { MotionReveal } from "./MotionReveal";

interface BenefitItem {
  title: string;
  description: string;
  icon: LucideIcon;
  badge?: string;
}

const benefits: BenefitItem[] = [
  {
    title: "Verified Sellers",
    description:
      "Seller applications are reviewed and approved by marketplace admins before sellers can publish products, helping build buyer confidence.",
    icon: BadgeCheck,
  },
  {
    title: "Moderated Listings",
    description:
      "Every submitted listing goes through moderation before becoming publicly visible so buyers browse genuine, quality items.",
    icon: ShieldCheck,
  },
  {
    title: "Secure Payments",
    description:
      "Integrated Stripe checkout and verified payment tracking protect buyers and sellers throughout every transaction.",
    icon: Lock,
  },
  {
    title: "Community Reviews",
    description:
      "Buyers can rate and review products and sellers after completed order delivery, creating transparent community feedback.",
    icon: Star,
  },
  {
    title: "AI Shopping Assistant",
    description:
      "An AI-powered assistant to help you discover approved listings and compare deals is currently in development for an upcoming release.",
    icon: Sparkles,
    badge: "Upcoming",
  },
];

export function WhyChooseSection() {
  return (
    <section id="why-bechedaw" className="bg-white py-16">
      <div className="container">
        <MotionReveal>
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-widest text-leaf">
              Built for peace of mind
            </p>
            <h2 className="mt-2 text-3xl font-bold text-ink">
              Why Choose Bechedaw.com?
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-gray-600 sm:text-base">
              A marketplace designed around accountability, moderated quality,
              and secure payments.
            </p>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {benefits.map(({ title, description, icon: Icon, badge }, index) => (
              <MotionReveal key={title} delay={index * 0.06}>
                <div className="flex h-full flex-col rounded-2xl border border-black/5 bg-[#f7f8f5] p-6 transition hover:-translate-y-1 hover:border-leaf/25 hover:bg-white hover:shadow-soft">
                  <div className="flex items-center justify-between gap-3">
                    <span className="grid h-12 w-12 place-items-center rounded-xl bg-mint text-leaf">
                      <Icon size={22} />
                    </span>

                    {badge && (
                      <span className="rounded-full border border-amber-200 bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-800">
                        {badge}
                      </span>
                    )}
                  </div>

                  <h3 className="mt-5 text-lg font-bold text-ink">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-gray-600">
                    {description}
                  </p>
                </div>
              </MotionReveal>
            ))}
          </div>
        </MotionReveal>
      </div>
    </section>
  );
}
