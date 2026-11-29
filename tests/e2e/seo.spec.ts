import { expect, test, type Page } from "@playwright/test";

const pages = [
  { path: "/", title: /^Niyosoft Technologies \| Software, Apps & IT Services$/ },
  { path: "/projects/", title: /^Projects \| Niyosoft Technologies$/ },
  { path: "/privacy/", title: /^Privacy Policy \| Niyosoft Technologies$/ },
  { path: "/terms/", title: /^Terms of Service \| Niyosoft Technologies$/ },
];

type JsonNode = { "@type": string; [key: string]: any }; // eslint-disable-line @typescript-eslint/no-explicit-any

test.describe("SEO", () => {
  for (const { path, title } of pages) {
    test(`${path} has title, canonical, description, OG image and one h1`, async ({ page }) => {
      await page.goto(path);

      await expect(page).toHaveTitle(title);
      await expect(page.locator("link[rel=canonical]")).toHaveAttribute("href", `https://niyosoft.in${path}`);
      await expect(page.locator("meta[name=description]")).toHaveAttribute("content", /.{50,}/);
      await expect(page.locator("meta[property='og:image']").first()).toHaveAttribute("content", /opengraph-image\.png/);
      await expect(page.locator("h1")).toHaveCount(1);
    });
  }

  async function structuredData(page: Page) {
    const scripts = await page.locator("script[type='application/ld+json']").allTextContents();
    return scripts.flatMap((raw) => {
      const data = JSON.parse(raw);
      return data["@graph"] ?? [data];
    }) as JsonNode[];
  }

  test("JSON-LD describes the local business, website and services", async ({ page }) => {
    await page.goto("/");
    const nodes = await structuredData(page);

    const business = nodes.find((node) => node["@type"] === "LocalBusiness");
    expect(business?.name).toBe("Niyosoft Technologies");
    expect(business?.address.addressLocality).toBe("Pollachi");
    expect(business?.hasOfferCatalog.itemListElement.length).toBeGreaterThanOrEqual(9);
    expect(nodes.some((node) => node["@type"] === "WebSite")).toBe(true);
  });

  test("home page lists every video as a VideoObject with real files", async ({ page, request }) => {
    await page.goto("/");
    const videos = (await structuredData(page)).filter((node) => node["@type"] === "VideoObject");

    expect(videos).toHaveLength(4);
    for (const video of videos) {
      expect(video.name).toBeTruthy();
      expect(video.uploadDate).toBeTruthy();
      for (const url of [video.contentUrl, video.thumbnailUrl] as string[]) {
        const response = await request.get(new URL(url).pathname);
        expect(response.ok(), url).toBe(true);
      }
    }
  });

  test("projects page has a breadcrumb trail", async ({ page }) => {
    await page.goto("/projects/");
    const crumbs = (await structuredData(page)).find((node) => node["@type"] === "BreadcrumbList");

    expect(crumbs?.itemListElement.map((item: { name: string }) => item.name)).toEqual(["Home", "Projects"]);
  });

  test("sitemap lists every page and robots points to it", async ({ request }) => {
    const sitemap = await (await request.get("/sitemap.xml")).text();
    for (const { path } of pages) {
      expect(sitemap).toContain(`<loc>https://niyosoft.in${path}</loc>`);
    }

    const robots = await (await request.get("/robots.txt")).text();
    expect(robots).toContain("Sitemap: https://niyosoft.in/sitemap.xml");
  });

  test("all images load", async ({ page }) => {
    await page.goto("/");
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    const images = page.locator("img");

    for (const image of await images.all()) {
      await image.scrollIntoViewIfNeeded();
      await expect.poll(() => image.evaluate((element: HTMLImageElement) => element.complete && element.naturalWidth > 0)).toBe(true);
    }
  });
});
