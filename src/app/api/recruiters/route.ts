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
  try {
    const recruiters = await recruiterService.getRecruiters();

    return NextResponse.json(recruiters, { status: 200 });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 400 });
  }
};


