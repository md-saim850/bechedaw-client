import { ListingGrid } from "@/components/listings/listing-grid";
export default function BrowsePage() {
  return (
    <section className="container py-12">
      <p className="text-sm font-semibold uppercase tracking-widest text-leaf">
        Marketplace
      </p>
      <h1 className="mt-2 text-4xl font-bold">Browse pre-loved finds</h1>
      <p className="mt-3 text-gray-600">
        Search community listings and discover something useful.
      </p>
      <div className="mt-8">
        <ListingGrid />
      </div>
    </section>
  );
}
