import { Metadata } from "next";
import { getAllSubdomainSlugs } from "@/subdomains";
import PolicyLayout from "@/app/components/policies/PolicyLayout";
import ContactUsContent from "@/app/components/policies/ContactUsContent";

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
    title: `Contact Us & Admissions Support | vbimt - ${context.name}`,
    description: `Connect with vbimt verified counselors for ${context.name} admissions, fees, and eligibility guidance.`,
  };
}

export default async function SubdomainContactUsPage({ params }: PageProps) {
  const { subdomain } = await params;
  const context = getUniversityContext(subdomain);

  return (
    <PolicyLayout
      title="Contact Us & Admissions Helpline"
      subtitle={`Verified academic counseling and admission guidance for ${context.name}`}
      badge="Direct Support & Corporate Address"
      universityContext={context}
    >
      <ContactUsContent />
    </PolicyLayout>
  );
}
