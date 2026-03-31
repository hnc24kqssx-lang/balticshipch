import { absoluteUrl, getSiteUrl } from "@/lib/seo";
import { siteConfig } from "@/lib/site";

/**
 * Schema.org Organization + WebSite — dla rich results / crawlerów AI.
 */
export function OrganizationJsonLd() {
  const siteUrl = getSiteUrl();
  const orgId = `${siteUrl}#organization`;
  const webId = `${siteUrl}#website`;

  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": orgId,
        name: siteConfig.legalName,
        url: siteUrl,
        email: siteConfig.email,
        telephone: siteConfig.phone,
        logo: {
          "@type": "ImageObject",
          url: absoluteUrl("/company-photos/logo.png"),
        },
        address: {
          "@type": "PostalAddress",
          addressLocality: "Szczecin",
          addressCountry: "PL",
        },
        areaServed: {
          "@type": "Place",
          name: "Baltic Sea region",
        },
      },
      {
        "@type": "WebSite",
        "@id": webId,
        url: siteUrl,
        name: siteConfig.name,
        inLanguage: ["en", "pl"],
        publisher: { "@id": orgId },
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(graph) }}
    />
  );
}
