/**
 * The only door between pages and content. Today it reads local files;
 * to move to a CMS, reimplement these functions (they are already async).
 */
import { authorities, business, footerNav, mainNav, serviceMenu } from "@/content/site";
import { routes, stations } from "@/content/routes";
import { IS_PREVIEW } from "./deploy";
import { activation, connectingServices, howWeWork, intake, proGro } from "@/content/services";
import { faqs } from "@/content/faqs";
import { testimonials } from "@/content/testimonials";
import { guideGroups, guides } from "@/content/guides";
import type { SetupRoute, Station } from "@/content/types";

export const getBusiness = async () => business;
export const getNav = async () => ({ main: mainNav, services: serviceMenu, footer: footerNav });
export const getAuthorities = async () => authorities;
export const getRoutes = async () => routes;
export const getRoute = async (slug: string) => routes.find((r) => r.slug === slug);
export const getStations = async () => stations;
export const getActivation = async () => activation;
export const getProGro = async () => proGro;
export const getConnectingServices = async () => connectingServices;
export const getHowWeWork = async () => howWeWork;
export const getIntake = async () => intake;
export const getFaqs = async () => faqs;
export const getGuides = async () => guides;
export const getGuideGroups = async () => guideGroups;
export const getGuide = async (slug: string) => guides.find((g) => g.slug === slug);
/** Sample quotes are placeholders: preview builds only, never the live site. */
export const getTestimonials = async () => testimonials.filter((t) => !t.sample || IS_PREVIEW);

export function stopsFor(route: SetupRoute, all: Record<string, Station>): Station[] {
  return route.stations.map((id) => all[id]);
}

/** Last time content was reviewed. Feeds the sitemap. */
export const CONTENT_UPDATED = "2026-12-23";
