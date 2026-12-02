-- AlterTable
ALTER TABLE "Client" ALTER COLUMN "password" DROP NOT NULL,
ADD COLUMN "googleId" TEXT;

-- CreateIndex
CREATE UNIQUE INDEX "Client_googleId_key" ON "Client"("googleId");
