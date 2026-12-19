import Link from "next/link";
export default function CheckoutCancel() {
  return (
    <section className="container py-24 text-center">
      <h1 className="text-4xl font-bold">Checkout cancelled</h1>
      <p className="mt-4 text-gray-600">
        No payment was completed. You can return to browse available listings.
      </p>
      <Link
        href="/browse"
        className="mt-8 inline-block rounded-full bg-leaf px-6 py-3 font-semibold text-white"
      >
        Browse listings
      </Link>
    </section>
  );
}
