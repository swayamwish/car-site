import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { leadSchema } from "@/lib/validators";
import { checkRateLimit, getClientIp } from "@/lib/rateLimit";
import {
  sendLeadNotificationToAdmin,
  sendLeadConfirmationToCustomer,
  sendTestDriveConfirmation,
} from "@/lib/email";

export async function POST(request: NextRequest) {
  try {
    // Rate limiting
    const ip = getClientIp(request);
    const canProceed = await checkRateLimit(ip, "lead_submission");

    if (!canProceed) {
      return NextResponse.json(
        { error: "Too many requests. Please try again later." },
        { status: 429 }
      );
    }

    // Parse and validate
    const body = await request.json();
    const data = leadSchema.parse(body);

    // Get car details if carId provided
    let car;
    if (data.carId) {
      car = await prisma.car.findUnique({
        where: { id: data.carId },
        select: { id: true, make: true, model: true, year: true },
      });
    }

    // Create lead
    const lead = await prisma.lead.create({
      data: {
        name: data.name,
        email: data.email,
        phone: data.phone,
        message: data.message,
        carId: data.carId,
        preferredAt: data.preferredAt ? new Date(data.preferredAt) : null,
      },
    });

    // Send emails
    const carTitle = car ? `${car.year} ${car.make} ${car.model}` : undefined;

    await Promise.all([
      sendLeadNotificationToAdmin({
        name: data.name,
        email: data.email,
        phone: data.phone,
        message: data.message,
        carTitle,
        preferredAt: data.preferredAt,
      }),
      data.preferredAt && carTitle
        ? sendTestDriveConfirmation({
            name: data.name,
            email: data.email,
            carTitle,
            preferredAt: data.preferredAt,
          })
        : sendLeadConfirmationToCustomer({
            name: data.name,
            email: data.email,
            carTitle,
          }),
    ]);

    return NextResponse.json({ success: true, lead });
  } catch (error: any) {
    console.error("Lead submission error:", error);

    if (error.name === "ZodError") {
      return NextResponse.json(
        { error: "Invalid form data", details: error.errors },
        { status: 400 }
      );
    }

    return NextResponse.json({ error: "Failed to submit lead" }, { status: 500 });
  }
}
