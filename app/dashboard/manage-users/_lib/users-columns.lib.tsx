"use client";

import type {
  ColumnDef,
  SortingFn,
} from "@tanstack/react-table";
import { MoreHorizontal } from "lucide-react";

import DataTableColumnHeader from "@/components/data-table-column-header";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  JUDGE,
  JUDGE_AND_MENTOR,
  PARTICIPANT,
  TSHIRT_SIZES,
  WAITLISTED,
} from "@/constants";
import { UseConfirmDeleteDialogReturn } from "@/hooks";
import {
  getDateFromMilliseconds,
  getTimeFromMilliseconds,
} from "@/lib";
import type { User } from "@/types";

import {
  NO_DIETARY_RESTRICTION,
  NO_OTHER_DIETARY_RESTRICTION_VALUES,
  USERS_COLUMN_LABELS,
} from "../constants";

/** Sort T-shirt sizes from smallest to largest (the order in `TSHIRT_SIZES`). */
const sortByTShirtSize: SortingFn<User> = (
  rowA,
  rowB,
  columnId
) =>
  TSHIRT_SIZES.indexOf(rowA.getValue<string>(columnId)) -
  TSHIRT_SIZES.indexOf(rowB.getValue<string>(columnId));

/**
 * Get users table columns based on role.
 * Returns different columns for different user roles.
 *
 * @param role - The user role to determine which columns to show
 * @param handleOpenConfirmDeleteDialog - Callback function to handle user deletion
 * @returns Array of column definitions for the users table
 * @example
 * ```ts
 * const columns = getUsersColumns(PARTICIPANT, handleOpenConfirmDeleteDialog);
 * ```
 */
export const getUsersColumns = (
  role: User["role"],
  handleOpenConfirmDeleteDialog: UseConfirmDeleteDialogReturn<User>["handleOpenConfirmDeleteDialog"]
): ColumnDef<User>[] => {
  const identificationColumns: ColumnDef<User>[] = [
    {
      id: "select",
      header: ({ table }) => (
        <Checkbox
          checked={
            table.getIsAllPageRowsSelected() ||
            (table.getIsSomePageRowsSelected() &&
              "indeterminate")
          }
          onCheckedChange={(value) =>
            table.toggleAllPageRowsSelected(!!value)
          }
          aria-label="Select all"
        />
      ),
      cell: ({ row }) => (
        <Checkbox
          checked={row.getIsSelected()}
          onCheckedChange={(value) =>
            row.toggleSelected(!!value)
          }
          aria-label="Select row"
        />
      ),
      enableSorting: false,
      enableHiding: false,
    },
    {
      accessorKey: "first_name",
      sortingFn: "alphanumeric",
      header: ({ column }) => (
        <DataTableColumnHeader
          column={column}
          title={USERS_COLUMN_LABELS.first_name}
        />
      ),
      cell: ({ row }) => {
        return (
          <div className="text-left text-muted-foreground">
            {row.original.first_name}
          </div>
        );
      },
    },
    {
      accessorKey: "last_name",
      sortingFn: "alphanumeric",
      header: ({ column }) => (
        <DataTableColumnHeader
          column={column}
          title={USERS_COLUMN_LABELS.last_name}
        />
      ),
      cell: ({ row }) => {
        return (
          <div className="text-left text-muted-foreground">
            {row.original.last_name}
          </div>
        );
      },
    },
    {
      accessorKey: "email",
      header: ({ column }) => (
        <DataTableColumnHeader
          column={column}
          title={USERS_COLUMN_LABELS.email}
        />
      ),
      sortingFn: "alphanumeric",
      cell: ({ row }) => {
        return (
          <div className="text-left text-muted-foreground">
            {row.original.email}
          </div>
        );
      },
    },
  ];

  const roleSpecificColumns: ColumnDef<User>[] = [];
  const roleSpecificMetadataColumns: ColumnDef<User>[] = [];

  if (role === PARTICIPANT || role === WAITLISTED) {
    roleSpecificColumns.push({
      id: "github_username",
      // Empty usernames sort as undefined, so they stay at the end.
      accessorFn: (user) =>
        ("github_username" in user &&
          user.github_username) ||
        undefined,
      header: ({ column }) => (
        <DataTableColumnHeader
          column={column}
          title={USERS_COLUMN_LABELS.github_username}
        />
      ),
      sortingFn: "alphanumeric",
      sortUndefined: "last",
      cell: ({ row }) => {
        const user = row.original;
        if (
          user.role === PARTICIPANT ||
          user.role === WAITLISTED
        ) {
          return (
            <div className="text-left text-muted-foreground">
              {user.github_username || "None"}
            </div>
          );
        }
        return null;
      },
    });
  } else if (role === JUDGE || role === JUDGE_AND_MENTOR) {
    roleSpecificColumns.push(
      {
        accessorKey: "affiliated_company",
        header: ({ column }) => (
          <DataTableColumnHeader
            column={column}
            title={USERS_COLUMN_LABELS.affiliated_company}
          />
        ),
        sortingFn: "alphanumeric",
        cell: ({ row }) => {
          const user = row.original;
          if (
            user.role === JUDGE ||
            user.role === JUDGE_AND_MENTOR
          ) {
            return (
              <div className="text-left text-muted-foreground">
                {user.affiliated_company}
              </div>
            );
          }
          return null;
        },
      },
      {
        accessorKey: "modality",
        header: ({ column }) => (
          <DataTableColumnHeader
            column={column}
            title={USERS_COLUMN_LABELS.modality}
          />
        ),
        sortingFn: "alphanumeric",
        cell: ({ row }) => {
          const user = row.original;
          if (
            user.role === JUDGE ||
            user.role === JUDGE_AND_MENTOR
          ) {
            return (
              <Badge variant="secondary">
                {user.modality}
              </Badge>
            );
          }
          return null;
        },
      },
      ...(role === JUDGE_AND_MENTOR
        ? [
            {
              id: "mentoring_timeslot",
              // No timeslot sorts as undefined, so it stays at the end.
              accessorFn: (user: User) =>
                ("mentoring_timeslot" in user &&
                  user.mentoring_timeslot) ||
                undefined,
              header: ({ column }) => (
                <DataTableColumnHeader
                  column={column}
                  title={
                    USERS_COLUMN_LABELS.mentoring_timeslot
                  }
                />
              ),
              sortingFn: "alphanumeric",
              sortUndefined: "last",
              cell: ({
                row,
              }: {
                row: { original: User };
              }) => {
                const user = row.original;
                if (user.role === JUDGE_AND_MENTOR) {
                  return (
                    <div className="text-left text-muted-foreground">
                      {user.mentoring_timeslot ??
                        "Not selected"}
                    </div>
                  );
                }
                return null;
              },
            } as ColumnDef<User>,
          ]
        : [])
    );

    roleSpecificMetadataColumns.push({
      id: "onboarded",
      // Sort by the Yes/No value that the cell shows: No = 0, Yes = 1.
      accessorFn: (user) =>
        "onboarded" in user && user.onboarded ? 1 : 0,
      sortingFn: "basic",
      header: ({ column }) => (
        <DataTableColumnHeader
          column={column}
          title={USERS_COLUMN_LABELS.onboarded}
        />
      ),
      cell: ({ row }) => {
        const user = row.original;
        if (
          user.role === JUDGE ||
          user.role === JUDGE_AND_MENTOR
        ) {
          if (user.onboarded) {
            return (
              <Badge
                variant="outline"
                className="border-none bg-green-600/10 text-green-600 focus-visible:ring-green-600/20 focus-visible:outline-none dark:bg-green-400/10 dark:text-green-400 dark:focus-visible:ring-green-400/40 [a&]:hover:bg-green-600/5 dark:[a&]:hover:bg-green-400/5"
              >
                Yes
              </Badge>
            );
          } else {
            return (
              <Badge
                variant="outline"
                className="bg-destructive/10 [a&]:hover:bg-destructive/5 focus-visible:ring-destructive/20 dark:focus-visible:ring-destructive/40 text-destructive border-none focus-visible:outline-none"
              >
                No
              </Badge>
            );
          }
        }
        return (
          <div className="text-left text-muted-foreground">{`${getDateFromMilliseconds(row.original.updated_at)}, ${getTimeFromMilliseconds(row.original.updated_at)}`}</div>
        );
      },
    });
  }

  const eventPlanningColumns: ColumnDef<User>[] = [
    {
      id: "dietary_restrictions",
      // Sort without the "None" option. A user with no other option sorts as undefined, so
      // the user stays at the end.
      accessorFn: (user) => {
        const restrictions =
          user.dietary_restrictions.filter(
            (restriction) =>
              restriction !== NO_DIETARY_RESTRICTION
          );
        return restrictions.length > 0
          ? restrictions.join(", ")
          : undefined;
      },
      header: ({ column }) => (
        <DataTableColumnHeader
          column={column}
          title={USERS_COLUMN_LABELS.dietary_restrictions}
        />
      ),
      sortingFn: "alphanumeric",
      sortUndefined: "last",
      cell: ({ row }) => {
        return (
          <div className="text-left text-muted-foreground">
            {row.original.dietary_restrictions.length > 0
              ? row.original.dietary_restrictions.join(", ")
              : "None"}
          </div>
        );
      },
    },
    {
      id: "other_dietary_restrictions",
      // A blank box or a typed "None", "N/A", or "NA" sorts as undefined, so the user stays
      // at the end.
      accessorFn: (user) => {
        const value =
          user.other_dietary_restrictions.trim();
        return value === "" ||
          NO_OTHER_DIETARY_RESTRICTION_VALUES.includes(
            value.toLowerCase()
          )
          ? undefined
          : value;
      },
      header: ({ column }) => (
        <DataTableColumnHeader
          column={column}
          title={
            USERS_COLUMN_LABELS.other_dietary_restrictions
          }
        />
      ),
      sortingFn: "alphanumeric",
      sortUndefined: "last",
      cell: ({ row }) => {
        return (
          <div className="text-left text-muted-foreground">
            {row.original.other_dietary_restrictions ||
              "None"}
          </div>
        );
      },
    },
    {
      accessorKey: "tshirt_size",
      header: ({ column }) => (
        <DataTableColumnHeader
          column={column}
          title={USERS_COLUMN_LABELS.tshirt_size}
        />
      ),
      sortingFn: sortByTShirtSize,
      cell: ({ row }) => {
        return (
          <Badge variant="secondary">
            {row.original.tshirt_size}
          </Badge>
        );
      },
    },
  ];

  const metadataColumns: ColumnDef<User>[] = [
    {
      accessorKey: "created_at",
      sortingFn: "basic",
      header: ({ column }) => (
        <DataTableColumnHeader
          column={column}
          title={USERS_COLUMN_LABELS.created_at}
        />
      ),
      cell: ({ row }) => {
        return (
          <div className="text-left text-muted-foreground">{`${getDateFromMilliseconds(row.original.created_at)}, ${getTimeFromMilliseconds(row.original.created_at)}`}</div>
        );
      },
    },
  ];

  const actionsColumn: ColumnDef<User>[] = [
    {
      accessorKey: "actions",
      header: () => null,
      cell: ({ row }) => {
        return (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon">
                <span className="sr-only">Open menu</span>
                <MoreHorizontal className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuLabel className="text-sm font-bold">
                Actions
              </DropdownMenuLabel>
              <DropdownMenuItem
                onClick={() =>
                  navigator.clipboard.writeText(
                    row.original.id
                  )
                }
              >
                Copy user ID
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={() =>
                  navigator.clipboard.writeText(
                    row.original.email
                  )
                }
              >
                Copy email
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem
                variant="destructive"
                onClick={() =>
                  handleOpenConfirmDeleteDialog([
                    row.original.id,
                  ])
                }
              >
                Delete user
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        );
      },
      enableHiding: false,
    },
  ];

  return [
    ...identificationColumns,
    ...roleSpecificColumns,
    ...eventPlanningColumns,
    ...roleSpecificMetadataColumns,
    ...metadataColumns,
    ...actionsColumn,
  ];
};
