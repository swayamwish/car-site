"use client";

import Image from "next/image";
import Link from "next/link";
import { formatPrice, formatNumber } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface Car {
  id: string;
  slug: string;
  make: string;
  model: string;
  year: number;
  price: number;
  discountedPrice?: number | null;
  mileage: number;
  fuelType: string;
  transmission: string;
  bodyType: string;
  color: string;
  drivetrain?: string | null;
  owners?: number | null;
  location: string;
  photos: Array<{ url: string; isCover: boolean }>;
  features: Array<{ name: string }>;
}

interface CompareTableProps {
  cars: Car[];
  onRemove?: (carId: string) => void;
}

export function CompareTable({ cars, onRemove }: CompareTableProps) {
  if (cars.length === 0) {
    return (
      <Card className="p-8 text-center">
        <p className="text-muted-foreground">No cars selected for comparison</p>
        <Button asChild className="mt-4">
          <Link href="/inventory">Browse Inventory</Link>
        </Button>
      </Card>
    );
  }

  const specs = [
    { label: "Price", key: "price" },
    { label: "Year", key: "year" },
    { label: "Mileage", key: "mileage" },
    { label: "Body Type", key: "bodyType" },
    { label: "Fuel Type", key: "fuelType" },
    { label: "Transmission", key: "transmission" },
    { label: "Drivetrain", key: "drivetrain" },
    { label: "Color", key: "color" },
    { label: "Previous Owners", key: "owners" },
    { label: "Location", key: "location" },
  ];

  const getValue = (car: Car, key: string) => {
    switch (key) {
      case "price":
        return formatPrice(car.discountedPrice || car.price);
      case "mileage":
        return formatNumber(car.mileage) + " km";
      case "owners":
        return car.owners || "N/A";
      default:
        return (car as any)[key] || "N/A";
    }
  };

  // Check which values differ
  const getDifference = (key: string) => {
    const values = cars.map((car) => getValue(car, key));
    return new Set(values).size > 1;
  };

  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead>
          <tr>
            <th className="sticky left-0 bg-background p-4 text-left font-semibold">
              Specifications
            </th>
            {cars.map((car) => (
              <th key={car.id} className="min-w-[250px] p-4">
                <Card className="overflow-hidden">
                  <div className="relative aspect-video">
                    {car.photos[0] ? (
                      <Image
                        src={car.photos[0].url}
                        alt={`${car.year} ${car.make} ${car.model}`}
                        fill
                        className="object-cover"
                        sizes="250px"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center bg-muted">
                        No image
                      </div>
                    )}
                  </div>
                  <div className="p-4">
                    <h3 className="font-semibold">
                      {car.year} {car.make} {car.model}
                    </h3>
                    <p className="text-lg font-bold text-primary">
                      {formatPrice(car.discountedPrice || car.price)}
                    </p>
                    <div className="mt-2 flex gap-2">
                      <Button asChild variant="outline" size="sm" className="flex-1">
                        <Link href={`/car/${car.slug}`}>View</Link>
                      </Button>
                      {onRemove && (
                        <Button variant="destructive" size="sm" onClick={() => onRemove(car.id)}>
                          Remove
                        </Button>
                      )}
                    </div>
                  </div>
                </Card>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {specs.map((spec) => {
            const hasDifference = getDifference(spec.key);
            return (
              <tr key={spec.key} className="border-t">
                <td className="sticky left-0 bg-background p-4 font-medium">
                  {spec.label}
                  {hasDifference && (
                    <Badge variant="secondary" className="ml-2">
                      Different
                    </Badge>
                  )}
                </td>
                {cars.map((car) => (
                  <td
                    key={car.id}
                    className={`p-4 text-center ${hasDifference ? "bg-yellow-50 dark:bg-yellow-900/20" : ""}`}
                  >
                    <span
                      className={
                        hasDifference ? "font-semibold text-yellow-800 dark:text-yellow-200" : ""
                      }
                    >
                      {getValue(car, spec.key)}
                    </span>
                  </td>
                ))}
              </tr>
            );
          })}
          <tr className="border-t">
            <td className="sticky left-0 bg-background p-4 font-medium">Features</td>
            {cars.map((car) => (
              <td key={car.id} className="p-4">
                <div className="flex flex-wrap gap-1">
                  {car.features.slice(0, 5).map((feature) => (
                    <Badge key={feature.name} variant="outline" className="text-xs">
                      {feature.name}
                    </Badge>
                  ))}
                  {car.features.length > 5 && (
                    <Badge variant="secondary" className="text-xs">
                      +{car.features.length - 5} more
                    </Badge>
                  )}
                </div>
              </td>
            ))}
          </tr>
        </tbody>
      </table>
    </div>
  );
}
