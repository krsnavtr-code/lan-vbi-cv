import { Metadata } from "next";
import { getAllSubdomainSlugs } from "@/subdomains";
import PolicyLayout from "@/app/components/policies/PolicyLayout";
import AboutUsContent from "@/app/components/policies/AboutUsContent";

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
      relationship: "VBIMT" as const,
    };
  }
  if (norm.includes("VBIMT")) {
    return {
      name: "VBIMT",
      relationship: "VBIMT" as const,
    };
  }
  if (norm.includes("VBIMT")) {
    return {
      name: "VBIMT (Indira Gandhi National Open University)",
      relationship: "VBIMT" as const,
    };
  }
  return {
    name: "Partner Universities",
    relationship: "general" as const,
  };
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { subdomain } = await params;
  const context = getUniversityContext(subdomain);
  return {
    title: `About Us | vbimt - Authorized Partner for ${context.name}`,
    description: `Learn about vbimt's business identity, contact details, and partnership status for ${context.name}.`,
  };
}

export default async function SubdomainAboutUsPage({ params }: PageProps) {
  const { subdomain } = await params;
  const context = getUniversityContext(subdomain);

  return (
    <PolicyLayout
      title="About vbimt"
      subtitle={`Authorized Admission & Marketing Partner for ${context.name}`}
      badge="Corporate Identity & Verified Partnerships"
      universityContext={context}
    >
      <AboutUsContent />
    </PolicyLayout>
  );
}
