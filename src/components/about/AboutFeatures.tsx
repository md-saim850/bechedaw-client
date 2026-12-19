
import {
  ShieldCheck,
  Search,
  Wallet,
  Smartphone,
  RefreshCw,
  Users,
} from "lucide-react";

const features = [
  {
    icon: ShieldCheck,
    title: "Trusted Marketplace",
    description: "A marketplace with seller approval and listing moderation.",
  },
  {
    icon: Search,
    title: "Easy Discovery",
    description: "Find products quickly with search and categories.",
  },
  {
    icon: Wallet,
    title: "Affordable Products",
    description: "Discover great deals and save money.",
  },
  {
    icon: Smartphone,
    title: "Simple Experience",
    description: "Enjoy a smooth experience across different devices.",
  },
  {
    icon: RefreshCw,
    title: "Give Items a Second Life",
    description: "Help reusable products find new owners.",
  },
  {
    icon: Users,
    title: "Community Driven",
    description: "Connect buyers and sellers in one place.",
  },
];

export function AboutFeatures() {
  return (
    <section className="container mx-auto px-4 py-20">
      <div className="text-center">
        <span className="font-semibold text-green-600">
          WHY BECHEDAW
        </span>

        <h2 className="mt-3 text-3xl font-bold text-gray-900 md:text-4xl">
          Everything You Need in One Place
        </h2>

        <p className="mx-auto mt-4 max-w-2xl text-gray-600">
          We are making online buying and selling easier,
          smarter, and more convenient.
        </p>
      </div>

      <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {features.map((feature) => {
          const Icon = feature.icon;

          return (
            <div
              key={feature.title}
              className="rounded-2xl border border-gray-100 p-7 transition hover:border-green-200 hover:shadow-lg"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-green-50 text-green-600">
                <Icon size={24} />
              </div>

              <h3 className="mt-5 text-lg font-bold text-gray-900">
                {feature.title}
              </h3>

              <p className="mt-3 text-sm leading-7 text-gray-600">
                {feature.description}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
