import { NextResponse } from "next/server";
import { applicantSchema } from "@/schemas/applicant.schema";
import { applicantService } from "@/services/applicant.service";

export const POST = async (req: Request) => {
  try {
    const body = await req.json();

    const validatedData = applicantSchema.parse(body);

    const result = await applicantService.createApplicantWithUser(validatedData);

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

  const result = await applicantService.getApplicantById(userId);

  return NextResponse.json(result, { status: 200 });
};

export const PATCH = async (req: Request) => {
  try {
    const { searchParams } = new URL(req.url);
    const idStr = searchParams.get("id");

    if (!idStr) {
      return NextResponse.json({ error: "id is required" }, { status: 400 });
    }

    const id = parseInt(idStr, 10);
    const body = await req.json();

    if (!body || Object.keys(body).length === 0) {
      return NextResponse.json({ error: "No fields provided to update" }, { status: 400 });
    }

    const updatedApplicant = await applicantService.updateApplicant(id, body);

    const serialized = {
      ...updatedApplicant,
      createdAt: updatedApplicant.createdAt?.toISOString(),
      updatedAt: updatedApplicant.updatedAt?.toISOString(),
    };

    return NextResponse.json(serialized, { status: 200 });
  } catch (err: any) {
    console.error(err);
    return NextResponse.json(
      { error: err.message || "Internal server error" },
      { status: 400 }
    );
  }
};

