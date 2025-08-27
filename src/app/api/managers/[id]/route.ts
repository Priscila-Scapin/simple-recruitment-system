import { NextResponse } from "next/server";
import { managerService } from "../../../../services/manager.service"

export const GET = async (
  req: Request,
  { params }: { params: { id: string } }
) => {
  const idStr = params.id;

  if (!idStr) {
    return NextResponse.json({ error: "id is required" }, { status: 400 });
  }

  const userId = parseInt(idStr, 10);

  const result = await managerService.getManagerByManagerId(userId);

  return NextResponse.json(result, { status: 200 });
};