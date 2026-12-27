"use client";

import { useState } from "react";

import type { UserDashboardUser } from "./UserAccessGuard";
import { UserHeader } from "./UserHeader";
import { UserSidebar } from "./UserSidebar";

interface UserDashboardLayoutProps {
  user: UserDashboardUser;
  children: React.ReactNode;
}

export function UserDashboardLayout({
  user,
  children,
}: UserDashboardLayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#F7F9F7] lg:flex">
      <UserSidebar
        open={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      <div className="min-w-0 flex-1">
        <UserHeader user={user} onMenuClick={() => setSidebarOpen(true)} />

        <main className="mx-auto w-full max-w-[1600px] p-4 sm:p-6 lg:p-8">
          {children}
        </main>
      </div>
    </div>
  );
}
