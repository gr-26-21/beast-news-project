-- Final Article model (#16). Keeps existing rows: title becomes headline,
-- and published = true becomes a publishedAt date.

-- Rename title to headline
ALTER TABLE "Article" RENAME COLUMN "title" TO "headline";

-- New columns
ALTER TABLE "Article" ADD COLUMN "summary" TEXT NOT NULL DEFAULT '';
ALTER TABLE "Article" ALTER COLUMN "summary" DROP DEFAULT;
ALTER TABLE "Article" ADD COLUMN "imageUrl" TEXT;
ALTER TABLE "Article" ADD COLUMN "imageAlt" TEXT;
ALTER TABLE "Article" ADD COLUMN "subscribersOnly" BOOLEAN NOT NULL DEFAULT false;
ALTER TABLE "Article" ADD COLUMN "editorsChoice" BOOLEAN NOT NULL DEFAULT false;
ALTER TABLE "Article" ADD COLUMN "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP;
ALTER TABLE "Article" ADD COLUMN "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP;
ALTER TABLE "Article" ALTER COLUMN "updatedAt" DROP DEFAULT;
ALTER TABLE "Article" ADD COLUMN "publishedAt" TIMESTAMP(3);

-- published = true -> publishedAt, then drop the old flag
UPDATE "Article" SET "publishedAt" = CURRENT_TIMESTAMP WHERE "published" = true;
ALTER TABLE "Article" DROP COLUMN "published";

-- CreateIndex
CREATE INDEX "Article_publishedAt_idx" ON "Article"("publishedAt");
