"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { CompareTable } from "@/components/CompareTable";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function ComparePage() {
  const searchParams = useSearchParams();
  const [cars, setCars] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const ids = searchParams.get("ids")?.split(",") || [];
    console.log("ComparePage - IDs from URL:", ids);

    if (ids.length === 0) {
      console.log("ComparePage - No IDs, showing empty state");
      setLoading(false);
      return;
    }

    console.log("ComparePage - Fetching cars with IDs:", ids);
    fetch(`/api/cars/compare?ids=${ids.join(",")}`)
      .then((res) => {
        console.log("ComparePage - API response status:", res.status);
        return res.json();
      })
      .then((data) => {
        console.log("ComparePage - API response data:", data);
        setCars(data.cars || []);
        setLoading(false);
      })
      .catch((error) => {
        console.error("ComparePage - API error:", error);
        setLoading(false);
      });
  }, [searchParams]);

  const removeCar = (carId: string) => {
    const newCars = cars.filter((c) => c.id !== carId);
    setCars(newCars);
  };

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <p className="text-center">Loading...</p>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="mb-2 text-3xl font-bold">Compare Vehicles</h1>
        <p className="text-muted-foreground">Side-by-side comparison of selected vehicles</p>
      </div>

      {cars.length === 0 ? (
        <Card>
          <CardHeader>
            <CardTitle>No Vehicles Selected</CardTitle>
            <CardDescription>
              Start by browsing our inventory and selecting vehicles to compare
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button asChild>
              <Link href="/inventory">Browse Inventory</Link>
            </Button>
          </CardContent>
        </Card>
      ) : (
        <CompareTable cars={cars} onRemove={removeCar} />
      )}
    </div>
  );
}
