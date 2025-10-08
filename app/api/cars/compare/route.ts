import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const ids = searchParams.get("ids")?.split(",") || [];

    if (ids.length === 0) {
      return NextResponse.json({ cars: [] });
    }

    // Limit to 3 cars
    const limitedIds = ids.slice(0, 3);

    const cars = await prisma.car.findMany({
      where: {
        id: { in: limitedIds },
        status: "PUBLISHED",
      },
      include: {
        photos: {
          orderBy: { position: "asc" },
        },
        features: true,
      },
    });

    return NextResponse.json({ cars });
  } catch (error) {
    console.error("Compare cars error:", error);
    return NextResponse.json({ error: "Failed to fetch cars" }, { status: 500 });
  }
}
