import { NextResponse } from "next/server";
import { managerSchema } from "@/schemas/manager.schema";
import { managerService } from "@/services/manager.service";

export const POST = async (req: Request) => {
  try {
    const body = await req.json();

    const validatedData = managerSchema.parse(body);

    const result = await managerService.createManagerWithUser(validatedData);

    return NextResponse.json(result, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }
};

export const GET = async (req: Request) => {
  const { searchParams } = new URL(req.url);
  const userIdStr = searchParams.get("userId");
  console.log(userIdStr)

  if (!userIdStr) {
    return NextResponse.json({ error: "id is required" }, { status: 400 });
  }

  const userId = parseInt(userIdStr, 10);

  const result = await managerService.getManagerByManagerId(userId);
  return NextResponse.json(result, { status: 200 });
};
