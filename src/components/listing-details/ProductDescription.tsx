import { FileText } from "lucide-react";

interface ProductDescriptionProps {
  description?: string | null;
  title?: string;
  emptyMessage?: string;
}

export default function ProductDescription({
  description,
  title = "Product Description",
  emptyMessage = "No description provided for this listing.",
}: ProductDescriptionProps) {
  const text = typeof description === "string" ? description.trim() : "";

  return (
    <section
      aria-labelledby="product-description-heading"
      className="rounded-2xl border border-black/5 bg-white p-5 shadow-soft md:p-6"
    >
      <div className="flex items-center gap-2">
        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-mint text-leaf">
          <FileText size={18} aria-hidden="true" />
        </span>
        <h2
          id="product-description-heading"
          className="text-xl font-semibold text-ink"
        >
          {title}
        </h2>
      </div>

      {text ? (
        <p className="mt-4 whitespace-pre-line break-words text-sm leading-7 text-gray-600 sm:text-[15px]">
          {text}
        </p>
      ) : (
        <div className="mt-4 flex items-center gap-3 rounded-xl border border-dashed border-black/10 bg-paper px-4 py-5 text-sm text-gray-500">
          <FileText size={18} className="shrink-0 text-leaf" aria-hidden="true" />
          {emptyMessage}
        </div>
      )}
    </section>
  );
}
