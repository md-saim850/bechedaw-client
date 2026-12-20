import {
  BadgeCheck,
  ShieldCheck,
  TrendingUp,
  Users,
} from "lucide-react";

const benefits = [
  {
    title: "Reach local buyers",
    description:
      "Showcase your products to shoppers across Bangladesh looking for great pre-loved finds.",
    icon: Users,
  },
  {
    title: "Secure payments",
    description:
      "Orders are paid safely through Stripe checkout with buyer protection built in.",
    icon: ShieldCheck,
  },
  {
    title: "Grow your income",
    description:
      "Turn items you no longer need into extra money with a simple selling flow.",
    icon: TrendingUp,
  },
  {
    title: "Build buyer trust",
    description:
      "Earn reviews and build a trusted seller profile as customers shop with you.",
    icon: BadgeCheck,
  },
];

export function SellerBenefits() {
  return (
    <section aria-labelledby="seller-benefits-heading">
      <h2
        id="seller-benefits-heading"
        className="text-lg font-bold text-gray-900"
      >
        Why sell on Bechedaw?
      </h2>

      <div className="mt-4 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {benefits.map((benefit) => {
          const Icon = benefit.icon;

          return (
            <div
              key={benefit.title}
              className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-green-50 text-leaf">
                <Icon size={22} />
              </div>

              <h3 className="mt-4 font-semibold text-gray-900">
                {benefit.title}
              </h3>

              <p className="mt-2 text-sm leading-relaxed text-gray-500">
                {benefit.description}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
