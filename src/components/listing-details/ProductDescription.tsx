
interface ProductDescriptionProps {
  description: string;
}

export default function ProductDescription({
  description,
}: ProductDescriptionProps) {
  return (
    <section className="space-y-3">
      <h2 className="text-xl font-semibold">Product Description</h2>

      <p className="whitespace-pre-line text-sm leading-7 text-gray-600">
        {description}
      </p>
    </section>
  );
}
