export const site = {
  name: "Aequo",
  nameZh: "一合",
  legalName: "Aequo",
  shortName: "Aequo",
  tagline: "Equip Your Agents. Expand Your Expertise.",
  description:
    "Aequo helps people and organisations equip their own AI agents with scientific knowledge, professional methods, computational tools, workflows, and validation.",
  url: import.meta.env.SITE ?? "",
  locale: "en",
  defaultOgImage: "/images/hero-network.svg",
  contact: {
    email: "info@aequoai.com",
    formUrl: "",
  },
  social: {
    github: "https://github.com/Tuzhidingdong",
  },
  navigation: [
    { label: "Expertise", href: "/technology/" },
    { label: "Agent Enablement", href: "/enablement/" },
    { label: "Products", href: "/products/" },
    { label: "Guides", href: "/guides/" },
    { label: "Applications", href: "/applications/" },
    { label: "Collaboration", href: "/services/" },
  ],
} as const;
