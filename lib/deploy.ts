/**
 * Where the site is served from. Production (waslarabia.com) is the domain root.
 * A preview build (GitHub Pages) lives under /<repo-name> and must stay out of search results,
 * so it never competes with waslarabia.com. Set by next.config.ts from BASE_PATH and PREVIEW.
 */
export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
export const IS_PREVIEW = process.env.NEXT_PUBLIC_PREVIEW === "1";

/** Prefix a file in /public with the base path. Links via next/link get it automatically. */
export const asset = (path: string) => `${BASE_PATH}${path}`;
