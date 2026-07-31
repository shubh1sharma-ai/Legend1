-- Client logos are optional: the public logo wall sets the client's name as a
-- wordmark when there is none, and the admin panel can now clear an uploaded one.

-- AlterTable
ALTER TABLE "Client" ALTER COLUMN "logoUrl" DROP NOT NULL;
