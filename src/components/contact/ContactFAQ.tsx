
"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    question: "How can I become a seller on Bechedaw?",
    answer:
      "Create an account and select the Seller role. Your seller application will be reviewed by our admin team before you can publish listings.",
  },
  {
    question: "Why is my seller account pending?",
    answer:
      "New seller accounts require admin approval. Once approved, you can start creating product listings.",
  },
  {
    question: "How can I report a product?",
    answer:
      "Contact our support team with the product details and explain the issue so we can review it.",
  },
  {
    question: "How can I get help with a purchase?",
    answer:
      "Send us a message through the contact form with your purchase details and we'll help you.",
  },
];

export function ContactFAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="container mx-auto px-4 py-20">
      <div className="mx-auto max-w-3xl">
        <div className="text-center">
          <span className="font-semibold text-green-600">
            FAQ
          </span>
          <h2 className="mt-3 text-3xl font-bold text-gray-900">
            Frequently Asked Questions
          </h2>
          <p className="mt-4 text-gray-600">
            Find answers to some common questions.
          </p>
        </div>

        <div className="mt-10 space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={faq.question}
              className="overflow-hidden rounded-2xl border border-gray-200"
            >
              <button
                type="button"
                onClick={() =>
                  setOpenIndex(openIndex === index ? null : index)
                }
                aria-expanded={openIndex === index}
                className="flex w-full items-center justify-between gap-4 p-5 text-left font-semibold text-gray-900"
              >
                {faq.question}

                <ChevronDown
                  size={20}
                  className={`shrink-0 text-green-600 transition-transform ${
                    openIndex === index ? "rotate-180" : ""
                  }`}
                />
              </button>

              {openIndex === index && (
                <div className="px-5 pb-5 text-sm leading-7 text-gray-600">
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
