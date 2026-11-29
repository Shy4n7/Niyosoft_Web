import { services } from "@/lib/services";
import { site } from "@/lib/site";
import { reels } from "@/lib/videos";

const orgId = `${site.url}/#organization`;

const organization = {
  "@type": "LocalBusiness",
  "@id": orgId,
  name: site.name,
  url: site.url,
  logo: `${site.url}/images/logo-mark.png`,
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
  knowsAbout: services.map((service) => service.title),
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: `${site.shortName} services`,
    itemListElement: services.map((service) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Service", name: service.title, description: service.summary, provider: { "@id": orgId } },
    })),
  },
};

const website = {
  "@type": "WebSite",
  "@id": `${site.url}/#website`,
  url: site.url,
  name: site.name,
  inLanguage: "en-IN",
  publisher: { "@id": orgId },
};

function Script({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", ...data }) }} />;
}

/** On every page: the business and the website. */
export function JsonLd() {
  return <Script data={{ "@graph": [organization, website] }} />;
}

/** Home page: one VideoObject per reel in the Videos section. */
export function VideoJsonLd() {
  const videos = reels.map((reel) => ({
    "@type": "VideoObject",
    name: reel.title,
    description: reel.text,
    thumbnailUrl: `${site.url}/videos/${reel.slug}.webp`,
    contentUrl: `${site.url}/videos/${reel.slug}.mp4`,
    uploadDate: reel.uploaded,
    duration: reel.duration,
    width: reel.width,
    height: reel.height,
    inLanguage: "en-IN",
    publisher: { "@id": orgId },
  }));
  return <Script data={{ "@graph": videos }} />;
}

/** Inner pages: Home > current page trail. */
export function BreadcrumbJsonLd({ name, path }: { name: string; path: string }) {
  return (
    <Script
      data={{
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${site.url}/` },
          { "@type": "ListItem", position: 2, name, item: `${site.url}${path}` },
        ],
      }}
    />
  );
}
