
import { Heart, Recycle, Users } from "lucide-react";

const values = [
  {
    icon: Heart,
    title: "People First",
    description: "Making buying and selling easier for everyone.",
  },
  {
    icon: Recycle,
    title: "Sustainability",
    description: "Giving products a second life and reducing waste.",
  },
  {
    icon: Users,
    title: "Community",
    description: "Building connections between buyers and sellers.",
  },
];

export function AboutStory() {
  return (
    <section className="container mx-auto px-4 py-20">
      <div className="mx-auto max-w-3xl text-center">
        <span className="font-semibold text-green-600">
          OUR STORY
        </span>

        <h2 className="mt-3 text-3xl font-bold text-gray-900 md:text-4xl">
          A Marketplace Built for Everyone
        </h2>

        <p className="mt-5 leading-8 text-gray-600">
          We believe that great products deserve more than one
          owner. Bechedaw connects people who want to sell
          their unused items with people looking for quality
          products at affordable prices.
        </p>

        <p className="mt-4 leading-8 text-gray-600">
          Our goal is to create a simple, accessible, and
          trustworthy marketplace where every transaction
          creates value for both buyers and sellers.
        </p>
      </div>

      <div className="mt-14 grid gap-6 md:grid-cols-3">
        {values.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="rounded-2xl border border-gray-100 p-8 text-center transition hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-green-50 text-green-600">
                <Icon size={28} />
              </div>

              <h3 className="mt-5 text-xl font-bold text-gray-900">
                {item.title}
              </h3>

              <p className="mt-3 text-gray-600">
                {item.description}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
