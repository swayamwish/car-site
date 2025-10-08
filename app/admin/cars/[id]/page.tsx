import { notFound } from "next/navigation";
import { prisma } from "@/lib/db";
import { AdminCarForm } from "@/components/AdminCarForm";

export default async function EditCarPage({ params }: { params: { id: string } }) {
  const [car, features] = await Promise.all([
    prisma.car.findUnique({
      where: { id: params.id },
      include: {
        photos: {
          orderBy: { position: "asc" },
        },
        features: true,
      },
    }),
    prisma.feature.findMany({
      orderBy: { name: "asc" },
    }),
  ]);

  if (!car) {
    notFound();
  }

  return (
    <div className="max-w-5xl space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Edit Car</h1>
        <p className="text-muted-foreground">
          {car.year} {car.make} {car.model}
        </p>
      </div>

      <AdminCarForm car={car} features={features} />
    </div>
  );
}
