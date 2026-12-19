import Link from "next/link";
export default function CheckoutSuccess() {
  return (
    <section className="container py-24 text-center">
      <h1 className="text-4xl font-bold">Thanks for your purchase!</h1>
      <p className="mt-4 text-gray-600">
        Stripe is confirming your payment. Your order status will update after
        the verified webhook is processed.
      </p>
      <Link
        href="/dashboard/user"
        className="mt-8 inline-block rounded-full bg-leaf px-6 py-3 font-semibold text-white"
      >
        Go to dashboard
      </Link>
    </section>
  );
}
