import { NextRequest, NextResponse } from "next/server";
import { allocationService } from "@/services/allocation.service";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);

  const recruiterIdParam = searchParams.get("recruiterId");
  const pageParam = searchParams.get("page");
  const pageSizeParam = searchParams.get("pageSize");

  if (!recruiterIdParam) {
    return NextResponse.json({ error: "recruiterId is required" }, { status: 400 });
  }

  const recruiterId = Number(recruiterIdParam);
  const page = Number(pageParam) || 1;
  const pageSize = Number(pageSizeParam) || 10;

  try {
    const allocations = await allocationService.getAllocationsByRecruiterId(
      recruiterId,
      page,
      pageSize
    );
    return NextResponse.json(allocations);
  } catch (err: any) {
    return NextResponse.json({ error: err.message || "Internal server error" }, { status: 500 });
  }
}
