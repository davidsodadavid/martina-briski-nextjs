import { JsonLd, blogPostSchema } from "@/lib/structuredData";
import { pageMetadata, toDescription } from "@/lib/seo";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { localize } from "@/lib/localized";
import { ABOUT_ID } from "@/lib/about";
import { estimateReadTime } from "@/lib/text";
import { BLOG_SETTINGS_ID } from "@/lib/blogSettings";
import { getLocale, getDictionary } from "@/lib/i18n";
import { getAltMap } from "@/lib/mediaAlt";
import { canonicalizeLinks } from "@/lib/links";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const raw = await prisma.post.findUnique({ where: { slug } });

  if (!raw || !raw.published) {
    return {};
  }
  const post = localize(raw, await getLocale(), ["title", "content", "metaDescription"]);

  return pageMetadata({
    title: post.title,
    description: post.metaDescription || toDescription(post.content),
    path: `/blog/${slug}`,
    image: post.thumbnail,
    type: "article",
  });
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const rawPost = await prisma.post.findUnique({
    where: { slug },
    include: { category: true },
  });

  if (!rawPost || !rawPost.published) {
    notFound();
  }

  const [about, sameType, others, rawBlogSettings, locale] = await Promise.all([
    prisma.about.findUnique({ where: { id: ABOUT_ID } }),
    prisma.post.findMany({
      where: {
        published: true,
        categoryId: rawPost.categoryId,
        id: { not: rawPost.id },
      },
      orderBy: { createdAt: "desc" },
      take: 3,
    }),
    prisma.post.findMany({
      where: { published: true, id: { not: rawPost.id } },
      orderBy: { createdAt: "desc" },
      take: 3,
    }),
    prisma.blogSettings.findUnique({ where: { id: BLOG_SETTINGS_ID } }),
    getLocale(),
  ]);

  const post = {
    ...localize(rawPost, locale, ["title", "content"]),
    category: rawPost.category && localize(rawPost.category, locale, ["label"]),
  };
  const blogSettings =
    rawBlogSettings && localize(rawBlogSettings, locale, ["photoCredit"]);
  const related = [...sameType, ...others]
    .filter((p, i, arr) => arr.findIndex((x) => x.id === p.id) === i)
    .slice(0, 3)
    .map((p) => localize(p, locale, ["title", "content"]));

  const dict = await getDictionary(locale);
  const t = dict.pages.blogPost;
  const photoCredit = blogSettings?.photoCredit || dict.home.photoCredit;
  const altMap = await getAltMap([
    about?.thumbnail,
    post.thumbnail,
    ...related.map((r) => r.thumbnail),
  ]);

  return (
    <main className="w-full flex-1 bg-[var(--nav-overlay-text)] text-[var(--nav-dark-text)]">
      <JsonLd data={blogPostSchema(post)} />
      <div className="mx-auto max-w-[1267px] px-6 md:px-10">
        {/* Back link */}
        <section className="pt-8">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.14em] text-[var(--nav-bg)] uppercase hover:underline"
          >
            ← {t.back}
          </Link>
        </section>

        {/* Title */}
        <section className="max-w-[800px] pt-7">
          <div className="mb-[18px] flex flex-wrap items-center gap-3">
            <span
              className="bg-[var(--chip)] px-3 py-1.5 text-[11px] font-medium tracking-[0.16em] text-[var(--nav-dark-text)] uppercase"
              style={{ fontFamily: "var(--font-jost), sans-serif" }}
            >
              {post.category?.label ?? "Ostalo"}
            </span>
            <span className="text-[13px] text-[var(--text-meta)]">
              {post.createdAt.toLocaleDateString("hr-HR")}
            </span>
            <span className="h-[3px] w-[3px] rounded-full bg-[var(--dot)]" />
            <span className="text-[13px] text-[var(--text-meta)]">
              {estimateReadTime(post.content)}
            </span>
          </div>
          <h1
            className="mb-5 text-[clamp(28px,4vw,46px)] leading-[1.2] font-normal"
            style={{ fontFamily: "var(--font-marcellus), serif" }}
          >
            {post.title}
          </h1>
          <div className="flex items-center gap-3">
            <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full bg-[var(--placeholder)]">
              {about?.thumbnail && (
                <Image
                  src={about.thumbnail}
                  alt={altMap[about.thumbnail] ?? "Martina Briški"}
                  fill
                  sizes="40px"
                  className="object-cover"
                />
              )}
            </div>
            <div>
              <div
                className="text-[15px]"
                style={{ fontFamily: "var(--font-marcellus), serif" }}
              >
                Martina Briški
              </div>
              <div className="text-[12.5px] text-[var(--text-meta)]">
                {t.authorRole}
              </div>
            </div>
          </div>
          {post.thumbnail && (
            <p
              className="mt-5 text-[13px] italic text-[var(--text-meta)]"
              style={{ fontFamily: "var(--font-jost), sans-serif" }}
            >
              {photoCredit}
            </p>
          )}
        </section>
      </div>

      {/* Featured image — full-bleed, edge to edge of the viewport */}
      {post.thumbnail && (
        <section className="pt-8 md:pt-11">
          <div className="relative aspect-4/5 w-full overflow-hidden sm:aspect-21/9">
            <Image
              src={post.thumbnail}
              alt={altMap[post.thumbnail] ?? post.title}
              fill
              sizes="(min-width: 1347px) 1267px, 100vw"
              className="object-cover grayscale"
            />
          </div>
        </section>
      )}

      <div className="mx-auto max-w-[1267px] px-6 md:px-10">
        {/* Article body */}
        <section className="grid grid-cols-1 gap-8 pt-10 pb-16 md:grid-cols-[1.7fr_1fr] md:gap-14 md:pt-14 md:pb-20">
          <article className="max-w-[720px]">
            <div
              className="blog-article prose prose-neutral max-w-none"
              dangerouslySetInnerHTML={{ __html: canonicalizeLinks(post.content) }}
            />
          </article>

          {/* Related posts sidebar */}
          {related.length > 0 && (
            <aside className="flex flex-col gap-5">
              <div
                className="text-[11px] font-medium tracking-[0.18em] text-[var(--text-meta-dark)] uppercase"
                style={{ fontFamily: "var(--font-jost), sans-serif" }}
              >
                {t.related}
              </div>
              {related.map((rel) => (
                <Link
                  key={rel.id}
                  href={`/blog/${rel.slug}`}
                  className="grid grid-cols-[76px_1fr] items-center gap-3.5"
                >
                  <div className="relative h-[76px] w-[76px] overflow-hidden bg-[var(--placeholder)]">
                    {rel.thumbnail && (
                      <Image
                        src={rel.thumbnail}
                        alt={altMap[rel.thumbnail] ?? rel.title}
                        fill
                        sizes="76px"
                        className="object-cover grayscale"
                      />
                    )}
                  </div>
                  <div>
                    <div
                      className="text-[15px] leading-[1.3]"
                      style={{ fontFamily: "var(--font-marcellus), serif" }}
                    >
                      {rel.title}
                    </div>
                    <div className="mt-1 text-[11.5px] text-[var(--text-meta)]">
                      {rel.createdAt.toLocaleDateString("hr-HR")}
                    </div>
                  </div>
                </Link>
              ))}
            </aside>
          )}
        </section>
      </div>
    </main>
  );
}
