
import { UserPlus, Search, ShoppingCart, Package } from "lucide-react";

const steps = [
  {
    icon: UserPlus,
    number: "01",
    title: "Create an Account",
    description: "Register as a buyer or seller.",
  },
  {
    icon: Search,
    number: "02",
    title: "Explore Products",
    description: "Browse products and discover great deals.",
  },
  {
    icon: ShoppingCart,
    number: "03",
    title: "Connect & Purchase",
    description: "Find the product you need and proceed with your purchase.",
  },
  {
    icon: Package,
    number: "04",
    title: "Sell Your Products",
    description: "List unused products and find potential buyers.",
  },
];

export function AboutHowItWorks() {
  return (
    <section className="container mx-auto px-4 py-20">
      <div className="text-center">
        <span className="font-semibold text-green-600">
          GET STARTED
        </span>

        <h2 className="mt-3 text-3xl font-bold text-gray-900 md:text-4xl">
          How Bechedaw Works
        </h2>
      </div>

      <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {steps.map((step) => {
          const Icon = step.icon;

          return (
            <div key={step.number} className="relative text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-green-100 text-green-600">
                <Icon size={30} />
              </div>

              <span className="mt-5 block text-sm font-bold text-green-600">
                STEP {step.number}
              </span>

              <h3 className="mt-2 text-lg font-bold text-gray-900">
                {step.title}
              </h3>

              <p className="mt-3 text-sm leading-7 text-gray-600">
                {step.description}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
