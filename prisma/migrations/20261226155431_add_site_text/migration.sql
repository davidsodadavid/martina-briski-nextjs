-- CreateTable
CREATE TABLE "SiteText" (
    "key" TEXT NOT NULL,
    "hr" TEXT,
    "en" TEXT,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "SiteText_pkey" PRIMARY KEY ("key")
);
