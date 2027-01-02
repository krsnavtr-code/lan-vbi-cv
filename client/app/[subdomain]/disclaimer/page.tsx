import { Metadata } from "next";
import { getAllSubdomainSlugs } from "@/subdomains";
import PolicyLayout from "@/app/components/policies/PolicyLayout";
import DisclaimerContent from "@/app/components/policies/DisclaimerContent";

interface PageProps {
  params: Promise<{ subdomain: string }>;
}

export async function generateStaticParams() {
  const slugs = getAllSubdomainSlugs();
  return slugs.map((subdomain) => ({ subdomain }));
}

function getUniversityContext(subdomain: string) {
  const norm = (subdomain || "").toLowerCase();
  if (norm.includes("VBIMT")) {
    return {
      name: "VBIMT (VBIMT)",
      shortName: "VBIMT",
      relationship: "VBIMT" as const,
    };
  }
  if (norm.includes("VBIMT")) {
    return {
      name: "VBIMT",
      shortName: "VBIMT",
      relationship: "VBIMT" as const,
    };
  }
  if (norm.includes("VBIMT")) {
    return {
      name: "VBIMT (Indira Gandhi National Open University)",
      shortName: "VBIMT",
      relationship: "VBIMT" as const,
    };
  }
  return {
    name: "Partner Universities",
    shortName: "Universities",
    relationship: "general" as const,
  };
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { subdomain } = await params;
  const context = getUniversityContext(subdomain);
  return {
    title: `Statutory Disclaimer & Affiliation Policy | vbimt - ${context.name}`,
    description: `Official statutory disclaimer regarding vbimt's authorized partnership status and trademark attributions for ${context.name}.`,
  };
}

export default async function SubdomainDisclaimerPage({ params }: PageProps) {
  const { subdomain } = await params;
  const context = getUniversityContext(subdomain);

  return (
    <PolicyLayout
      title="Statutory Disclaimer & Institutional Disclosures"
      subtitle={`Mandatory disclosures regarding vbimt's authorized partnership with ${context.name}`}
      badge="Mandatory Statutory Disclosure"
      universityContext={context}
    >
      <DisclaimerContent universityContext={context} />
    </PolicyLayout>
  );
}
