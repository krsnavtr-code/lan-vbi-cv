import { Metadata } from "next";
import { getAllSubdomainSlugs } from "@/subdomains";
import PolicyLayout from "@/app/components/policies/PolicyLayout";
import PrivacyPolicyContent from "@/app/components/policies/PrivacyPolicyContent";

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
    title: `Privacy Policy | vbimt - ${context.name}`,
    description: `vbimt Privacy Policy detailing data handling and consumer privacy for ${context.name} admissions inquiries.`,
  };
}

export default async function SubdomainPrivacyPolicyPage({ params }: PageProps) {
  const { subdomain } = await params;
  const context = getUniversityContext(subdomain);

  return (
    <PolicyLayout
      title="Privacy Policy"
      subtitle={`Information collection & data protection policy for prospective ${context.name} applicants`}
      badge="Data Protection & Consumer Privacy"
      universityContext={context}
    >
      <PrivacyPolicyContent />
    </PolicyLayout>
  );
}
