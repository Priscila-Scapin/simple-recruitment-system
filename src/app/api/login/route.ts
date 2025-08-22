import { NextResponse } from "next/server";
import { prisma } from "../../../infrastruture/prisma/client";
import { z } from "zod";

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1),
});

export const POST = async (req: Request) => {
  try {
    const body = await req.json();

    const validatedData = loginSchema.parse(body);
    const { email, password } = validatedData;

    const user = await prisma.user.findUnique({ where: { email } });

    if (!user || user.password !== password) {
      throw new Error("Invalid credentials");
    }

    return NextResponse.json(
      { message: "Success", user: { id: user.id, email: user.email, role: user.role } },
      { status: 200 }
    );
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }
};
