import Link from "next/link";
import { Search, ShoppingBag } from "lucide-react";
export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-black/5 bg-white/90 backdrop-blur">
      <div className="container flex h-18 min-h-[72px] items-center justify-between gap-6">
        <Link
          href="/"
          className="flex items-center gap-2 text-xl font-black tracking-tight"
        >
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-leaf text-white">
            <ShoppingBag size={19} />
          </span>
          bechedaw<span className="text-leaf">.</span>
        </Link>
        <nav className="hidden items-center gap-7 text-sm font-medium text-gray-600 md:flex">
          <Link href="/">Home</Link>
          <Link href="/browse">Browse Listings</Link>
          <Link href="/about">About</Link>
          <Link href="/contact">Contact</Link>
        </nav>
        <div className="flex items-center gap-3">
          <Link
            href="/browse"
            aria-label="Search"
            className="rounded-full border p-2"
          >
            <Search size={17} />
          </Link>
          <Link href="/login" className="hidden text-sm font-semibold sm:block">
            Log in
          </Link>
          <Link
            href="/register"
            className="rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-white"
          >
            Join free
          </Link>
        </div>
      </div>
    </header>
  );
}
