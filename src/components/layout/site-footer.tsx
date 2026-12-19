import Link from "next/link";
export function SiteFooter() {
  return (
    <footer className="mt-20 bg-ink py-12 text-white">
      <div className="container grid gap-8 md:grid-cols-3">
        <div>
          <p className="text-2xl font-black">bechedaw.</p>
          <p className="mt-3 max-w-xs text-sm leading-6 text-white/65">
            A better way to buy and sell pre-owned goods in your community.
          </p>
        </div>
        <div>
          <p className="font-semibold">Explore</p>
          <div className="mt-3 grid gap-2 text-sm text-white/65">
            <Link href="/browse">Browse listings</Link>
            <Link href="/about">About us</Link>
            <Link href="/contact">Contact</Link>
          </div>
        </div>
        <div>
          <p className="font-semibold">Stay in the loop</p>
          <p className="mt-3 text-sm text-white/65">
            Community finds, smarter choices, less waste.
          </p>
        </div>
      </div>
      <div className="container mt-10 border-t border-white/15 pt-5 text-xs text-white/50">
        © {new Date().getFullYear()} Bechedaw.com. Built for the community.
      </div>
    </footer>
  );
}
