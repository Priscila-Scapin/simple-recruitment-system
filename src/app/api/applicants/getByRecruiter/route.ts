import { NextRequest, NextResponse } from "next/server";
import { applicantService } from "@/services/applicant.service";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);

  const recruiterIdParam = searchParams.get("recruiterId");

  if (!recruiterIdParam) {
    return NextResponse.json({ error: "recruiterId is required" }, { status: 400 });
  }

  const recruiterId = Number(recruiterIdParam);

  try {
    const applicants = await applicantService.getApplicantsByRecruiter(recruiterId);
    return NextResponse.json(applicants);
  } catch (err: any) {
    return NextResponse.json({ error: err.message || "Internal server error" }, { status: 500 });
  }
}
