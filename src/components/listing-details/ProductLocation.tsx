import { MapPin } from "lucide-react";

interface ProductLocationProps {
  location?: string;
}

export default function ProductLocation({ location }: ProductLocationProps) {
  const value = location?.trim();

  return (
    <section className="rounded-2xl border border-black/5 bg-white p-5 shadow-soft md:p-6">
      <div className="flex items-start gap-4">
        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-mint text-leaf">
          <MapPin size={20} />
        </span>

        <div className="min-w-0">
          <h2 className="text-xl font-semibold text-ink">Location</h2>

          {value ? (
            <>
              <p className="mt-1 font-medium text-ink">{value}</p>
              <p className="mt-1 text-sm leading-6 text-gray-500">
                Pickup or meetup details can be arranged directly with the
                seller after purchase.
              </p>
            </>
          ) : (
            <p className="mt-1 text-sm text-gray-500">
              Location not specified for this listing.
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
