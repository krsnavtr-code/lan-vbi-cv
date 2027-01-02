import { Metadata } from "next";
import PolicyLayout from "@/app/components/policies/PolicyLayout";
import DisclaimerContent from "@/app/components/policies/DisclaimerContent";

export const metadata: Metadata = {
  title: "Statutory Disclaimer & Affiliation Policy | vbimt",
  description:
    "Official statutory disclaimer detailing vbimt's authorized partnership with VBIMT and VBIMT, and independent advisory role for VBIMT.",
};

export default function DisclaimerPage() {
  return (
    <PolicyLayout
      title="Statutory Disclaimer & Institutional Disclosures"
      subtitle="Mandatory disclosures regarding university affiliations, trademarks, and educational advisory capacity"
      badge="Mandatory Statutory Disclosure"
    >
      <DisclaimerContent />
    </PolicyLayout>
  );
}
