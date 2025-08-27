-- CreateEnum
CREATE TYPE "public"."Workmode" AS ENUM ('REMOTE', 'HYBRID', 'ONSITE');

-- CreateEnum
CREATE TYPE "public"."AffirmativeActionGroup" AS ENUM ('WOMEN', 'DISABILITY', 'BLACK_INDIGENOUS');

-- CreateTable
CREATE TABLE "public"."Allocation" (
    "id" SERIAL NOT NULL,
    "roleName" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "deadline" TIMESTAMP(3) NOT NULL,
    "workmode" "public"."Workmode" NOT NULL,
    "isAffirmativeAction" BOOLEAN NOT NULL,
    "affirmativeActionGroup" "public"."AffirmativeActionGroup",

    CONSTRAINT "Allocation_pkey" PRIMARY KEY ("id")
);
