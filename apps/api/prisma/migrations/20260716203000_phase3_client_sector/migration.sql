-- AlterTable
ALTER TABLE "Client" ADD COLUMN "sector" TEXT;

-- AlterTable
ALTER TABLE "SiteSettings" ADD COLUMN "sectorsServed" JSONB;
