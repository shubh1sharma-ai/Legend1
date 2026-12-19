-- Optional per-lawyer contact (falls back to firm SiteSettings on the public site).
ALTER TABLE "Person" ADD COLUMN IF NOT EXISTS "email" TEXT;
ALTER TABLE "Person" ADD COLUMN IF NOT EXISTS "phone" TEXT;
ALTER TABLE "Person" ADD COLUMN IF NOT EXISTS "phoneHref" TEXT;