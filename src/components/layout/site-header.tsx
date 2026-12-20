"use client";

import Link from "next/link";
import Image from "next/image";
import { Search, ShoppingBag, UserRound } from "lucide-react";

import { authClient } from "@/lib/auth-client";

export function SiteHeader() {
  const { data: session, isPending } = authClient.useSession();

  const user = session?.user;

  return (
    <header className="sticky top-0 z-40 border-b border-black/5 bg-white/90 backdrop-blur">
      <div className="container flex min-h-[72px] items-center justify-between gap-6">
        {/* Logo */}
        <Link
          href="/"
          className="flex items-center gap-2 text-xl font-black tracking-tight"
        >
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-leaf text-white">
            <ShoppingBag size={19} />
          </span>
          bechedaw<span className="text-leaf">.</span>
        </Link>

        {/* Navigation */}
        <nav className="hidden items-center gap-7 text-sm font-medium text-gray-600 md:flex">
          <Link href="/" className="transition-colors hover:text-leaf">
            Home
          </Link>
          <Link href="/browse" className="transition-colors hover:text-leaf">
            Browse Listings
          </Link>
          <Link href="/about" className="transition-colors hover:text-leaf">
            About
          </Link>
          <Link href="/contact" className="transition-colors hover:text-leaf">
            Contact
          </Link>
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-3">
          {/* Search */}
          <Link
            href="/browse"
            aria-label="Search listings"
            className="rounded-full border border-gray-200 p-2 transition-colors hover:border-leaf hover:text-leaf"
          >
            <Search size={17} />
          </Link>

          {/* Authentication */}
          {!isPending && (
            <>
              {user ? (
                /* Logged-in User */
                <Link
                  href={`/dashboard/${user.role}`}
                  aria-label="My profile"
                  title={user.name || "My profile"}
                  className="relative flex h-10 w-10 items-center justify-center overflow-hidden rounded-full border-2 border-leaf/30 bg-leaf/10 transition-all hover:border-leaf hover:ring-4 hover:ring-leaf/10"
                >
                  {user.image ? (
                    <Image
                      src={user.image}
                      alt={user.name || "User profile"}
                      fill
                      sizes="40px"
                      className="object -cover"
                    />
                  ) : (
                    <UserRound className="h-5 w-5 text-leaf" />
                  )}
                </Link>
              ) : (
                /* Guest User */
                <>
                  <Link
                    href="/login"
                    className="hidden text-sm font-semibold transition-colors hover:text-leaf sm:block"
                  >
                    Log in
                  </Link>

                  <Link
                    href="/register"
                    className="rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-white transition-all hover:bg-leaf"
                  >
                    Join free
                  </Link>
                </>
              )}
            </>
          )}

          {/* Loading Placeholder */}
          {isPending && (
            <div className="h-10 w-10 animate-pulse rounded-full bg-gray-200" />
          )}
        </div>
      </div>
    </header>
  );
}
