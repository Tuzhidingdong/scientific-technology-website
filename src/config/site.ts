export const site = {
  name: "Aequo",
  nameZh: "一合",
  legalName: "Aequo",
  shortName: "Aequo",
  tagline: "Tools for research. Computation for discovery.",
  description:
    "Scientific AI products and computational research services for chemistry, materials science, and environmental research.",
  // Provided by Astro's SITE setting when SITE_URL is configured in the build environment.
  url: import.meta.env.SITE ?? "",
  locale: "en",
  defaultOgImage: "/images/hero-network.svg",
  contact: {
    // Public business address. Cloudflare Email Routing forwards inbound mail to the configured mailbox.
    // Outbound send-as for this address is a separate email-provider configuration.
    email: "info@aequoai.com",
    // Optional hosted enquiry form; intentionally blank until one is published.
    formUrl: "",
  },
  social: {
    github: "https://github.com/Tuzhidingdong",
  },
  navigation: [
    { label: "Products", href: "/products/" },
    { label: "Research Services", href: "/services/" },
    { label: "Technology", href: "/technology/" },
    { label: "About", href: "/about/" },
  ],
} as const;
