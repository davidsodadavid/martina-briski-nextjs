-- AlterTable
ALTER TABLE "Program" ADD COLUMN     "descriptionEn" TEXT,
ADD COLUMN     "metaDescriptionEn" TEXT,
ADD COLUMN     "nameEn" TEXT,
ADD COLUMN     "tagsEn" TEXT[] DEFAULT ARRAY[]::TEXT[];
