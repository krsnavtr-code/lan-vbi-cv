import { SubdomainModule } from "./types";
import MbaPage from "./mba/page";
import MbaThankYou from "./mba/thank-you";
import { metadata as mbaMetadata } from "./mba/metadata";

export const SUBDOMAIN_REGISTRY: Record<string, SubdomainModule> = {
  mba: {
    Component: MbaPage,
    ThankYouComponent: MbaThankYou,
    metadata: mbaMetadata,
  },
};

export function getSubdomainModule(subdomain: string): SubdomainModule | null {
  const key = subdomain.toLowerCase().trim();
  return SUBDOMAIN_REGISTRY[key] || null;
}

export function getAllSubdomainSlugs(): string[] {
  return Object.keys(SUBDOMAIN_REGISTRY);
}
