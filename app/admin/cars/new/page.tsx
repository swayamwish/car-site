import { prisma } from "@/lib/db";
import { AdminCarForm } from "@/components/AdminCarForm";

export default async function NewCarPage() {
  const features = await prisma.feature.findMany({
    orderBy: { name: "asc" },
  });

  return (
    <div className="max-w-5xl space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Add New Car</h1>
        <p className="text-muted-foreground">
          Fill in the details to add a new vehicle to inventory
        </p>
      </div>

      <AdminCarForm features={features} />
    </div>
  );
}
