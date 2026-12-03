export const companies = {
  Checklick: { logo: "/media/checklick-logo.png", slugs: ["storefront-redesign"] },
  Personal: { logo: null, slugs: ["the-space-between", "pitchington", "outlaw-outdraw", "steel-ball-brawl", "dissonance", "tooth-and-nail", "uav-pro"] },
  "Viggle AI": { logo: "/media/viggle-logo.png", slugs: ["agentic-pipeline", "viggle", "agentic-game-prototyping"] },
  CIMS: { logo: "/media/cims-logo.png", slugs: ["cims", "ivlc"] },
  AkulDev: { logo: "/media/akuldev-logo.png", slugs: ["feed-him", "akuldev"] },
};
export type Company = keyof typeof companies;
export function projectCompany(slug: string): Company {
  return (Object.keys(companies) as Company[]).find(company => companies[company].slugs.includes(slug)) ?? "Personal";
}
