
"use client";

import { useState } from "react";
import { Send, CheckCircle2 } from "lucide-react";

const initialForm = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

export function ContactForm() {
  const [form, setForm] = useState(initialForm);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // Connect your API endpoint here.
    console.log("Contact message:", form);

    setSubmitted(true);
    setForm(initialForm);
  };

  return (
    <div className="rounded-3xl border border-gray-100 bg-white p-6 shadow-sm md:p-8">
      <div>
        <span className="font-semibold text-green-600">
          SEND A MESSAGE
        </span>

        <h2 className="mt-3 text-2xl font-bold text-gray-900">
          Contact Our Team
        </h2>

        <p className="mt-2 text-sm leading-7 text-gray-500">
          Fill out the form below and we'll get back to you.
        </p>
      </div>

      {submitted ? (
        <div className="mt-8 rounded-2xl bg-green-50 p-6 text-center">
          <CheckCircle2
            size={42}
            className="mx-auto text-green-600"
          />
          <h3 className="mt-4 text-lg font-bold text-gray-900">
            Message Submitted!
          </h3>
          <p className="mt-2 text-sm text-gray-600">
            This is a frontend demo. Your message hasn't
            been sent to our support team yet.
          </p>
          <button
            onClick={() => setSubmitted(false)}
            className="mt-5 font-semibold text-green-700 hover:underline"
          >
            Send another message
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="mt-8 space-y-5">
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="name" className="mb-2 block text-sm font-semibold text-gray-700">
                Your Name
              </label>
              <input
                id="name"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Enter your name"
                required
                minLength={2}
                className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none transition focus:border-green-500 focus:ring-2 focus:ring-green-100"
              />
            </div>

            <div>
              <label htmlFor="email" className="mb-2 block text-sm font-semibold text-gray-700">
                Email Address
              </label>
              <input
                id="email"
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                placeholder="example@email.com"
                required
                className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none transition focus:border-green-500 focus:ring-2 focus:ring-green-100"
              />
            </div>
          </div>

          <div>
            <label htmlFor="subject" className="mb-2 block text-sm font-semibold text-gray-700">
              Subject
            </label>
            <input
              id="subject"
              name="subject"
              value={form.subject}
              onChange={handleChange}
              placeholder="What is your message about?"
              required
              className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none transition focus:border-green-500 focus:ring-2 focus:ring-green-100"
            />
          </div>

          <div>
            <label htmlFor="message" className="mb-2 block text-sm font-semibold text-gray-700">
              Your Message
            </label>
            <textarea
              id="message"
              name="message"
              value={form.message}
              onChange={handleChange}
              placeholder="Write your message here..."
              rows={5}
              required
              minLength={10}
              className="w-full resize-none rounded-xl border border-gray-200 px-4 py-3 outline-none transition focus:border-green-500 focus:ring-2 focus:ring-green-100"
            />
          </div>

          <button
            type="submit"
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-green-600 px-6 py-3.5 font-semibold text-white transition hover:bg-green-700"
          >
            Send Message
            <Send size={18} />
          </button>
        </form>
      )}
    </div>
  );
}
