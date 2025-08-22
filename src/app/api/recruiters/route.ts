import { NextResponse } from "next/server";
import { recruiterService } from "@/services/recruiter.service";
import { recruiterSchema } from "@/schemas/recruiter.schema";

export const POST = async (req: Request) => {
  try {
    const body = await req.json();

    const validatedData = recruiterSchema.parse(body);

    const result = await recruiterService.createRecruiterWithUser(validatedData);

    return NextResponse.json(result, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }
};

export const GET = async (req: Request) => {
  const { searchParams } = new URL(req.url);
  const userIdStr = searchParams.get("userId");

  if (!userIdStr) {
    return NextResponse.json({ error: "id is required" }, { status: 400 });
  }

  const userId = parseInt(userIdStr, 10);

  const result = await recruiterService.getRecruiterByUserId(userId);
  return NextResponse.json(result, { status: 200 });
};

