import type { Office, Person } from "./types";

/**
 * Details only the owner can supply. While a value is empty, its part of the site stays hidden;
 * fill it in and it appears on About, on Contact and in the search data.
 */
export const office: Office | null = null;

/** Real people only, with their permission. Photos go in public/team. */
export const team: Person[] = [];
