import Image from "next/image";
import Link from "next/link";
import { Calendar, Fuel, Gauge, MapPin, Settings } from "lucide-react";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { AddToCompareButton } from "@/components/AddToCompareButton";
import { formatPrice, formatNumber } from "@/lib/utils";

interface CarCardProps {
  car: {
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
    location: string;
    condition: string;
    featured: boolean;
    photos: Array<{ url: string; isCover: boolean }>;
  };
}

export function CarCard({ car }: CarCardProps) {
  const coverPhoto = car.photos.find((p) => p.isCover) || car.photos[0];
  const displayPrice = car.discountedPrice || car.price;
  const hasDiscount = !!car.discountedPrice;

  const compareData = {
    id: car.id,
    slug: car.slug,
    make: car.make,
    model: car.model,
    year: car.year,
    price: car.price,
    discountedPrice: car.discountedPrice,
    photo: coverPhoto?.url,
  };

  return (
    <Card className="group overflow-hidden transition-all hover:shadow-lg">
      <Link href={`/car/${car.slug}`}>
        <div className="relative aspect-[4/3] overflow-hidden bg-muted">
          {coverPhoto ? (
            <Image
              src={coverPhoto.url}
              alt={`${car.year} ${car.make} ${car.model}`}
              fill
              className="object-cover transition-transform duration-300 group-hover:scale-105"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
          ) : (
            <div className="flex h-full items-center justify-center bg-muted">
              <span className="text-muted-foreground">No image</span>
            </div>
          )}
          {car.featured && <Badge className="absolute left-3 top-3">Featured</Badge>}
          {hasDiscount && (
            <Badge variant="destructive" className="absolute right-3 top-3">
              Save {formatPrice(car.price - car.discountedPrice!)}
            </Badge>
          )}
          <Badge variant="secondary" className="absolute bottom-3 left-3">
            {car.condition}
          </Badge>
        </div>
      </Link>

      <CardContent className="p-4">
        <Link href={`/car/${car.slug}`}>
          <h3 className="mb-2 text-lg font-semibold transition-colors group-hover:text-primary">
            {car.year} {car.make} {car.model}
          </h3>
        </Link>

        <div className="mb-3 flex items-baseline gap-2">
          <span className="text-2xl font-bold text-primary">{formatPrice(displayPrice)}</span>
          {hasDiscount && (
            <span className="text-sm text-muted-foreground line-through">
              {formatPrice(car.price)}
            </span>
          )}
        </div>

        <div className="grid grid-cols-2 gap-2 text-sm text-muted-foreground">
          <div className="flex items-center gap-1.5">
            <Gauge className="h-4 w-4" />
            <span>{formatNumber(car.mileage)} km</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Fuel className="h-4 w-4" />
            <span>{car.fuelType}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Settings className="h-4 w-4" />
            <span>{car.transmission}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <MapPin className="h-4 w-4" />
            <span>{car.location}</span>
          </div>
        </div>
      </CardContent>

      <CardFooter className="flex gap-2 border-t p-4">
        <AddToCompareButton
          car={compareData}
          variant="outline"
          size="sm"
          className="flex-shrink-0"
        />
        <Button asChild variant="outline" className="flex-1">
          <Link href={`/car/${car.slug}`}>View Details</Link>
        </Button>
        <Button asChild className="flex-1">
          <Link href={`/car/${car.slug}#contact`}>Contact</Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
