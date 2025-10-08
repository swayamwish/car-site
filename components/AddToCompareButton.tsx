"use client";

import { useCompareStore } from "@/lib/compare-store";
import { Button } from "@/components/ui/button";
import { useToast } from "@/components/ui/use-toast";
import { Plus, Check } from "lucide-react";
import { useEffect, useState } from "react";

interface AddToCompareButtonProps {
  car: {
    id: string;
    slug: string;
    make: string;
    model: string;
    year: number;
    price: number;
    discountedPrice?: number | null;
    photo?: string;
  };
  variant?: "default" | "outline" | "ghost";
  size?: "default" | "sm" | "lg" | "icon";
  className?: string;
}

export function AddToCompareButton({
  car,
  variant = "outline",
  size = "default",
  className,
}: AddToCompareButtonProps) {
  const { cars, addCar, removeCar, isInCompare } = useCompareStore();
  const { toast } = useToast();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <Button variant={variant} size={size} className={className} disabled>
        <Plus className="mr-2 h-4 w-4" />
        Compare
      </Button>
    );
  }

  const inCompare = isInCompare(car.id);

  const handleClick = () => {
    console.log("AddToCompareButton clicked for car:", car);
    console.log("Current cars in store:", cars);

    if (inCompare) {
      removeCar(car.id);
      toast({
        title: "Removed from comparison",
        description: `${car.year} ${car.make} ${car.model} removed`,
      });
    } else {
      if (cars.length >= 3) {
        toast({
          title: "Maximum reached",
          description: "You can compare up to 3 vehicles at a time",
          variant: "destructive",
        });
        return;
      }
      const carToAdd = {
        id: car.id,
        slug: car.slug,
        make: car.make,
        model: car.model,
        year: car.year,
        price: car.discountedPrice || car.price,
        photo: car.photo,
      };
      console.log("Adding car to compare:", carToAdd);
      addCar(carToAdd);
      toast({
        title: "Added to comparison",
        description: `${car.year} ${car.make} ${car.model} added`,
      });
    }
  };

  return (
    <Button variant={variant} size={size} className={className} onClick={handleClick}>
      {inCompare ? (
        <>
          <Check className="mr-2 h-4 w-4" />
          In Compare
        </>
      ) : (
        <>
          <Plus className="mr-2 h-4 w-4" />
          Compare
        </>
      )}
    </Button>
  );
}
