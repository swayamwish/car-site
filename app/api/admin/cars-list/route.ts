import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { requireAdmin } from "@/lib/rbac";

export async function GET() {
  try {
    await requireAdmin();

    const cars = await prisma.car.findMany({
      include: {
        photos: {
          where: { isCover: true },
          take: 1,
        },
      },
      orderBy: { createdAt: "desc" },
    });

    return NextResponse.json({ cars });
  } catch (error: any) {
    console.error("Fetch cars error:", error);

    if (error.message === "Unauthorized: Admin access required") {
      return NextResponse.json({ error: error.message }, { status: 403 });
    }

    return NextResponse.json({ error: "Failed to fetch cars" }, { status: 500 });
  }
}
