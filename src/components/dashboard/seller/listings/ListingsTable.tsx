import { ListingTableRow } from "./ListingTableRow";
import type { SellerListing } from "./types";

interface ListingsTableProps {
  listings: SellerListing[];
  deletingId: string | null;
  onView: (listing: SellerListing) => void;
  onDelete: (listing: SellerListing) => void;
}

export function ListingsTable({
  listings,
  deletingId,
  onView,
  onDelete,
}: ListingsTableProps) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[980px] text-left">
        <caption className="sr-only">
          Your listings with image, title, category, price, status, views,
          created date and actions
        </caption>
        <thead>
          <tr className="border-b border-gray-100 bg-gray-50/80 text-xs font-semibold uppercase tracking-wide text-gray-500">
            <th scope="col" className="px-5 py-4">
              Product Image
            </th>
            <th scope="col" className="px-5 py-4">
              Product Title
            </th>
            <th scope="col" className="px-5 py-4">
              Category
            </th>
            <th scope="col" className="px-5 py-4">
              Price
            </th>
            <th scope="col" className="px-5 py-4">
              Status
            </th>
            <th scope="col" className="px-5 py-4">
              Views
            </th>
            <th scope="col" className="px-5 py-4">
              Created Date
            </th>
            <th scope="col" className="px-5 py-4">
              Actions
            </th>
          </tr>
        </thead>

        <tbody>
          {listings.map((listing) => (
            <ListingTableRow
              key={listing._id}
              listing={listing}
              isDeleting={deletingId === listing._id}
              onView={onView}
              onDelete={onDelete}
            />
          ))}
        </tbody>
      </table>
    </div>
  );
}
