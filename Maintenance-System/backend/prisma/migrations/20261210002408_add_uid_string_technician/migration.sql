/*
  Warnings:

  - A unique constraint covering the columns `[uid]` on the table `technician` will be added. If there are existing duplicate values, this will fail.

*/
-- AlterTable
ALTER TABLE "technician" ALTER COLUMN "uid" SET DATA TYPE TEXT;

-- CreateIndex
CREATE UNIQUE INDEX "technician_uid_key" ON "technician"("uid");
