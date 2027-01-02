import { SubdomainModule } from "./types";
import MbaPage from "./mba/page";
import MbaThankYou from "./mba/thank-you";
import { metadata as mbaMetadata } from "./mba/metadata";
import McaPage from "./mca/page";
import McaThankYou from "./mca/thank-you";
import { metadata as mcaMetadata } from "./mca/metadata";

export const SUBDOMAIN_REGISTRY: Record<string, SubdomainModule> = {
  mba: {
    Component: MbaPage,
    ThankYouComponent: MbaThankYou,
    metadata: mbaMetadata,
  },
  mca: {
    Component: McaPage,
    ThankYouComponent: McaThankYou,
    metadata: mcaMetadata,
  },
};

export function getSubdomainModule(subdomain: string): SubdomainModule | null {
  const key = subdomain.toLowerCase().trim();
  return SUBDOMAIN_REGISTRY[key] || null;
}

export function getAllSubdomainSlugs(): string[] {
  return Object.keys(SUBDOMAIN_REGISTRY);
}
