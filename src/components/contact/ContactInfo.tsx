
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  MessageCircle,
} from "lucide-react";

const contactDetails = [
  {
    icon: Mail,
    title: "Email Us",
    value: "support@bechedaw.com",
    description: "Send us an email anytime.",
  },
  {
    icon: Phone,
    title: "Call Us",
    value: "+880 1XXX-XXXXXX",
    description: "Talk with our support team.",
  },
  {
    icon: MapPin,
    title: "Our Location",
    value: "Dhaka, Bangladesh",
    description: "Serving customers across Bangladesh.",
  },
  {
    icon: Clock,
    title: "Working Hours",
    value: "Saturday – Thursday",
    description: "9:00 AM – 6:00 PM",
  },
];

export function ContactInfo() {
  return (
    <div>
      <div>
        <span className="font-semibold text-green-600">
          CONTACT INFORMATION
        </span>

        <h2 className="mt-3 text-2xl font-bold text-gray-900">
          Let's Start a Conversation
        </h2>

        <p className="mt-3 leading-7 text-gray-600">
          Choose your preferred way to reach us. We're
          always happy to help with your questions.
        </p>
      </div>

      <div className="mt-8 grid gap-5 sm:grid-cols-2">
        {contactDetails.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="rounded-2xl border border-gray-100 bg-white p-5 transition hover:border-green-200 hover:shadow-md"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-green-50 text-green-600">
                <Icon size={23} />
              </div>

              <h3 className="mt-4 font-bold text-gray-900">
                {item.title}
              </h3>

              <p className="mt-2 break-words text-sm font-semibold text-green-700">
                {item.value}
              </p>

              <p className="mt-2 text-sm text-gray-500">
                {item.description}
              </p>
            </div>
          );
        })}
      </div>

      <div className="mt-6 flex items-center gap-3 rounded-2xl bg-green-50 p-5">
        <MessageCircle className="shrink-0 text-green-600" size={25} />
        <div>
          <h3 className="font-semibold text-gray-900">
            Need quick assistance?
          </h3>
          <p className="mt-1 text-sm text-gray-600">
            Send us a message using the contact form.
          </p>
        </div>
      </div>
    </div>
  );
}
