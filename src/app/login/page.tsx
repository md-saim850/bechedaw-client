import Link from "next/link";
export default function LoginPage() {
  return (
    <section className="container max-w-md py-20">
      <h1 className="text-3xl font-bold">Welcome back</h1>
      <p className="mt-2 text-gray-600">
        Sign-in form is the next implementation step.
      </p>
      <Link className="mt-6 inline-block text-leaf underline" href="/register">
        Create an account
      </Link>
    </section>
  );
}
