
import { Eye, Target } from "lucide-react";

export function AboutMission() {
  return (
    <section className="bg-gray-50 py-20">
      <div className="container mx-auto grid gap-8 px-4 md:grid-cols-2">
        <div className="rounded-3xl bg-green-600 p-8 text-white md:p-12">
          <Target size={36} />

          <h2 className="mt-6 text-3xl font-bold">
            Our Mission
          </h2>

          <p className="mt-5 leading-8 text-green-50">
            To make buying and selling second-hand and new
            products simple, accessible, and trustworthy while
            helping people save money and reduce unnecessary waste.
          </p>
        </div>

        <div className="rounded-3xl border border-gray-200 bg-white p-8 md:p-12">
          <Eye size={36} className="text-green-600" />

          <h2 className="mt-6 text-3xl font-bold text-gray-900">
            Our Vision
          </h2>

          <p className="mt-5 leading-8 text-gray-600">
            To become a trusted marketplace where everyone can
            participate in a circular economy and make better
            choices through buying and selling.
          </p>
        </div>
      </div>
    </section>
  );
}
