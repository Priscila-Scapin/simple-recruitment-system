-- AlterEnum
ALTER TYPE "public"."Role" ADD VALUE 'APPLICANT';

-- CreateTable
CREATE TABLE "public"."Applicant" (
    "id" SERIAL NOT NULL,
    "userId" INTEGER NOT NULL,
    "recruiterId" INTEGER,
    "bio" TEXT,
    "phone" TEXT NOT NULL,
    "avatar" TEXT,
    "genderIdentity" TEXT,
    "affirmativeActionGroup" "public"."AffirmativeActionGroup",
    "resumeFile" TEXT,
    "medicalFiles" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Applicant_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."AllocationApplicant" (
    "id" SERIAL NOT NULL,
    "allocationId" INTEGER NOT NULL,
    "applicantId" INTEGER NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "AllocationApplicant_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Applicant_userId_key" ON "public"."Applicant"("userId");

-- CreateIndex
CREATE UNIQUE INDEX "AllocationApplicant_allocationId_applicantId_key" ON "public"."AllocationApplicant"("allocationId", "applicantId");

-- AddForeignKey
ALTER TABLE "public"."Applicant" ADD CONSTRAINT "Applicant_userId_fkey" FOREIGN KEY ("userId") REFERENCES "public"."User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."AllocationApplicant" ADD CONSTRAINT "AllocationApplicant_allocationId_fkey" FOREIGN KEY ("allocationId") REFERENCES "public"."Allocation"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."AllocationApplicant" ADD CONSTRAINT "AllocationApplicant_applicantId_fkey" FOREIGN KEY ("applicantId") REFERENCES "public"."Applicant"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
