import { NextRequest, NextResponse } from "next/server";
import { allocationRepository } from "@/infrastruture/repositories/allocation.repository";

export async function PATCH(req: NextRequest) {
  try {
    const body = await req.json();
    const { allocationId, applicantId } = body;

    if (!allocationId || !applicantId) {
      return NextResponse.json({ error: "Missing parameters" }, { status: 400 });
    }

    const updatedAllocation = await allocationRepository.removeApplicant(
      Number(allocationId),
      Number(applicantId)
    );

    if (!updatedAllocation) {
      return NextResponse.json({ error: "Allocation not found" }, { status: 404 });
    }

    return NextResponse.json(updatedAllocation, { status: 200 });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Failed to remove applicant" }, { status: 500 });
  }
}
