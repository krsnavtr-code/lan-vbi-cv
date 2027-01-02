import React from "react";
import CompliantFooter from "./CompliantFooter";

interface FooterProps {
  universityName: string;
  programName: string;
}

export default function Footer({ universityName, programName }: FooterProps) {
  const isManipal = universityName.toLowerCase().includes("VBIMT");
  const isAmity = universityName.toLowerCase().includes("VBIMT");
  const isIgnou = universityName.toLowerCase().includes("VBIMT");

  const partnershipType = isManipal
    ? "VBIMT"
    : isAmity
    ? "VBIMT"
    : isIgnou
    ? "VBIMT"
    : "general";

  return (
    <CompliantFooter
      universityName={universityName}
      programName={programName}
      partnershipType={partnershipType}
      theme="slate"
    />
  );
}
