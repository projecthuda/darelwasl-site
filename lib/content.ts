/**
 * The only door between pages and content. Today it reads local files;
 * to move to a CMS, reimplement these functions (they are already async).
 */
import { authorities, business, footerNav, mainNav, setupMenu } from "@/content/site";
import { activities } from "@/content/activities";
import { clientCount, clients } from "@/content/clients";
import { office, team } from "@/content/company";
import { chargedByOthers, included, plans } from "@/content/included";
import { routes, stations } from "@/content/routes";
import { IS_PREVIEW } from "./deploy";
import { servicePages } from "@/content/service-pages";
import { activation, howWeWork, intake } from "@/content/services";
import { faqs } from "@/content/faqs";
import { testimonials } from "@/content/testimonials";
import { guideGroups, guides } from "@/content/guides";
import type { Activity, HeaderMenu, SetupRoute, Station } from "@/content/types";

export const getBusiness = async () => business;

const activityLinks = (kind: Activity["kind"]) =>
  activities.filter((a) => a.kind === kind).map((a) => ({ href: `/saudi/licences/${a.slug}`, label: a.name }));

const serviceLinks = servicePages.map((s) => ({ href: `/saudi/${s.slug}`, label: s.name, detail: s.detail }));

export const getNav = async () => ({
  main: mainNav,
  menus: [
    { id: "setup", label: "Company setup", groups: [setupMenu] },
    {
      id: "licences",
      label: "Licences",
      groups: [
        { title: "By licence type", items: activityLinks("licence") },
        { title: "By industry", items: activityLinks("industry") },
      ],
      all: { href: "/saudi/licences", label: "All licences and industries" },
    },
    { id: "services", label: "Services", groups: [{ title: "Services", items: serviceLinks }] },
  ] as HeaderMenu[],
  footer: footerNav.map((g) =>
    g.title === "Services"
      ? { ...g, items: [...g.items, ...serviceLinks.map(({ href, label }) => ({ href, label }))] }
      : g,
  ),
});
export const getActivities = async () => activities;
export const getActivity = async (slug: string) => activities.find((a) => a.slug === slug);
export const getClients = async () => ({ count: clientCount, items: clients });
export const getOffice = async () => office;
export const getTeam = async () => team;
export const getIncluded = async () => ({ plans, groups: included, chargedByOthers });
export const getAuthorities = async () => authorities;
export const getRoutes = async () => routes;
export const getRoute = async (slug: string) => routes.find((r) => r.slug === slug);
export const getStations = async () => stations;
export const getActivation = async () => activation;
export const getServices = async () => servicePages;
export const getService = async (slug: string) => servicePages.find((s) => s.slug === slug);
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
export const CONTENT_UPDATED = "2026-12-24";
