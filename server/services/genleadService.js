const subdomainMap = require("../config/genleadSubdomains");

const GENLEAD_CAPTURE_URL =
  process.env.GENLEAD_CAPTURE_URL;
const GENLEAD_API_KEY =
  process.env.GENLEAD_API_KEY;

function resolveUniversity(subdomain, explicitUniversity) {
  if (explicitUniversity) return explicitUniversity;
  const clean = (subdomain || "").toLowerCase().trim();
  if (subdomainMap[clean]) return subdomainMap[clean];

  for (const [key, uni] of Object.entries(subdomainMap)) {
    if (clean.includes(key)) return uni;
  }
  return null;
}

async function sendLeadToGenLead(leadData) {
  try {
    const university = resolveUniversity(leadData.subdomain, leadData.university);

    const payload = {
      name: leadData.name,
      phone: leadData.phone,
      email: leadData.email || undefined,
      university: university || undefined,
      courses: leadData.course || leadData.courses || "General",
      page_url: leadData.landing_page || undefined,
      utm_source: leadData.utm_source || undefined,
      utm_medium: leadData.utm_medium || undefined,
      utm_campaign: leadData.utm_campaign || undefined,
      gclid: leadData.gclid || undefined,
      fbclid: leadData.fbclid || undefined,
    };

    const response = await fetch(GENLEAD_CAPTURE_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-API-KEY": GENLEAD_API_KEY,
      },
      body: JSON.stringify(payload),
    });

    const data = await response.json();
    if (!response.ok || !data.success) {
      console.warn(`[GENLEAD CAPTURE WARNING] HTTP ${response.status}:`, data);
    } else {
      console.log(
        `[GENLEAD CAPTURE SUCCESS] Lead ID: ${data.lead_id}, Team ID: ${data.team_id}, Source: ${data.lead_source}`
      );
    }
    return data;
  } catch (err) {
    console.error("[GENLEAD CAPTURE ERROR]:", err.message);
    return null;
  }
}

module.exports = { sendLeadToGenLead, resolveUniversity };
