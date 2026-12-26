import { getDictionary, getLocale } from "@/lib/i18n";
import { localize } from "@/lib/localized";
import type { Metadata } from "next";
import { pageMetadata, toDescription } from "@/lib/seo";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import ProductGallery from "@/components/ProductGallery";
import BuyButton from "@/components/BuyButton";
import { getAltMap } from "@/lib/mediaAlt";
import { canonicalizeLinks } from "@/lib/links";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const raw = await prisma.product.findUnique({ where: { slug } });
  const product = raw && localize(raw, await getLocale(), ["name", "description", "metaDescription"]);
  if (!product || !product.published) return {};
  return pageMetadata({
    title: product.name,
    description: product.metaDescription || toDescription(product.description),
    path: `/shop/${slug}`,
    image: product.ogImage || product.thumbnail,
  });
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const locale = await getLocale();
  const [rawProduct, allProducts] = await Promise.all([
    prisma.product.findUnique({ where: { slug } }),
    prisma.product.findMany({
      where: { published: true },
      orderBy: { createdAt: "desc" },
    }),
  ]);

  if (!rawProduct || !rawProduct.published) {
    notFound();
  }
  const product = localize(rawProduct, locale, ["name", "description"]);

  const gallery = Array.isArray(product.gallery)
    ? (product.gallery.filter((g) => typeof g === "string") as string[])
    : [];
  const images = product.thumbnail
    ? [product.thumbnail, ...gallery.filter((g) => g !== product.thumbnail)]
    : gallery;

  const related = allProducts
    .filter((p) => p.id !== product.id)
    .slice(0, 3)
    .map((p) => localize(p, locale, ["name", "description"]));
  const t = (await getDictionary(locale)).pages.shop;
  const altMap = await getAltMap([
    ...images,
    ...related.map((p) => p.thumbnail),
  ]);

  return (
    <main className="w-full flex-1 bg-[var(--nav-overlay-text)] text-[var(--nav-dark-text)]">
      <div className="mx-auto max-w-[1267px] px-6 md:px-10">
        {/* Back link */}
        <section className="pt-8">
          <Link
            href="/shop"
            className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.14em] text-[var(--nav-bg)] uppercase hover:underline"
          >
            ← {t.back}
          </Link>
        </section>

        {/* Product detail */}
        <section className="grid grid-cols-1 items-start gap-8 pt-6 md:grid-cols-[1.1fr_1fr] md:gap-14 md:pt-7">
          <ProductGallery images={images} altMap={altMap} fallbackAlt={product.name} />

          <div className="flex flex-col gap-5">
            <div>
              <div
                className="mb-3 text-xs tracking-[0.24em] text-[var(--nav-dark-text)] uppercase"
                style={{ fontFamily: "var(--font-jost), sans-serif" }}
              >
                {t.fromShop}
              </div>
              <h1
                className="text-[clamp(28px,4vw,46px)] leading-[1.15] font-normal"
                style={{ fontFamily: "var(--font-marcellus), serif" }}
              >
                {product.name}
              </h1>
            </div>

            <div
              className="text-[26px] text-[var(--nav-dark-text)]"
              style={{ fontFamily: "var(--font-marcellus), serif" }}
            >
              {product.discountPrice != null ? (
                <>
                  <span className="mr-3 text-lg text-[var(--text-meta)] line-through">
                    {product.price.toFixed(2)} €
                  </span>
                  {product.discountPrice.toFixed(2)} €
                </>
              ) : (
                `${product.price.toFixed(2)} €`
              )}
            </div>

            <div
              className="blog-article prose prose-neutral max-w-[46ch]"
              dangerouslySetInnerHTML={{ __html: canonicalizeLinks(product.description) }}
            />

            <BuyButton productId={product.id} productName={product.name} />
          </div>
        </section>

        {/* You might also like */}
        {related.length > 0 && (
          <section className="pt-16 pb-16 md:pt-24 md:pb-24">
            <h2
              className="mb-6 text-[clamp(24px,3vw,34px)] font-normal"
              style={{ fontFamily: "var(--font-marcellus), serif" }}
            >
              {t.related}
            </h2>
            <div className="grid grid-cols-1 gap-[18px] sm:grid-cols-2 lg:grid-cols-3">
              {related.map((prod) => (
                <Link
                  key={prod.id}
                  href={`/shop/${prod.slug}`}
                  className="flex flex-col overflow-hidden border border-[var(--line)] bg-[var(--nav-overlay-text)]"
                >
                  <div className="relative aspect-4/5 w-full overflow-hidden bg-[var(--placeholder)]">
                    {prod.thumbnail && (
                      <Image
                        src={prod.thumbnail}
                        alt={altMap[prod.thumbnail] ?? prod.name}
                        fill
                        sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                        className="object-cover"
                      />
                    )}
                  </div>
                  <div className="flex flex-col gap-1.5 p-4">
                    <div
                      className="text-base"
                      style={{ fontFamily: "var(--font-marcellus), serif" }}
                    >
                      {prod.name}
                    </div>
                    <div
                      className="text-[15px] text-[var(--nav-dark-text)]"
                      style={{ fontFamily: "var(--font-marcellus), serif" }}
                    >
                      {prod.discountPrice != null
                        ? `${prod.discountPrice.toFixed(2)} €`
                        : `${prod.price.toFixed(2)} €`}
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </main>
  );
}
