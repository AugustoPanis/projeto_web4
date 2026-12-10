/*
  Warnings:

  - Added the required column `uid` to the `technician` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "technician" ADD COLUMN     "uid" INTEGER NOT NULL;
