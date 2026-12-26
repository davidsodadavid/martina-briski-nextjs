import { getDictionary, getLocale } from "@/lib/i18n";
import { localize } from "@/lib/localized";
import type { Metadata } from "next";
import { staticPageMetadata } from "@/lib/seo";
import Link from "next/link";
import Image from "next/image";
import { prisma } from "@/lib/prisma";
import { stripHtml, truncate } from "@/lib/text";
import { SHOP_SETTINGS_ID } from "@/lib/shopSettings";
import { getAltMap } from "@/lib/mediaAlt";

export function generateMetadata(): Promise<Metadata> {
  return staticPageMetadata("shop", "/shop");
}

export default async function ShopPage() {
  const locale = await getLocale();
  const t = (await getDictionary(locale)).pages.shop;
  const [rawProducts, rawSettings] = await Promise.all([
    prisma.product.findMany({
      where: { published: true },
      orderBy: { createdAt: "desc" },
    }),
    prisma.shopSettings.findUnique({ where: { id: SHOP_SETTINGS_ID } }),
  ]);
  const products = rawProducts.map((p) => localize(p, locale, ["name", "description"]));
  const settings = rawSettings && localize(rawSettings, locale, ["title", "description"]);
  const title = settings?.title || t.defaultTitle;
  const description = settings?.description;
  const altMap = await getAltMap(products.map((p) => p.thumbnail));

  return (
    <main className="w-full flex-1 bg-[var(--nav-overlay-text)] px-6 text-[var(--nav-dark-text)] md:px-10">
      <div className="mx-auto max-w-[1267px]">
        {/* Hero */}
        <section className="pt-14 md:pt-20">
          <div
            className="mb-6 text-xs tracking-[0.28em] text-[var(--nav-dark-text)] uppercase"
            style={{ fontFamily: "var(--font-jost), sans-serif" }}
          >
            {t.label}
          </div>
          <h1
            className="max-w-[20ch] text-[clamp(32px,4.6vw,60px)] leading-[1.1] font-normal"
            style={{ fontFamily: "var(--font-marcellus), serif" }}
          >
            {title}
          </h1>
          {description && (
            <p className="mt-[18px] max-w-[56ch] text-base leading-relaxed text-[var(--nav-dark-text)]/70">
              {description}
            </p>
          )}
        </section>

        {products.length === 0 ? (
          <div className="py-16 text-center text-[var(--nav-dark-text)]/70">
            {t.empty}
          </div>
        ) : (
          <section className="grid grid-cols-1 gap-[18px] py-16 sm:grid-cols-2 md:py-24 lg:grid-cols-4">
            {products.map((product) => (
              <div
                key={product.id}
                className="flex flex-col overflow-hidden border border-[var(--line)] bg-[var(--nav-overlay-text)]"
              >
                <Link
                  href={`/shop/${product.slug}`}
                  className="relative block aspect-4/5 w-full overflow-hidden bg-[var(--placeholder)]"
                >
                  {product.thumbnail && (
                    <Image
                      src={product.thumbnail}
                      alt={altMap[product.thumbnail] ?? product.name}
                      fill
                      sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                      className="object-cover"
                    />
                  )}
                </Link>
                <div className="flex flex-1 flex-col gap-2.5 p-[18px]">
                  <Link
                    href={`/shop/${product.slug}`}
                    className="text-[clamp(16px,1.6vw,18px)] leading-[1.25] hover:underline"
                    style={{ fontFamily: "var(--font-marcellus), serif" }}
                  >
                    {product.name}
                  </Link>
                  <div className="text-[13px] leading-[1.5] text-[var(--text-muted)]">
                    {truncate(stripHtml(product.description), 90)}
                  </div>
                  <div className="mt-auto flex items-center justify-between pt-2.5">
                    <span
                      className="text-lg text-[var(--nav-dark-text)]"
                      style={{ fontFamily: "var(--font-marcellus), serif" }}
                    >
                      {product.discountPrice != null ? (
                        <>
                          <span className="mr-2 text-sm text-[var(--text-body)]/50 line-through">
                            {product.price.toFixed(2)}
                          </span>
                          {product.discountPrice.toFixed(2)} €
                        </>
                      ) : (
                        `${product.price.toFixed(2)} €`
                      )}
                    </span>
                    <Link
                      href={`/shop/${product.slug}`}
                      className="inline-flex items-center rounded-lg bg-[var(--nav-highlight)] px-4 py-2.5 text-[11px] font-medium tracking-[0.14em] text-[var(--nav-dark-text)] uppercase hover:bg-[var(--nav-highlight-dark)]"
                    >
                      {t.view}
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </section>
        )}
      </div>
    </main>
  );
}
