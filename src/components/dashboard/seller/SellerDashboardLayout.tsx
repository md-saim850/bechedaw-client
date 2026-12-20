"use client";

import { useState } from "react";

import { SellerHeader } from "./SellerHeader";
import { SellerMobileNavigation } from "./SellerMobileNavigation";
import { SellerSidebar } from "./SellerSidebar";
import type { SellerDashboardUser } from "./types";

interface SellerDashboardLayoutProps {
  user: SellerDashboardUser;
  children: React.ReactNode;
}

export function SellerDashboardLayout({
  user,
  children,
}: SellerDashboardLayoutProps) {
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  return (
    <div className="flex min-h-screen bg-[#F7F9F7]">
      <SellerSidebar businessName={user.businessName} />

      <SellerMobileNavigation
        open={mobileNavOpen}
        onClose={() => setMobileNavOpen(false)}
        businessName={user.businessName}
      />

      <div className="flex min-w-0 flex-1 flex-col">
        <SellerHeader
          user={user}
          onMenuClick={() => setMobileNavOpen(true)}
        />

        <main className="mx-auto w-full max-w-[1600px] flex-1 p-4 sm:p-6 lg:p-8">
          {children}
        </main>
      </div>
    </div>
  );
}
