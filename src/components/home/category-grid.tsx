import Link from "next/link";
import {
  BookOpen,
  Armchair,
  CarFront,
  Smartphone,
  Shirt,
  Refrigerator,
} from "lucide-react";
const items = [
  { name: "Electronics", icon: Smartphone },
  { name: "Furniture", icon: Armchair },
  { name: "Vehicles", icon: CarFront },
  { name: "Books", icon: BookOpen },
  { name: "Fashion", icon: Shirt },
  { name: "Home appliances", icon: Refrigerator },
];
export function CategoryGrid() {
  return (
    <section className="container py-16">
      <div className="flex items-end justify-between">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-leaf">
            Explore by category
          </p>
          <h2 className="mt-2 text-3xl font-bold">Find what you need</h2>
        </div>
        <Link href="/browse" className="text-sm font-semibold text-leaf">
          View all →
        </Link>
      </div>
      <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        {items.map(({ name, icon: Icon }) => (
          <Link
            key={name}
            href={`/browse?category=${encodeURIComponent(name)}`}
            className="group rounded-2xl border border-black/5 bg-white p-5 transition hover:-translate-y-1 hover:shadow-soft"
          >
            <span className="grid h-11 w-11 place-items-center rounded-xl bg-mint text-leaf">
              <Icon size={21} />
            </span>
            <p className="mt-4 text-sm font-bold">{name}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}
