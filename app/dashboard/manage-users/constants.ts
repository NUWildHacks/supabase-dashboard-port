import type { SortingState } from "@tanstack/react-table";

/**
 * Header text for each users table column, keyed by column id.
 * The column headers and the Show/hide columns menu both use these labels.
 */
export const USERS_COLUMN_LABELS = {
  first_name: "First Name",
  last_name: "Last Name",
  email: "Email",
  github_username: "GitHub Username",
  affiliated_company: "Affiliated Company",
  modality: "Modality",
  mentoring_timeslot: "Mentoring Timeslot",
  dietary_restrictions: "Dietary Restrictions",
  other_dietary_restrictions: "Other Dietary Restrictions",
  tshirt_size: "T-Shirt Size",
  onboarded: "Onboarded",
  created_at: "Joined At",
} as const;

export type UsersColumnId = keyof typeof USERS_COLUMN_LABELS;

/**
 * The "None" option in `data/dietary-restrictions.json`. The users table sorts users
 * with only this option (or no option) after all other users.
 */
export const NO_DIETARY_RESTRICTION = "None" as const;

/**
 * Typed "Other Dietary Restrictions" values that mean "no restriction". The users table
 * compares them after it trims spaces and makes the text lowercase, and sorts these users
 * after all other users.
 */
export const NO_OTHER_DIETARY_RESTRICTION_VALUES: readonly string[] = [
  "none",
  "n/a",
  "na",
];

/** Default users table sort: newest users first. */
export const DEFAULT_USERS_SORTING: SortingState = [
  { id: "created_at", desc: true },
];
