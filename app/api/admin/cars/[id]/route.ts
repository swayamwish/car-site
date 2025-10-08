import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { carSchema } from "@/lib/validators";
import { requireAdmin } from "@/lib/rbac";
import { generateSlug } from "@/lib/utils";

export async function PUT(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    await requireAdmin();

    const body = await request.json();
    const { photos, featureIds, ...carData } = body;

    // Validate car data
    const validated = carSchema.parse(carData);

    // Check if slug needs updating
    const existingCar = await prisma.car.findUnique({
      where: { id: params.id },
    });

    if (!existingCar) {
      return NextResponse.json({ error: "Car not found" }, { status: 404 });
    }

    let slug = existingCar.slug;
    const newSlug = generateSlug(validated.make, validated.model, validated.year, validated.trim);

    if (newSlug !== existingCar.slug) {
      let counter = 1;
      slug = newSlug;
      while (await prisma.car.findFirst({ where: { slug, id: { not: params.id } } })) {
        slug = `${newSlug}-${counter}`;
        counter++;
      }
    }

    // Delete existing photos
    await prisma.photo.deleteMany({
      where: { carId: params.id },
    });

    // Update car with new data
    const car = await prisma.car.update({
      where: { id: params.id },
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
          set: featureIds.map((id: string) => ({ id })),
        },
      },
      include: {
        photos: true,
        features: true,
      },
    });

    return NextResponse.json({ success: true, car });
  } catch (error: any) {
    console.error("Update car error:", error);

    if (error.message === "Unauthorized: Admin access required") {
      return NextResponse.json({ error: error.message }, { status: 403 });
    }

    return NextResponse.json({ error: "Failed to update car" }, { status: 500 });
  }
}

export async function DELETE(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    await requireAdmin();

    await prisma.car.delete({
      where: { id: params.id },
    });

    return NextResponse.json({ success: true });
  } catch (error: any) {
    console.error("Delete car error:", error);

    if (error.message === "Unauthorized: Admin access required") {
      return NextResponse.json({ error: error.message }, { status: 403 });
    }

    return NextResponse.json({ error: "Failed to delete car" }, { status: 500 });
  }
}
