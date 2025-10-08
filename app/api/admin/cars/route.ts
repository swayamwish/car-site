import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { carSchema } from "@/lib/validators";
import { requireAdmin } from "@/lib/rbac";
import { generateSlug } from "@/lib/utils";

export async function POST(request: NextRequest) {
  try {
    await requireAdmin();

    const body = await request.json();
    const { photos, featureIds, ...carData } = body;

    // Validate car data
    const validated = carSchema.parse(carData);

    // Generate unique slug
    let slug = generateSlug(validated.make, validated.model, validated.year, validated.trim);
    let counter = 1;
    while (await prisma.car.findUnique({ where: { slug } })) {
      slug = `${generateSlug(validated.make, validated.model, validated.year, validated.trim)}-${counter}`;
      counter++;
    }

    // Create car with photos and features
    const car = await prisma.car.create({
      data: {
        ...validated,
        slug,
        photos: {
          create: photos.map((photo: any, index: number) => ({
            publicId: photo.publicId,
            url: photo.url,
            width: photo.width,
            height: photo.height,
            isCover: photo.isCover || index === 0,
            position: index,
          })),
        },
        features: {
          connect: featureIds.map((id: string) => ({ id })),
        },
      },
      include: {
        photos: true,
        features: true,
      },
    });

    return NextResponse.json({ success: true, car });
  } catch (error: any) {
    console.error("Create car error:", error);

    if (error.message === "Unauthorized: Admin access required") {
      return NextResponse.json({ error: error.message }, { status: 403 });
    }

    return NextResponse.json({ error: "Failed to create car" }, { status: 500 });
  }
}
