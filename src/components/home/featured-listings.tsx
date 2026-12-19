import { ListingGrid } from "@/components/listings/listing-grid";
export function FeaturedListings() {
  return (
    <section className="bg-white py-16">
      <div className="container">
        <p className="text-xs font-bold uppercase tracking-widest text-leaf">
          Handpicked for you
        </p>
        <h2 className="mt-2 text-3xl font-bold">
          Fresh finds from the community
        </h2>
        <div className="mt-8">
          <ListingGrid featured />
        </div>
      </div>
    </section>
  );
}
