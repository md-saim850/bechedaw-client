"use client";

import { AlertCircle, Loader2, RotateCcw } from "lucide-react";

import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";
import type { ListingCategoryOption } from "../types";

interface ListingCategorySelectProps {
  value: string;
  onChange: (value: string) => void;
  categories: ListingCategoryOption[];
  loading?: boolean;
  loadError?: string | null;
  onRetry?: () => void;
  error?: string;
  disabled?: boolean;
}

export function ListingCategorySelect({
  value,
  onChange,
  categories,
  loading = false,
  loadError,
  onRetry,
  error,
  disabled = false,
}: ListingCategorySelectProps) {
  const isDisabled =
    disabled || loading || Boolean(loadError) || categories.length === 0;

  return (
    <div className="space-y-2">
      <Label
        htmlFor="listing-category"
        className="font-semibold text-gray-700"
      >
        Category <span className="text-red-500">*</span>
      </Label>

      <Select
        value={value}
        onValueChange={onChange}
        disabled={isDisabled}
      >
        <SelectTrigger
          id="listing-category"
          aria-invalid={Boolean(error)}
          className={cn(
            "h-11 rounded-xl border-gray-200 bg-white text-sm focus:ring-leaf",
            error && "border-red-300 focus:ring-red-400",
          )}
        >
          <SelectValue
            placeholder={
              loading
                ? "Loading categories..."
                : loadError
                  ? "Categories unavailable"
                  : "Select a category"
            }
          />
        </SelectTrigger>
        <SelectContent className="border-gray-200 bg-white text-gray-900">
          {categories.map((category) => (
            <SelectItem key={category.value} value={category.value}>
              {category.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      {loading ? (
        <p className="flex items-center gap-1.5 text-xs text-gray-500">
          <Loader2 size={12} className="animate-spin" aria-hidden="true" />
          Loading categories...
        </p>
      ) : null}

      {loadError ? (
        <div
          role="alert"
          className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-red-500"
        >
          <span className="inline-flex items-center gap-1">
            <AlertCircle size={13} aria-hidden="true" />
            {loadError}
          </span>
          {onRetry ? (
            <button
              type="button"
              onClick={onRetry}
              className="inline-flex items-center gap-1 font-semibold text-leaf hover:underline"
            >
              <RotateCcw size={12} aria-hidden="true" />
              Retry
            </button>
          ) : null}
        </div>
      ) : null}

      {!loading && !loadError && categories.length === 0 ? (
        <p className="text-xs text-amber-600">
          No categories are available right now.
        </p>
      ) : null}

      {!loading && !loadError && categories.length > 0 ? (
        <p className="text-xs text-gray-400">
          Categories are loaded from the marketplace catalog.
        </p>
      ) : null}

      {error ? (
        <p role="alert" className="text-xs text-red-500">
          {error}
        </p>
      ) : null}
    </div>
  );
}
