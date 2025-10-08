"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DataTable } from "@/components/DataTable";
import { Badge } from "@/components/ui/badge";
import { formatPrice, formatDateTime } from "@/lib/utils";
import { Plus, Edit, Eye } from "lucide-react";

export default function AdminCarsPage() {
  const [cars, setCars] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/admin/cars-list")
      .then((res) => res.json())
      .then((data) => {
        setCars(data.cars || []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center p-8">
        <p>Loading...</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Cars</h1>
          <p className="text-muted-foreground">Manage your vehicle inventory</p>
        </div>
        <Button asChild>
          <Link href="/admin/cars/new">
            <Plus className="mr-2 h-4 w-4" />
            Add Car
          </Link>
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>All Cars ({cars.length})</CardTitle>
        </CardHeader>
        <CardContent>
          <DataTable
            data={cars}
            columns={[
              {
                header: "Vehicle",
                accessor: (car) => `${car.year} ${car.make} ${car.model}`,
              },
              {
                header: "Price",
                accessor: (car) => formatPrice(car.discountedPrice || car.price),
              },
              {
                header: "Status",
                accessor: (car) => (
                  <Badge variant={car.status === "PUBLISHED" ? "default" : "secondary"}>
                    {car.status}
                  </Badge>
                ),
              },
              {
                header: "Featured",
                accessor: (car) => (car.featured ? "Yes" : "No"),
              },
              {
                header: "Created",
                accessor: (car) => formatDateTime(car.createdAt),
              },
              {
                header: "Actions",
                accessor: (car) => (
                  <div className="flex gap-2">
                    {car.status === "PUBLISHED" && (
                      <Button asChild variant="ghost" size="sm">
                        <Link href={`/car/${car.slug}`} target="_blank">
                          <Eye className="h-4 w-4" />
                        </Link>
                      </Button>
                    )}
                    <Button asChild variant="ghost" size="sm">
                      <Link href={`/admin/cars/${car.id}`}>
                        <Edit className="h-4 w-4" />
                      </Link>
                    </Button>
                  </div>
                ),
              },
            ]}
            emptyMessage="No cars found. Add your first car to get started."
          />
        </CardContent>
      </Card>
    </div>
  );
}
