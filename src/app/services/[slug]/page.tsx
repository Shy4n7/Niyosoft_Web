import Link from "next/link";
import { notFound } from "next/navigation";
import { ContactBand } from "@/components/ContactBand";
import { Icon } from "@/components/Icon";
import { PageHeader } from "@/components/PageHeader";
import { pageMetadata } from "@/lib/seo";
import { services } from "@/lib/services";
import { site } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

const findService = (slug: string) => services.find((service) => service.slug === slug);

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const service = findService((await params).slug);
  if (!service) return {};
  return pageMetadata(service.title, `${service.summary} By ${site.name}.`, `/services/${service.slug}/`);
}

const steps = [
  { title: "Understand the problem", text: "We start with how your business works today and what is slowing it down." },
  { title: "Plan and design", text: "We agree on what to build, how it should look and what it will cost before work starts." },
  { title: "Build and test", text: "We build in short rounds and show you progress, so there are no surprises at the end." },
  { title: "Launch and support", text: "We set it up, train your team and stay on hand once it is running." },
];

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const service = findService((await params).slug);
  if (!service) notFound();

  const url = `${site.url}/services/${service.slug}/`;
  const related = services.filter((other) => other.slug !== service.slug).slice(0, 3);
  const structuredData = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: service.title,
      description: service.summary,
      url,
      serviceType: service.title,
      provider: { "@id": `${site.url}/#organization` },
      areaServed: "IN",
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: service.title,
        itemListElement: service.points.map((point) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: point } })),
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${site.url}/` },
        { "@type": "ListItem", position: 2, name: "Services", item: `${site.url}/#services` },
        { "@type": "ListItem", position: 3, name: service.title, item: url },
      ],
    },
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      <PageHeader eyebrow="Services" title={service.title} intro={service.summary} />
      <article className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="grid gap-8 lg:grid-cols-[1fr_1fr]">
          <section className="rounded-3xl border border-navy/10 bg-white p-6 sm:p-10">
            <span className="bg-brand-gradient inline-flex h-12 w-12 items-center justify-center rounded-2xl text-white shadow-md shadow-brand/20">
              <Icon name={service.icon} className="h-6 w-6" />
            </span>
            <h2 className="mt-5 font-display text-2xl font-bold tracking-[-0.015em] text-navy">What&apos;s included</h2>
            <ul className="mt-5 grid gap-3">
              {service.points.map((point) => (
                <li key={point} className="flex items-start gap-2.5 font-medium text-navy">
                  <Icon name="check" className="mt-0.5 h-5 w-5 shrink-0 text-brand" /> {point}
                </li>
              ))}
            </ul>
          </section>
          <section className="rounded-3xl border border-navy/10 bg-white p-6 sm:p-10">
            <h2 className="font-display text-2xl font-bold tracking-[-0.015em] text-navy">How we work</h2>
            <ol className="mt-5 grid gap-5">
              {steps.map((step, index) => (
                <li key={step.title} className="flex gap-4">
                  <span className="font-display text-sm font-bold text-brand">Phase {index + 1}</span>
                  <span>
                    <span className="block font-display font-bold text-navy">{step.title}</span>
                    <span className="mt-1 block text-sm leading-relaxed text-slate">{step.text}</span>
                  </span>
                </li>
              ))}
            </ol>
          </section>
        </div>

        <section className="mt-12">
          <h2 className="font-display text-2xl font-bold tracking-[-0.015em] text-navy">Other services</h2>
          <ul className="mt-5 grid gap-4 sm:grid-cols-3">
            {related.map((other) => (
              <li key={other.slug}>
                <Link
                  href={`/services/${other.slug}/`}
                  className="flex h-full flex-col rounded-2xl border border-navy/10 bg-white p-5 transition hover:border-brand/40 hover:shadow-lg hover:shadow-navy/5"
                >
                  <span className="font-display font-bold text-navy">{other.title}</span>
                  <span className="mt-1.5 text-sm leading-relaxed text-slate">{other.summary}</span>
                </Link>
              </li>
            ))}
          </ul>
          <Link href="/#services" className="mt-6 inline-flex items-center gap-1.5 font-semibold text-brand">
            All services <Icon name="arrow" className="h-4 w-4" />
          </Link>
        </section>
      </article>
      <ContactBand />
    </>
  );
}
