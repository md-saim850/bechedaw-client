
import { MessageCircle } from "lucide-react";

export function ContactHero() {
  return (
    <section className="bg-[#F0F8F1] px-4 py-20 text-center md:py-24">
      <div className="mx-auto max-w-3xl">
        <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-green-700">
          <MessageCircle size={16} />
          Get in Touch
        </span>

        <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-gray-900 md:text-5xl">
          We'd Love to Hear
          <span className="text-green-600"> From You</span>
        </h1>

        <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-gray-600 md:text-lg">
          Have a question, suggestion, or need help with
          Bechedaw? Our team is here to help you.
          Send us a message and we'll get back to you.
        </p>
      </div>
    </section>
  );
}
