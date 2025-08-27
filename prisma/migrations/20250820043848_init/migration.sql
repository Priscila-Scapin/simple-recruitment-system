/*
  Warnings:

  - You are about to drop the column `email` on the `Recruiter` table. All the data in the column will be lost.
  - You are about to drop the column `name` on the `Recruiter` table. All the data in the column will be lost.
  - You are about to drop the column `password` on the `Recruiter` table. All the data in the column will be lost.
  - You are about to drop the `Applicant` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `Company` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `Position` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `Process` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `ProcessStep` table. If the table is not empty, all the data it contains will be lost.
  - A unique constraint covering the columns `[userId]` on the table `Recruiter` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `phone` to the `Recruiter` table without a default value. This is not possible if the table is not empty.
  - Added the required column `userId` to the `Recruiter` table without a default value. This is not possible if the table is not empty.

*/
-- CreateEnum
DO $$
BEGIN
    IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'Role') THEN
        CREATE TYPE "public"."Role" AS ENUM ('MANAGER', 'RECRUITER');
    END IF;
END$$;

-- DropForeignKey
ALTER TABLE "public"."Position" DROP CONSTRAINT "Position_companyId_fkey";

-- DropForeignKey
ALTER TABLE "public"."Process" DROP CONSTRAINT "Process_applicantId_fkey";

-- DropForeignKey
ALTER TABLE "public"."Process" DROP CONSTRAINT "Process_companyId_fkey";

-- DropForeignKey
ALTER TABLE "public"."Process" DROP CONSTRAINT "Process_positionId_fkey";

-- DropForeignKey
ALTER TABLE "public"."Process" DROP CONSTRAINT "Process_recruiterId_fkey";

-- DropForeignKey
ALTER TABLE "public"."ProcessStep" DROP CONSTRAINT "ProcessStep_processId_fkey";

-- DropIndex
DROP INDEX "public"."Recruiter_email_key";

-- AlterTable
ALTER TABLE "public"."Recruiter" DROP COLUMN "email",
DROP COLUMN "name",
DROP COLUMN "password",
ADD COLUMN     "phone" TEXT NOT NULL,
ADD COLUMN     "userId" INTEGER NOT NULL,
ALTER COLUMN "bio" DROP NOT NULL,
ALTER COLUMN "avatar" DROP NOT NULL,
ALTER COLUMN "company" DROP NOT NULL;

-- DropTable
DROP TABLE "public"."Applicant";

-- DropTable
DROP TABLE "public"."Company";

-- DropTable
DROP TABLE "public"."Position";

-- DropTable
DROP TABLE "public"."Process";

-- DropTable
DROP TABLE "public"."ProcessStep";

-- CreateTable
CREATE TABLE "public"."User" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "password" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "birthDate" TIMESTAMP(3) NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "role" "public"."Role" NOT NULL,

    CONSTRAINT "User_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "User_email_key" ON "public"."User"("email");

-- CreateIndex
CREATE UNIQUE INDEX "Recruiter_userId_key" ON "public"."Recruiter"("userId");

-- AddForeignKey
ALTER TABLE "public"."Recruiter" ADD CONSTRAINT "Recruiter_userId_fkey" FOREIGN KEY ("userId") REFERENCES "public"."User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
