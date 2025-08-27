import { NextRequest, NextResponse } from "next/server";
import { allocationService } from "@/services/allocation.service";

export async function GET(
  req: Request,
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