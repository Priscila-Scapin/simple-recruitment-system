import { NextResponse } from "next/server";
import { recruiterService } from "../../../../services/recruiter.service"

export const GET = async (
  req: Request,
  { params }: { params: { id: string } }
) => {
  const idStr = params.id;

  if (!idStr) {
    return NextResponse.json({ error: "id is required" }, { status: 400 });
  }

  const userId = parseInt(idStr, 10);

  const result = await recruiterService.getRecruiterByRecruiterId(userId);

  return NextResponse.json(result, { status: 200 });
};