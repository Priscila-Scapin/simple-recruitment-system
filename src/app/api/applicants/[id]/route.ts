import { NextResponse } from "next/server";
import { applicantService } from "../../../../services/applicant.service";

export const GET = async (
  req: Request,
  { params }: { params: { id: string } }
) => {
  const idStr = params.id;

  if (!idStr) {
    return NextResponse.json({ error: "id is required" }, { status: 400 });
  }

  const userId = parseInt(idStr, 10);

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
