import { SITE_NAME, SITE_URL, DEFAULT_OG_IMAGE, toDescription } from "@/lib/seo";

/** schema.org structured data (JSON-LD) — tells Google what a page is about
 * (the studio, Martina, an event, a blog post). Invisible to visitors.
 * Validate with https://search.google.com/test/rich-results */

const INSTAGRAM_URL = "https://www.instagram.com/martinabriski/";

export const PERSON_ID = `${SITE_URL}/#person`;
export const STUDIO_ID = `${SITE_URL}/#studio`;
const WEBSITE_ID = `${SITE_URL}/#website`;

type JsonLdObject = Record<string, unknown>;

/** Renders a JSON-LD <script>. `<` is escaped so text from the CMS can't
 * break out of the script tag (per the Next.js JSON-LD guide). */
export function JsonLd({ data }: { data: JsonLdObject }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}

function encodeImage(url: string | null | undefined) {
  if (!url) return DEFAULT_OG_IMAGE;
  return /%[0-9A-Fa-f]{2}/.test(url) ? url : encodeURI(url);
}

/** Free-text location ("Ilica 120, Zagreb", "Studio Zagreb, Ilica 42",
 * "Plitvička jezera") → PostalAddress. Admins write locations freely, so the
 * whole text is kept as the street address rather than guessing at commas. */
function postalAddress(address: string) {
  return {
    "@type": "PostalAddress",
    streetAddress: address,
    ...(/zagreb/i.test(address) ? { addressLocality: "Zagreb" } : {}),
    addressCountry: "HR",
  };
}

/** Site-wide graph: the website, Martina (Person) and the studio
 * (LocalBusiness). Rendered once in the public layout. */
export function siteGraph({
  email,
  studioAddress,
}: {
  email?: string | null;
  studioAddress?: string | null;
}): JsonLdObject {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": WEBSITE_ID,
        url: SITE_URL,
        name: SITE_NAME,
        inLanguage: "hr",
        publisher: { "@id": PERSON_ID },
      },
      {
        "@type": "Person",
        "@id": PERSON_ID,
        name: SITE_NAME,
        url: `${SITE_URL}/about`,
        image: DEFAULT_OG_IMAGE,
        jobTitle: "Učiteljica Ashtanga joge i rada s dahom",
        knowsAbout: ["Ashtanga joga", "Rad s dahom", "Pranayama", "Mentorstvo"],
        sameAs: [INSTAGRAM_URL],
        worksFor: { "@id": STUDIO_ID },
      },
      {
        "@type": "LocalBusiness",
        "@id": STUDIO_ID,
        name: SITE_NAME,
        description:
          "Ashtanga joga, rad s dahom i mentorski programi — u studiju u Zagrebu i online.",
        url: SITE_URL,
        image: DEFAULT_OG_IMAGE,
        ...(email ? { email } : {}),
        ...(studioAddress ? { address: postalAddress(studioAddress) } : {}),
        founder: { "@id": PERSON_ID },
        sameAs: [INSTAGRAM_URL],
      },
    ],
  };
}

/** First number in a free-text price, understanding European formats:
 * "74 €" → 74, "1.500,00 €" → 1500, "19,90 EUR" → 19.9, "1,500 €" → 1500. */
export function parsePrice(text: string): number | undefined {
  const token = text.replace(/\s/g, "").match(/\d[\d.,]*/)?.[0].replace(/[.,]$/, "");
  if (!token) return undefined;
  let normalized: string;
  if (token.includes(".") && token.includes(",")) {
    // Whichever separator comes last is the decimal one.
    normalized =
      token.lastIndexOf(",") > token.lastIndexOf(".")
        ? token.replace(/\./g, "").replace(",", ".")
        : token.replace(/,/g, "");
  } else {
    const sep = token.includes(",") ? "," : token.includes(".") ? "." : "";
    const isThousands = sep && new RegExp(`^\\d{1,3}(\\${sep}\\d{3})+$`).test(token);
    normalized = isThousands ? token.split(sep).join("") : token.replace(",", ".");
  }
  const value = Number(normalized);
  return Number.isFinite(value) ? value : undefined;
}

/** "74 €", "60 EUR", "Besplatno" → an Offer Google understands, or nothing
 * when the price text isn't a number (e.g. "lista interesa"). */
function eventOffer(price: string | null | undefined, url: string) {
  if (!price) return undefined;
  if (/besplatn|free/i.test(price)) {
    return { "@type": "Offer", price: 0, priceCurrency: "EUR", url };
  }
  const amount = parsePrice(price);
  if (amount === undefined) return undefined;
  return {
    "@type": "Offer",
    price: amount,
    priceCurrency: "EUR",
    availability: "https://schema.org/InStock",
    url,
  };
}

export function eventSchema(event: {
  slug: string;
  title: string;
  description: string;
  date: Date;
  endTime: Date | null;
  location: string | null;
  price: string | null;
  thumbnail: string | null;
  metaDescription?: string | null;
  ogImage?: string | null;
}): JsonLdObject {
  const url = `${SITE_URL}/events/${event.slug}`;
  const isOnline = /online|zoom|virtual|webinar/i.test(event.location ?? "");
  const offer = eventOffer(event.price, url);

  return {
    "@context": "https://schema.org",
    "@type": "Event",
    name: event.title,
    description: event.metaDescription || toDescription(event.description),
    url,
    image: [encodeImage(event.ogImage || event.thumbnail)],
    startDate: event.date.toISOString(),
    ...(event.endTime ? { endDate: event.endTime.toISOString() } : {}),
    eventStatus: "https://schema.org/EventScheduled",
    eventAttendanceMode: isOnline
      ? "https://schema.org/OnlineEventAttendanceMode"
      : "https://schema.org/OfflineEventAttendanceMode",
    location: isOnline
      ? { "@type": "VirtualLocation", url }
      : {
          "@type": "Place",
          name: event.location || SITE_NAME,
          address: postalAddress(event.location || "Zagreb"),
        },
    organizer: { "@type": "Person", name: SITE_NAME, url: SITE_URL },
    performer: { "@type": "Person", name: SITE_NAME },
    ...(offer ? { offers: offer } : {}),
  };
}

export function blogPostSchema(post: {
  slug: string;
  title: string;
  content: string;
  metaDescription: string | null;
  thumbnail: string | null;
  createdAt: Date;
  updatedAt: Date;
}): JsonLdObject {
  const url = `${SITE_URL}/blog/${post.slug}`;
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.metaDescription || toDescription(post.content),
    url,
    mainEntityOfPage: url,
    image: [encodeImage(post.thumbnail)],
    datePublished: post.createdAt.toISOString(),
    dateModified: post.updatedAt.toISOString(),
    inLanguage: "hr",
    author: { "@type": "Person", "@id": PERSON_ID, name: SITE_NAME, url: `${SITE_URL}/about` },
    publisher: { "@id": PERSON_ID },
  };
}
