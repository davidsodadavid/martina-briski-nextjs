-- CreateTable
CREATE TABLE "PageSeo" (
    "key" TEXT NOT NULL,
    "title" TEXT,
    "description" TEXT,
    "titleEn" TEXT,
    "descriptionEn" TEXT,
    "ogImage" TEXT,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "PageSeo_pkey" PRIMARY KEY ("key")
);
