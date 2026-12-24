"use client";

import { useCallback, useEffect, useState } from "react";
import {
  AlertTriangle,
  Loader2,
  Plus,
  RotateCcw,
  Search,
  Tags,
  X,
} from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import {
  createAdminCategory,
  deleteAdminCategory,
  getAdminCategories,
  updateAdminCategory,
  updateAdminCategoryStatus,
} from "@/lib/admin-categories";
import { cn } from "@/lib/utils";
import { CategoriesPagination } from "./CategoriesPagination";
import { CategoryDeleteDialog } from "./CategoryDeleteDialog";
import { CategoryForm } from "./CategoryForm";
import { CategoryTable } from "./CategoryTable";
import type {
  AdminCategoriesMeta,
  AdminCategory,
  AdminCategoryStatusFilter,
  CategoryPayload,
} from "./types";

const PAGE_SIZE = 10;

const EMPTY_META: AdminCategoriesMeta = {
  page: 1,
  limit: PAGE_SIZE,
  total: 0,
  totalPages: 0,
  hasNextPage: false,
  hasPreviousPage: false,
};

const STATUS_FILTERS: Array<{
  value: AdminCategoryStatusFilter;
  label: string;
}> = [
  { value: "all", label: "All" },
  { value: "active", label: "Active" },
  { value: "inactive", label: "Inactive" },
];

function CategoriesSkeleton() {
  return (
    <div
      className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm"
      aria-busy="true"
      aria-label="Loading categories"
    >
      <div className="flex items-center justify-between border-b border-gray-100 px-5 py-4">
        <div>
          <div className="h-5 w-36 animate-pulse rounded bg-gray-100" />
          <div className="mt-2 h-3 w-28 animate-pulse rounded bg-gray-100" />
        </div>
        <div className="h-8 w-24 animate-pulse rounded-lg bg-gray-100" />
      </div>
      <div className="space-y-3 p-5">
        {[0, 1, 2, 3, 4].map((row) => (
          <div key={row} className="flex items-center gap-4">
            <div className="h-12 w-12 shrink-0 animate-pulse rounded-xl bg-gray-100" />
            <div className="flex-1 space-y-2">
              <div className="h-4 w-40 animate-pulse rounded bg-gray-100" />
              <div className="h-3 w-64 max-w-full animate-pulse rounded bg-gray-100" />
            </div>
            <div className="h-6 w-20 animate-pulse rounded-full bg-gray-100" />
            <div className="h-4 w-24 animate-pulse rounded bg-gray-100" />
          </div>
        ))}
      </div>
    </div>
  );
}

export function AdminCategoriesPage() {
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [statusFilter, setStatusFilter] =
    useState<AdminCategoryStatusFilter>("all");
  const [page, setPage] = useState(1);

  const [categories, setCategories] = useState<AdminCategory[]>([]);
  const [meta, setMeta] = useState<AdminCategoriesMeta>(EMPTY_META);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [reloadKey, setReloadKey] = useState(0);

  const [formOpen, setFormOpen] = useState(false);
  const [editingCategory, setEditingCategory] =
    useState<AdminCategory | null>(null);
  const [formSubmitting, setFormSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  const [deleteTarget, setDeleteTarget] = useState<AdminCategory | null>(null);
  const [deleteSubmitting, setDeleteSubmitting] = useState(false);
  const [deleteError, setDeleteError] = useState<string | null>(null);

  const [statusUpdatingId, setStatusUpdatingId] = useState<string | null>(null);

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

    getAdminCategories({
      q: debouncedSearch,
      status: statusFilter,
      page,
      limit: PAGE_SIZE,
    })
      .then((result) => {
        if (!active) return;
        setCategories(result.items);
        setMeta(result.meta);
      })
      .catch((loadError) => {
        if (!active) return;
        setError(
          loadError instanceof Error
            ? loadError.message
            : "Unable to load categories",
        );
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [debouncedSearch, statusFilter, page, reloadKey]);

  useEffect(() => {
    if (loading) return;
    const maxPage = Math.max(1, meta.totalPages);
    if (page > maxPage) setPage(maxPage);
  }, [loading, meta.totalPages, page]);

  const retry = useCallback(() => {
    setReloadKey((key) => key + 1);
  }, []);

  const handleStatusFilterChange = useCallback(
    (value: AdminCategoryStatusFilter) => {
      setStatusFilter(value);
      setPage(1);
    },
    [],
  );

  const clearFilters = useCallback(() => {
    setSearch("");
    setDebouncedSearch("");
    setStatusFilter("all");
    setPage(1);
  }, []);

  const openCreate = useCallback(() => {
    setEditingCategory(null);
    setFormError(null);
    setFormOpen(true);
  }, []);

  const openEdit = useCallback((category: AdminCategory) => {
    setEditingCategory(category);
    setFormError(null);
    setFormOpen(true);
  }, []);

  const closeForm = useCallback(() => {
    if (formSubmitting) return;
    setFormOpen(false);
    setEditingCategory(null);
    setFormError(null);
  }, [formSubmitting]);

  const handleFormSubmit = useCallback(
    async (payload: CategoryPayload) => {
      if (formSubmitting) return;
      setFormSubmitting(true);
      setFormError(null);

      try {
        if (editingCategory) {
          const updated = await updateAdminCategory(
            editingCategory._id,
            payload,
          );
          toast.success(`“${updated.name}” updated`);
        } else {
          const created = await createAdminCategory(payload);
          toast.success(`“${created.name}” created`);
          setPage(1);
        }

        setFormOpen(false);
        setEditingCategory(null);
        setReloadKey((key) => key + 1);
      } catch (submitError) {
        const message =
          submitError instanceof Error
            ? submitError.message
            : "Unable to save category";
        setFormError(message);
        toast.error(message);
      } finally {
        setFormSubmitting(false);
      }
    },
    [editingCategory, formSubmitting],
  );

  const handleToggleStatus = useCallback(
    async (category: AdminCategory) => {
      if (statusUpdatingId) return;
      setStatusUpdatingId(category._id);

      try {
        const updated = await updateAdminCategoryStatus(
          category._id,
          !category.isActive,
        );
        toast.success(
          `“${updated.name}” ${updated.isActive ? "activated" : "deactivated"}`,
        );
        setCategories((current) =>
          current.map((item) =>
            item._id === updated._id ? updated : item,
          ),
        );
        setReloadKey((key) => key + 1);
      } catch (toggleError) {
        toast.error(
          toggleError instanceof Error
            ? toggleError.message
            : "Unable to update category status",
        );
      } finally {
        setStatusUpdatingId(null);
      }
    },
    [statusUpdatingId],
  );

  const requestDelete = useCallback((category: AdminCategory) => {
    if (category.listingCount > 0) {
      toast.error(
        `Cannot delete “${category.name}” because ${category.listingCount} ${
          category.listingCount === 1 ? "listing is" : "listings are"
        } attached to it`,
      );
      return;
    }
    setDeleteError(null);
    setDeleteTarget(category);
  }, []);

  const closeDelete = useCallback(() => {
    if (deleteSubmitting) return;
    setDeleteTarget(null);
    setDeleteError(null);
  }, [deleteSubmitting]);

  const handleConfirmDelete = useCallback(async () => {
    if (!deleteTarget || deleteSubmitting) return;
    const target = deleteTarget;
    setDeleteSubmitting(true);
    setDeleteError(null);

    try {
      await deleteAdminCategory(target._id);
      toast.success(`“${target.name}” deleted`);
      setDeleteTarget(null);
      setDeleteError(null);
      setReloadKey((key) => key + 1);
    } catch (deleteFailure) {
      const message =
        deleteFailure instanceof Error
          ? deleteFailure.message
          : "Unable to delete category";
      setDeleteError(message);
      toast.error(message);
      setReloadKey((key) => key + 1);
    } finally {
      setDeleteSubmitting(false);
    }
  }, [deleteTarget, deleteSubmitting]);

  const hasFilters = Boolean(
    debouncedSearch || search.trim() || statusFilter !== "all",
  );
  const isInitialLoading = loading && categories.length === 0 && !error;
  const showListSection =
    !error && (meta.total > 0 || categories.length > 0 || hasFilters);

  return (
    <div className="space-y-6 sm:space-y-7">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-leaf">
            Admin Dashboard
          </p>
          <h1 className="mt-1 text-2xl font-black text-ink sm:text-3xl">
            Category Management
          </h1>
          <p className="mt-1.5 max-w-2xl text-sm text-gray-500">
            Create and organize marketplace categories, manage availability,
            and monitor how many listings reference each category.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div className="inline-flex w-fit items-center gap-2 rounded-xl border border-gray-100 bg-white px-3.5 py-2.5 text-sm font-semibold text-gray-700 shadow-sm">
            <Tags size={17} className="text-leaf" />
            {meta.total.toLocaleString("en-BD")}{" "}
            {meta.total === 1 ? "category" : "categories"}
          </div>

          <Button
            type="button"
            onClick={openCreate}
            className="h-10 rounded-xl bg-leaf px-4 text-white hover:bg-leaf/90"
          >
            <Plus size={16} />
            New Category
          </Button>
        </div>
      </header>

      <section className="flex flex-col gap-3 rounded-2xl border border-gray-100 bg-white p-4 shadow-sm lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-1 flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative w-full sm:max-w-md">
            <Search
              size={16}
              aria-hidden="true"
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            />
            <Input
              id="admin-categories-search"
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search categories..."
              aria-label="Search categories by name or description"
              className="h-10 w-full rounded-xl border-gray-200 bg-white pl-9 pr-9 text-sm focus-visible:ring-leaf [&::-webkit-search-cancel-button]:hidden"
            />
            {search ? (
              <button
                type="button"
                onClick={() => setSearch("")}
                aria-label="Clear search"
                className="absolute right-2 top-1/2 flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-md text-gray-400 transition hover:bg-gray-100 hover:text-gray-600"
              >
                <X size={14} />
              </button>
            ) : null}
          </div>

          <div
            role="group"
            aria-label="Filter categories by status"
            className="flex flex-wrap items-center gap-1.5"
          >
            {STATUS_FILTERS.map((filter) => {
              const active = statusFilter === filter.value;
              return (
                <button
                  key={filter.value}
                  type="button"
                  onClick={() => handleStatusFilterChange(filter.value)}
                  disabled={loading && isInitialLoading}
                  aria-pressed={active}
                  className={cn(
                    "h-9 rounded-lg border px-3 text-xs font-semibold transition disabled:cursor-not-allowed disabled:opacity-50",
                    active
                      ? "border-leaf bg-leaf text-white shadow-sm"
                      : "border-gray-200 bg-white text-gray-600 hover:border-leaf hover:text-leaf",
                  )}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex items-center gap-2 text-xs text-gray-500">
          {loading && !isInitialLoading ? (
            <span className="inline-flex items-center gap-1.5 font-medium text-leaf">
              <Loader2 size={14} className="animate-spin" />
              Updating...
            </span>
          ) : (
            <span>Search by category name or description.</span>
          )}
        </div>
      </section>

      {isInitialLoading ? (
        <CategoriesSkeleton />
      ) : error ? (
        <div
          role="alert"
          className="rounded-2xl border border-red-100 bg-white p-8 text-center shadow-sm sm:p-12"
        >
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-red-50 text-red-500">
            <AlertTriangle size={30} />
          </div>

          <h2 className="mt-4 text-lg font-bold text-gray-900">
            Couldn&apos;t load categories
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
        <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-gray-200 bg-white px-4 py-14 text-center shadow-sm sm:px-8">
          <div
            className={cn(
              "flex h-16 w-16 items-center justify-center rounded-2xl",
              hasFilters ? "bg-amber-50 text-amber-600" : "bg-mint text-leaf",
            )}
          >
            {hasFilters ? <Search size={30} /> : <Tags size={30} />}
          </div>
          <h2 className="mt-4 text-lg font-bold text-gray-900">
            {hasFilters
              ? "No categories match your filters"
              : "No categories yet"}
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-gray-500">
            {hasFilters
              ? "Try a different search term or status filter."
              : "Create your first category to start organizing marketplace listings."}
          </p>
          {hasFilters ? (
            <Button
              type="button"
              variant="outline"
              onClick={clearFilters}
              className="mt-5 rounded-xl border-gray-200 text-gray-700 hover:border-leaf hover:bg-green-50 hover:text-leaf"
            >
              <RotateCcw size={15} />
              Clear filters
            </Button>
          ) : (
            <Button
              type="button"
              onClick={openCreate}
              className="mt-5 rounded-xl bg-leaf text-white hover:bg-leaf/90"
            >
              <Plus size={15} />
              New Category
            </Button>
          )}
        </div>
      ) : showListSection ? (
        <section
          className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm"
          aria-label="Marketplace categories"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-100 px-5 py-4">
            <div>
              <h2 className="font-bold text-gray-900">All Categories</h2>
              <p className="mt-1 text-xs text-gray-500">
                {meta.total.toLocaleString("en-BD")}{" "}
                {meta.total === 1 ? "category" : "categories"} found
                {debouncedSearch ? ` for “${debouncedSearch}”` : ""}
              </p>
            </div>

            {loading ? (
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-leaf">
                <Loader2 size={14} className="animate-spin" />
                Updating...
              </span>
            ) : null}
          </div>

          <div
            className={cn(
              "transition-opacity",
              loading && "pointer-events-none opacity-60",
            )}
          >
            <CategoryTable
              categories={categories}
              disabled={formSubmitting || deleteSubmitting}
              statusUpdatingId={statusUpdatingId}
              onEdit={openEdit}
              onToggleStatus={handleToggleStatus}
              onDelete={requestDelete}
            />
          </div>

          <CategoriesPagination
            page={page}
            totalPages={meta.totalPages}
            total={meta.total}
            limit={meta.limit}
            disabled={loading}
            onPageChange={setPage}
          />
        </section>
      ) : null}

      <Dialog
        open={formOpen}
        onOpenChange={(open) => {
          if (formSubmitting) return;
          setFormOpen(open);
          if (!open) {
            setEditingCategory(null);
            setFormError(null);
          }
        }}
      >
        <DialogContent
          className="max-h-[92vh] max-w-xl overflow-y-auto"
          onEscapeKeyDown={(event) => {
            if (formSubmitting) event.preventDefault();
          }}
          onPointerDownOutside={(event) => {
            if (formSubmitting) event.preventDefault();
          }}
        >
          <DialogHeader>
            <DialogTitle>
              {editingCategory ? "Edit Category" : "Create Category"}
            </DialogTitle>
            <DialogDescription>
              {editingCategory
                ? "Update the category details, image or availability."
                : "Add a new category that sellers can use for their listings."}
            </DialogDescription>
          </DialogHeader>

          <CategoryForm
            key={editingCategory?._id ?? "create"}
            category={editingCategory}
            isSubmitting={formSubmitting}
            serverError={formError}
            onCancel={closeForm}
            onSubmit={handleFormSubmit}
          />
        </DialogContent>
      </Dialog>

      <CategoryDeleteDialog
        category={deleteTarget}
        isSubmitting={deleteSubmitting}
        error={deleteError}
        onClose={closeDelete}
        onConfirm={handleConfirmDelete}
      />
    </div>
  );
}
