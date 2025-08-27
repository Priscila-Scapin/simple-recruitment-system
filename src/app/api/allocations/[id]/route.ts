import { NextResponse, NextRequest } from "next/server";
import { allocationService } from "@/services/allocation.service";

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  const allocationId = Number(params.id);

  if (isNaN(allocationId)) {
    return NextResponse.json({ error: "allocationId is required" }, { status: 400 });
  }

  try {
    const allocation = await allocationService.getAllocationById(allocationId);
    return NextResponse.json(allocation);
  } catch (err: any) {
    return NextResponse.json({ error: err.message || "Internal server error" }, { status: 500 });
  }
}

export const DELETE = async (
  req: Request,
  { params }: { params: { id: string } }
) => {
  try {
    const allocationId = Number(params.id);
    if (isNaN(allocationId)) {
      return NextResponse.json({ error: "Invalid ID" }, { status: 400 });
    }

    const deletedAllocation = await allocationService.deleteAllocation(allocationId);
    return NextResponse.json(deletedAllocation, { status: 200 });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 404 });
  }
};
