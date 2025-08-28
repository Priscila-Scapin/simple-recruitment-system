-- CreateEnum
CREATE TYPE "public"."AllocationStatus" AS ENUM ('FROZEN', 'DONE', 'ACTIVE');

-- AlterTable
ALTER TABLE "public"."Allocation" ADD COLUMN     "approvedApplicantId" INTEGER,
ADD COLUMN     "status" "public"."AllocationStatus" NOT NULL DEFAULT 'ACTIVE';
