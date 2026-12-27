import {
  CreditCard,
  PackageCheck,
  Search,
  UserPlus,
  type LucideIcon,
} from "lucide-react";

import { MotionReveal } from "./MotionReveal";

interface StepItem {
  number: string;
  title: string;
  description: string;
  icon: LucideIcon;
}

const steps: StepItem[] = [
  {
    number: "01",
    title: "Create Your Account",
    description:
      "Register as a buyer or seller using our secure authentication system in seconds.",
    icon: UserPlus,
  },
  {
    number: "02",
    title: "List or Discover Products",
    description:
      "Sellers publish approved products, while buyers browse available listings by category.",
    icon: Search,
  },
  {
    number: "03",
    title: "Complete a Secure Transaction",
    description:
      "Buyers place orders and complete payments safely through our integrated Stripe gateway.",
    icon: CreditCard,
  },
  {
    number: "04",
    title: "Receive and Review",
    description:
      "Buyers receive their products, confirm delivery, and share genuine reviews.",
    icon: PackageCheck,
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="container py-16">
      <MotionReveal>
        <div className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-widest text-leaf">
            Simple by design
          </p>
          <h2 className="mt-2 text-3xl font-bold text-ink">
            How Bechedaw.com Works
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-gray-600 sm:text-base">
            From signing up to leaving a review, every step is built to keep
            buying and selling straightforward.
          </p>
        </div>

        <div className="relative mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map(({ number, title, description, icon: Icon }, index) => (
            <MotionReveal key={number} delay={index * 0.07}>
              <div className="relative flex h-full flex-col rounded-2xl border border-black/5 bg-white p-6 transition hover:-translate-y-1 hover:border-leaf/25 hover:shadow-soft">
                <div className="flex items-center justify-between">
                  <span className="grid h-12 w-12 place-items-center rounded-xl bg-mint text-leaf">
                    <Icon size={22} />
                  </span>
                  <span className="text-sm font-black text-leaf/80">
                    {number}
                  </span>
                </div>

                <h3 className="mt-5 text-base font-bold text-ink">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-600">
                  {description}
                </p>
              </div>
            </MotionReveal>
          ))}
        </div>
      </MotionReveal>
    </section>
  );
}
