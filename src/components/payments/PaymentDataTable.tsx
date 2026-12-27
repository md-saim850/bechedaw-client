"use client";

import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

export interface PaymentTableColumn<T> {
  key: string;
  header: string;
  headerClassName?: string;
  cellClassName?: string;
  render: (item: T) => ReactNode;
}

interface PaymentDataTableProps<T> {
  data: T[];
  columns: PaymentTableColumn<T>[];
  getRowKey: (item: T) => string;
  caption?: string;
  minWidthClassName?: string;
}

export function PaymentDataTable<T>({
  data,
  columns,
  getRowKey,
  caption,
  minWidthClassName = "min-w-[980px]",
}: PaymentDataTableProps<T>) {
  return (
    <div className="overflow-x-auto">
      <table className={cn("w-full text-left", minWidthClassName)}>
        {caption ? <caption className="sr-only">{caption}</caption> : null}
        <thead>
          <tr className="border-b border-gray-100 bg-gray-50 text-xs font-semibold uppercase tracking-wide text-gray-500">
            {columns.map((column, index) => (
              <th
                key={column.key}
                scope="col"
                className={cn(
                  "px-4 py-3",
                  index === 0 && "rounded-l-xl",
                  index === columns.length - 1 && "rounded-r-xl",
                  column.headerClassName,
                )}
              >
                {column.header}
              </th>
            ))}
          </tr>
        </thead>

        <tbody>
          {data.map((item) => (
            <tr
              key={getRowKey(item)}
              className="border-b border-gray-100 last:border-0 hover:bg-gray-50/70"
            >
              {columns.map((column) => (
                <td
                  key={column.key}
                  className={cn("px-4 py-4", column.cellClassName)}
                >
                  {column.render(item)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
