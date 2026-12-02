"use client";

import type { Column } from "@tanstack/react-table";
import {
  ArrowDown,
  ArrowUp,
  ChevronsUpDown,
  CircleIcon,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib";

type DataTableColumnHeaderProps<TData, TValue> = {
  column: Column<TData, TValue>;
  title: string;
};

type SortDirection = "asc" | "desc";

const SORT_OPTIONS: {
  direction: SortDirection;
  label: string;
}[] = [
  { direction: "asc", label: "Sort Ascending" },
  { direction: "desc", label: "Sort Descending" },
];

/**
 * Column header for a TanStack table. If the column can sort, the header opens
 * a menu with "Sort Ascending" and "Sort Descending". A dot on the right marks
 * the active option. A click on the active option turns the sort off; a click on the other
 * option changes the direction. The icon next to the title shows the current
 * sort.
 *
 * @example
 * ```tsx
 * header: ({ column }) => (
 *   <DataTableColumnHeader column={column} title="Email" />
 * )
 * ```
 */
const DataTableColumnHeader = <TData, TValue>({
  column,
  title,
}: DataTableColumnHeaderProps<TData, TValue>) => {
  if (!column.getCanSort()) {
    return <span>{title}</span>;
  }

  const sortDirection = column.getIsSorted();

  const handleSelectSort = (direction: SortDirection) => {
    if (sortDirection === direction) {
      column.clearSorting();
    } else {
      column.toggleSorting(direction === "desc");
    }
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost">
          {title}
          {sortDirection === "asc" ? (
            <ArrowUp />
          ) : sortDirection === "desc" ? (
            <ArrowDown />
          ) : (
            <ChevronsUpDown className="text-muted-foreground" />
          )}
          <span className="sr-only">
            {sortDirection === "asc"
              ? "sorted ascending"
              : sortDirection === "desc"
                ? "sorted descending"
                : "not sorted"}
          </span>
        </Button>
      </DropdownMenuTrigger>
      {/* min-w-0: fit the menu to the short sort options, not the 8rem default. */}
      <DropdownMenuContent
        align="start"
        className="min-w-0"
      >
        {/* Plain items with the dot on the right. The ShadCN radio item puts its dot on the
            left. role and aria-checked keep the radio meaning for screen readers. */}
        {SORT_OPTIONS.map(({ direction, label }) => {
          const isActive = sortDirection === direction;
          return (
            <DropdownMenuItem
              key={direction}
              role="menuitemradio"
              aria-checked={isActive}
              onSelect={() => handleSelectSort(direction)}
            >
              {label}
              {/* Always render the dot, so the menu width does not change. */}
              <CircleIcon
                className={cn(
                  "ml-auto size-2 fill-current text-current",
                  !isActive && "invisible"
                )}
              />
            </DropdownMenuItem>
          );
        })}
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default DataTableColumnHeader;
