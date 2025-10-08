import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export async function GET() {
  try {
    // Check if any admin user exists
    const adminCount = await prisma.user.count({
      where: { role: "ADMIN" },
    });

    return NextResponse.json({
      setupComplete: adminCount > 0,
    });
  } catch (error) {
    console.error("Error checking setup status:", error);
    return NextResponse.json({ error: "Failed to check setup status" }, { status: 500 });
  }
}
