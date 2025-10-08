"use client";

import { useCompareStore } from "@/lib/compare-store";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { X, ArrowRight } from "lucide-react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { formatPrice } from "@/lib/utils";
import { useEffect, useState } from "react";

export function CompareBar() {
  const { cars, removeCar, clearAll } = useCompareStore();
  const router = useRouter();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (mounted) {
      console.log("CompareBar - mounted:", mounted, "cars:", cars);
    }
  }, [mounted, cars]);

  if (!mounted || cars.length === 0) {
    console.log("CompareBar not rendering - mounted:", mounted, "cars.length:", cars.length);
    return null;
  }

  const handleCompare = () => {
    const ids = cars.map((c) => c.id).join(",");
    console.log("Navigating to compare with IDs:", ids);
    router.push(`/compare?ids=${ids}`);
  };

  console.log("CompareBar rendering with cars:", cars);

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 border-t bg-background/95 shadow-lg backdrop-blur supports-[backdrop-filter]:bg-background/90">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium">Compare ({cars.length}/3)</span>
          </div>

          <div className="flex flex-1 gap-2 overflow-x-auto">
            {cars.map((car) => (
              <Card key={car.id} className="relative flex min-w-[200px] items-center gap-2 p-2">
                {car.photo && (
                  <div className="relative h-12 w-16 flex-shrink-0 overflow-hidden rounded">
                    <Image
                      src={car.photo}
                      alt={`${car.year} ${car.make} ${car.model}`}
                      fill
                      className="object-cover"
                    />
                  </div>
                )}
                <div className="min-w-0 flex-1">
                  <p className="truncate text-xs font-medium">
                    {car.year} {car.make} {car.model}
                  </p>
                  <p className="text-xs text-muted-foreground">{formatPrice(car.price)}</p>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-6 w-6 flex-shrink-0"
                  onClick={() => removeCar(car.id)}
                >
                  <X className="h-3 w-3" />
                </Button>
              </Card>
            ))}
          </div>

          <div className="flex gap-2">
            <Button variant="outline" size="sm" onClick={clearAll}>
              Clear All
            </Button>
            <Button size="sm" onClick={handleCompare} disabled={cars.length < 2}>
              Compare
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
