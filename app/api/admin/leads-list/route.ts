import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { requireAdmin } from "@/lib/rbac";

export async function GET() {
  try {
    await requireAdmin();

    const leads = await prisma.lead.findMany({
      include: {
        car: {
          select: { make: true, model: true, year: true },
        },
      },
      orderBy: { createdAt: "desc" },
    });

    return NextResponse.json({ leads });
  } catch (error: any) {
    console.error("Fetch leads error:", error);

    if (error.message === "Unauthorized: Admin access required") {
      return NextResponse.json({ error: error.message }, { status: 403 });
    }

    return NextResponse.json({ error: "Failed to fetch leads" }, { status: 500 });
  }
}
