-- AlterTable
ALTER TABLE "About" ADD COLUMN     "nameEn" TEXT;

-- AlterTable
ALTER TABLE "BlogSettings" ADD COLUMN     "descriptionEn" TEXT,
ADD COLUMN     "labelEn" TEXT,
ADD COLUMN     "photoCreditEn" TEXT;

-- AlterTable
ALTER TABLE "Category" ADD COLUMN     "labelEn" TEXT;

-- AlterTable
ALTER TABLE "ContactSettings" ADD COLUMN     "headingEn" TEXT,
ADD COLUMN     "labelEn" TEXT,
ADD COLUMN     "noteEn" TEXT,
ADD COLUMN     "textEn" TEXT;

-- AlterTable
ALTER TABLE "Cv" ADD COLUMN     "descriptionEn" TEXT,
ADD COLUMN     "subtitleEn" TEXT,
ADD COLUMN     "titleEn" TEXT;

-- AlterTable
ALTER TABLE "Ebook" ADD COLUMN     "descriptionEn" TEXT,
ADD COLUMN     "longDescriptionEn" TEXT,
ADD COLUMN     "metaDescriptionEn" TEXT,
ADD COLUMN     "titleEn" TEXT;

-- AlterTable
ALTER TABLE "Event" ADD COLUMN     "descriptionEn" TEXT,
ADD COLUMN     "locationEn" TEXT,
ADD COLUMN     "metaDescriptionEn" TEXT,
ADD COLUMN     "priceEn" TEXT,
ADD COLUMN     "titleEn" TEXT;

-- AlterTable
ALTER TABLE "FreeContentSettings" ADD COLUMN     "descriptionEn" TEXT,
ADD COLUMN     "labelEn" TEXT;

-- AlterTable
ALTER TABLE "Post" ADD COLUMN     "contentEn" TEXT,
ADD COLUMN     "metaDescriptionEn" TEXT,
ADD COLUMN     "titleEn" TEXT;

-- AlterTable
ALTER TABLE "Practice" ADD COLUMN     "nameEn" TEXT;

-- AlterTable
ALTER TABLE "Product" ADD COLUMN     "descriptionEn" TEXT,
ADD COLUMN     "metaDescriptionEn" TEXT,
ADD COLUMN     "nameEn" TEXT;

-- AlterTable
ALTER TABLE "ShopSettings" ADD COLUMN     "descriptionEn" TEXT,
ADD COLUMN     "titleEn" TEXT;

-- AlterTable
ALTER TABLE "Testimonial" ADD COLUMN     "descriptionEn" TEXT,
ADD COLUMN     "titleEn" TEXT;
