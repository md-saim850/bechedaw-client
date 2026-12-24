"use client";

import { useCallback, useEffect, useState } from "react";
import {
  AlertTriangle,
  Loader2,
  RotateCcw,
  UserPlus,
  Users,
} from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { authClient } from "@/lib/auth-client";
import {
  getAdminUsers,
  promoteAdminUserToSeller,
  updateAdminUserBanStatus,
} from "@/lib/admin-users";
import { cn } from "@/lib/utils";
import { EmptyUsersState } from "./EmptyUsersState";
import { UserConfirmDialog } from "./UserConfirmDialog";
import { UserDetails } from "./UserDetails";
import { UsersPagination } from "./UsersPagination";
import { UsersSearch } from "./UsersSearch";
import { UsersSkeleton } from "./UsersSkeleton";
import { UsersTable } from "./UsersTable";
import type {
  AdminUser,
  AdminUsersMeta,
  UserConfirmAction,
} from "./types";

const PAGE_SIZE = 10;

const EMPTY_META: AdminUsersMeta = {
  page: 1,
  limit: PAGE_SIZE,
  total: 0,
  totalPages: 0,
  hasNextPage: false,
  hasPreviousPage: false,
};

export function AdminUsersPage() {
  const { data: session } = authClient.useSession();
  const currentUserId = session?.user?.id;

  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [page, setPage] = useState(1);

  const [users, setUsers] = useState<AdminUser[]>([]);
  const [meta, setMeta] = useState<AdminUsersMeta>(EMPTY_META);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [reloadKey, setReloadKey] = useState(0);

  const [detailsId, setDetailsId] = useState<string | null>(null);
  const [detailRefreshKey, setDetailRefreshKey] = useState(0);

  const [confirmTarget, setConfirmTarget] = useState<AdminUser | null>(null);
  const [confirmAction, setConfirmAction] =
    useState<UserConfirmAction | null>(null);
  const [actionSubmitting, setActionSubmitting] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search.trim());
      setPage(1);
    }, 350);

    return () => clearTimeout(timer);
  }, [search]);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError(null);

    getAdminUsers({
      q: debouncedSearch,
      page,
      limit: PAGE_SIZE,
    })
      .then((result) => {
        if (!active) return;
        setUsers(result.items);
        setMeta(result.meta);
      })
      .catch((loadError) => {
        if (!active) return;
        setError(
          loadError instanceof Error
            ? loadError.message
            : "Unable to load users",
        );
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [debouncedSearch, page, reloadKey]);

  useEffect(() => {
    if (loading) return;
    const maxPage = Math.max(1, meta.totalPages);
    if (page > maxPage) setPage(maxPage);
  }, [loading, meta.totalPages, page]);

  const retry = useCallback(() => {
    setReloadKey((key) => key + 1);
  }, []);

  const clearSearch = useCallback(() => {
    setSearch("");
    setDebouncedSearch("");
    setPage(1);
  }, []);

  const openDetails = useCallback((user: AdminUser) => {
    setDetailsId(user._id);
  }, []);

  const closeDetails = useCallback(() => {
    setDetailsId(null);
  }, []);

  const requestToggleBan = useCallback((user: AdminUser) => {
    setConfirmTarget(user);
    setConfirmAction(user.isBanned ? "unban" : "ban");
  }, []);

  const requestPromote = useCallback((user: AdminUser) => {
    setConfirmTarget(user);
    setConfirmAction("promote");
  }, []);

  const closeConfirm = useCallback(() => {
    if (actionSubmitting) return;
    setConfirmTarget(null);
    setConfirmAction(null);
  }, [actionSubmitting]);

  const handleConfirmAction = useCallback(async () => {
    if (!confirmTarget || !confirmAction || actionSubmitting) return;

    const target = confirmTarget;
    const action = confirmAction;
    const label = target.name || target.email || "User";
    setActionSubmitting(true);

    try {
      if (action === "promote") {
        await promoteAdminUserToSeller(target._id);
        toast.success(`${label} promoted to seller`);
      } else {
        const isBanned = action === "ban";
        await updateAdminUserBanStatus(target._id, isBanned);
        toast.success(
          isBanned
            ? `${label} has been banned`
            : `${label} has been unbanned`,
        );
      }

      setConfirmTarget(null);
      setConfirmAction(null);
      setReloadKey((key) => key + 1);
      setDetailRefreshKey((key) => key + 1);
    } catch (actionError) {
      toast.error(
        actionError instanceof Error
          ? actionError.message
          : "Unable to update user",
      );
    } finally {
      setActionSubmitting(false);
    }
  }, [confirmTarget, confirmAction, actionSubmitting]);

  const hasSearch = Boolean(debouncedSearch || search.trim());
  const isInitialLoading = loading && users.length === 0 && !error;
  const showListSection = !error && (meta.total > 0 || users.length > 0 || hasSearch);

  return (
    <div className="space-y-6 sm:space-y-7">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-leaf">
            Admin Dashboard
          </p>
          <h1 className="mt-1 text-2xl font-black text-ink sm:text-3xl">
            User Management
          </h1>
          <p className="mt-1.5 max-w-2xl text-sm text-gray-500">
            Browse, search and moderate all registered marketplace accounts,
            review their orders, manage bans and promote eligible users to
            sellers.
          </p>
        </div>

        <div className="inline-flex w-fit items-center gap-2 rounded-xl border border-gray-100 bg-white px-3.5 py-2.5 text-sm font-semibold text-gray-700 shadow-sm">
          <Users size={17} className="text-leaf" />
          {meta.total.toLocaleString("en-BD")}{" "}
          {meta.total === 1 ? "user" : "users"}
        </div>
      </header>

      <section className="flex flex-col gap-3 rounded-2xl border border-gray-100 bg-white p-4 shadow-sm sm:flex-row sm:items-center sm:justify-between">
        <UsersSearch
          value={search}
          onChange={setSearch}
          className="w-full sm:max-w-md"
        />

        <div className="flex items-center gap-2 text-xs text-gray-500">
          {loading && !isInitialLoading ? (
            <span className="inline-flex items-center gap-1.5 font-medium text-leaf">
              <Loader2 size={14} className="animate-spin" />
              Updating...
            </span>
          ) : (
            <span>Search matches account name and email.</span>
          )}
        </div>
      </section>

      {isInitialLoading ? (
        <UsersSkeleton />
      ) : error ? (
        <div
          role="alert"
          className="rounded-2xl border border-red-100 bg-white p-8 text-center shadow-sm sm:p-12"
        >
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-red-50 text-red-500">
            <AlertTriangle size={30} />
          </div>

          <h2 className="mt-4 text-lg font-bold text-gray-900">
            Couldn&apos;t load users
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-gray-500">
            {error}
          </p>

          <Button
            type="button"
            onClick={retry}
            className="mt-5 rounded-xl bg-leaf text-white hover:bg-leaf/90"
          >
            <RotateCcw />
            Try again
          </Button>
        </div>
      ) : meta.total === 0 ? (
        <EmptyUsersState
          variant={hasSearch ? "no-results" : "empty"}
          onClearSearch={clearSearch}
        />
      ) : showListSection ? (
        <section
          className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm"
          aria-label="User accounts"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-100 px-5 py-4">
            <div>
              <h2 className="font-bold text-gray-900">All Users</h2>
              <p className="mt-1 text-xs text-gray-500">
                {meta.total} {meta.total === 1 ? "account" : "accounts"} found
                {debouncedSearch ? ` for “${debouncedSearch}”` : ""}
              </p>
            </div>

            {loading ? (
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-leaf">
                <Loader2 size={14} className="animate-spin" />
                Updating...
              </span>
            ) : (
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-gray-400">
                <UserPlus size={14} />
                Admin controls
              </span>
            )}
          </div>

          <div
            className={cn(
              "transition-opacity",
              loading && "pointer-events-none opacity-60",
            )}
          >
            <UsersTable
              users={users}
              currentUserId={currentUserId}
              disabled={actionSubmitting}
              onView={openDetails}
              onToggleBan={requestToggleBan}
              onPromote={requestPromote}
            />
          </div>

          <UsersPagination
            page={page}
            totalPages={meta.totalPages}
            total={meta.total}
            limit={meta.limit}
            disabled={loading}
            onPageChange={setPage}
          />
        </section>
      ) : null}

      <UserDetails
        userId={detailsId}
        currentUserId={currentUserId}
        refreshKey={detailRefreshKey}
        onClose={closeDetails}
        onToggleBan={requestToggleBan}
        onPromote={requestPromote}
      />

      <UserConfirmDialog
        user={confirmTarget}
        action={confirmAction}
        isSubmitting={actionSubmitting}
        onClose={closeConfirm}
        onConfirm={handleConfirmAction}
      />
    </div>
  );
}
