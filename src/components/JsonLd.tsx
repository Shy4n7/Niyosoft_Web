import { services } from "@/lib/services";
import { fullAddress, site } from "@/lib/site";

const organization = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": `${site.url}/#organization`,
  name: site.name,
  alternateName: ["Niyosoft", "NIYOSOFT TECHNOLOGIES"],
  url: site.url,
  logo: `${site.url}/images/logo-full.png`,
  image: `${site.url}/opengraph-image.png`,
  description: site.description,
  telephone: [site.phone, site.phone2],
  email: site.email,
  foundingDate: site.foundedDate,
  founder: { "@type": "Person", name: site.founder },
  address: {
    "@type": "PostalAddress",
    streetAddress: site.address.street,
    addressLocality: site.address.locality,
    addressRegion: site.address.region,
    postalCode: site.address.postalCode,
    addressCountry: site.address.country,
  },
  areaServed: "IN",
  hasMap: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(fullAddress)}`,
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Services",
    itemListElement: services.map((service) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Service", name: service.title, url: `${site.url}/services/${service.slug}/` },
    })),
  },
};

/** Tells Google the site's own name, so results show "Niyosoft Technologies". */
const website = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${site.url}/#website`,
  name: site.name,
  alternateName: ["Niyosoft", "NIYOSOFT TECHNOLOGIES"],
  url: `${site.url}/`,
  publisher: { "@id": `${site.url}/#organization` },
};

export function JsonLd() {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify([organization, website]) }} />;
}
