import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { requireAdmin } from "@/lib/rbac";
import { subDays } from "date-fns";

export async function GET() {
  try {
    await requireAdmin();

    const oneWeekAgo = subDays(new Date(), 7);

    const [totalCars, publishedCars, draftCars, totalLeads, recentLeads, newLeads] =
      await Promise.all([
        prisma.car.count(),
        prisma.car.count({ where: { status: "PUBLISHED" } }),
        prisma.car.count({ where: { status: "DRAFT" } }),
        prisma.lead.count(),
        prisma.lead.count({ where: { createdAt: { gte: oneWeekAgo } } }),
        prisma.lead.findMany({
          where: { status: "NEW" },
          include: {
            car: {
              select: { make: true, model: true, year: true },
            },
          },
          orderBy: { createdAt: "desc" },
          take: 10,
        }),
      ]);

    return NextResponse.json({
      totalCars,
      publishedCars,
      draftCars,
      totalLeads,
      recentLeads,
      newLeads,
    });
  } catch (error: any) {
    console.error("Dashboard error:", error);

    if (error.message === "Unauthorized: Admin access required") {
      return NextResponse.json({ error: error.message }, { status: 403 });
    }

    return NextResponse.json({ error: "Failed to load dashboard" }, { status: 500 });
  }
}
