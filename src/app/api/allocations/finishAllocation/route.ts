import { NextRequest, NextResponse } from "next/server";
import { allocationService } from "@/services/allocation.service";

export async function PATCH(req: NextRequest) {
  try {
    const body = await req.json();
    const { allocationId, applicantId } = body;

    if (!allocationId || !applicantId) {
      return NextResponse.json({ error: "Missing parameters" }, { status: 400 });
    }

    const updatedAllocation = await allocationService.updateAllocation(
      Number(allocationId),
      {
        status: "DONE",
        approvedApplicantId: Number(applicantId),
      }
    );

    return NextResponse.json(updatedAllocation, { status: 200 });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Failed to approve applicant" }, { status: 500 });
  }
}