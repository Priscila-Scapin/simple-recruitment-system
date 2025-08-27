import { NextResponse } from "next/server";
import { allocationService } from "@/services/allocation.service";


export const POST = async (req: Request) => {
  try {
    const data = await req.json();

    const allocation = await allocationService.createAllocation(data);
    
    const serialized = {
      ...allocation,
      deadline: allocation.deadline.toISOString(),
    };

    return NextResponse.json(serialized, { status: 201 });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 400 });
  }
};

export const GET = async (req: Request) => {
  try {
    const { searchParams } = new URL(req.url);
    const roleNameQuery = searchParams.get("roleName");

    const allocations = await allocationService.getAllocations(roleNameQuery);

    const serialized = allocations.map(a => ({
      ...a,
      deadline: a.deadline.toISOString(),
      workmode: a.workmode,
      affirmativeActionGroup: a.affirmativeActionGroup || null,
    }));

    return NextResponse.json(serialized, { status: 200 });

  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 400 });
  }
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

    const updatedAllocation = await allocationService.updateAllocation(id, body);

    const serialized = {
      ...updatedAllocation,
      deadline: updatedAllocation.deadline?.toISOString(),
      workmode: updatedAllocation.workmode,
      affirmativeActionGroup: updatedAllocation.affirmativeActionGroup || null,
    };

    return NextResponse.json(serialized, { status: 200 });

  } catch (err: any) {
    console.error(err);
    return NextResponse.json({ error: err.message || "Internal server error" }, { status: 400 });
  }
};