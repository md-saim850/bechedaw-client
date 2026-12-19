
import { ContactHero } from "@/components/contact/ContactHero";
import { ContactInfo } from "@/components/contact/ContactInfo";
import { ContactForm } from "@/components/contact/ContactForm";
import { ContactFAQ } from "@/components/contact/ContactFAQ";
import { ContactCTA } from "@/components/contact/ContactCTA";

export const metadata = {
  title: "Contact Us | Bechedaw",
  description:
    "Get in touch with the Bechedaw team. We're here to help with your questions and support requests.",
};

export default function ContactPage() {
  return (
    <main>
      <ContactHero />

      <section className="container mx-auto grid gap-10 px-4 py-20 lg:grid-cols-2 lg:gap-14">
        <ContactInfo />
        <ContactForm />
      </section>

      <ContactFAQ />
      <ContactCTA />
    </main>
  );
}
