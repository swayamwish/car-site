import { notFound } from "next/navigation";
import Link from "next/link";
import { prisma } from "@/lib/db";
import { generateMetadata as genMeta, generateVehicleSchema } from "@/lib/seo";
import { CarGallery } from "@/components/CarGallery";
import { LeadForm } from "@/components/LeadForm";
import { CarCard } from "@/components/CarCard";
import { ShareButton } from "@/components/ShareButton";
import { AddToCompareButton } from "@/components/AddToCompareButton";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { formatPrice, formatNumber, calculateEMI } from "@/lib/utils";
import { Calendar, Fuel, Gauge, MapPin, Settings, Palette, Users, Car } from "lucide-react";

export async function generateMetadata({ params }: { params: { slug: string } }) {
  const car = await prisma.car.findUnique({
    where: { slug: params.slug },
    include: { photos: true },
  });

  if (!car) return {};

  const coverPhoto = car.photos.find((p) => p.isCover) || car.photos[0];

  return genMeta({
    title: `${car.year} ${car.make} ${car.model}`,
    description:
      car.description || `${car.year} ${car.make} ${car.model} - ${formatPrice(car.price)}`,
    path: `/car/${car.slug}`,
    image: coverPhoto?.url,
  });
}

export default async function CarDetailPage({ params }: { params: { slug: string } }) {
  const car = await prisma.car.findUnique({
    where: { slug: params.slug, status: "PUBLISHED" },
    include: {
      photos: {
        orderBy: { position: "asc" },
      },
      features: true,
    },
  });

  if (!car) {
    notFound();
  }

  // Get related cars
  const relatedCars = await prisma.car.findMany({
    where: {
      status: "PUBLISHED",
      make: car.make,
      id: { not: car.id },
    },
    include: {
      photos: {
        orderBy: { position: "asc" },
      },
    },
    take: 3,
  });

  const displayPrice = car.discountedPrice || car.price;
  const emi = calculateEMI(displayPrice, 9.5, 60); // 9.5% interest, 60 months

  const schema = generateVehicleSchema(car);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      <div className="container mx-auto px-4 py-8">
        {/* Breadcrumb */}
        <nav className="mb-6 text-sm text-muted-foreground">
          <Link href="/" className="hover:text-foreground">
            Home
          </Link>
          {" / "}
          <Link href="/inventory" className="hover:text-foreground">
            Inventory
          </Link>
          {" / "}
          <span className="text-foreground">
            {car.year} {car.make} {car.model}
          </span>
        </nav>

        <div className="grid gap-8 lg:grid-cols-[2fr_1fr]">
          {/* Left Column */}
          <div className="space-y-8">
            {/* Title */}
            <div>
              <div className="mb-2 flex flex-wrap items-center gap-2">
                {car.featured && <Badge>Featured</Badge>}
                <Badge variant="secondary">{car.condition}</Badge>
              </div>
              <h1 className="mb-2 text-3xl font-bold md:text-4xl">
                {car.year} {car.make} {car.model}
              </h1>
              {car.trim && <p className="text-lg text-muted-foreground">{car.trim}</p>}
            </div>

            {/* Gallery */}
            <CarGallery photos={car.photos} carName={`${car.year} ${car.make} ${car.model}`} />

            {/* Price & EMI */}
            <Card>
              <CardContent className="p-6">
                <div className="flex flex-wrap items-baseline justify-between gap-4">
                  <div>
                    <p className="mb-1 text-sm text-muted-foreground">Price</p>
                    <p className="text-3xl font-bold text-primary">{formatPrice(displayPrice)}</p>
                    {car.discountedPrice && (
                      <p className="text-lg text-muted-foreground line-through">
                        {formatPrice(car.price)}
                      </p>
                    )}
                  </div>
                  <div className="text-right">
                    <p className="mb-1 text-sm text-muted-foreground">EMI from</p>
                    <p className="text-2xl font-semibold">{formatPrice(emi)}/mo</p>
                    <p className="text-xs text-muted-foreground">@ 9.5% for 60 months</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Specs */}
            <Card>
              <CardHeader>
                <CardTitle>Specifications</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="flex items-center gap-3">
                    <Gauge className="h-5 w-5 text-muted-foreground" />
                    <div>
                      <p className="text-sm text-muted-foreground">Mileage</p>
                      <p className="font-medium">{formatNumber(car.mileage)} km</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <Fuel className="h-5 w-5 text-muted-foreground" />
                    <div>
                      <p className="text-sm text-muted-foreground">Fuel Type</p>
                      <p className="font-medium">{car.fuelType}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <Settings className="h-5 w-5 text-muted-foreground" />
                    <div>
                      <p className="text-sm text-muted-foreground">Transmission</p>
                      <p className="font-medium">{car.transmission}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <Car className="h-5 w-5 text-muted-foreground" />
                    <div>
                      <p className="text-sm text-muted-foreground">Body Type</p>
                      <p className="font-medium">{car.bodyType}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <Palette className="h-5 w-5 text-muted-foreground" />
                    <div>
                      <p className="text-sm text-muted-foreground">Color</p>
                      <p className="font-medium">{car.color}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <MapPin className="h-5 w-5 text-muted-foreground" />
                    <div>
                      <p className="text-sm text-muted-foreground">Location</p>
                      <p className="font-medium">{car.location}</p>
                    </div>
                  </div>

                  {car.drivetrain && (
                    <div className="flex items-center gap-3">
                      <Car className="h-5 w-5 text-muted-foreground" />
                      <div>
                        <p className="text-sm text-muted-foreground">Drivetrain</p>
                        <p className="font-medium">{car.drivetrain}</p>
                      </div>
                    </div>
                  )}

                  <div className="flex items-center gap-3">
                    <Users className="h-5 w-5 text-muted-foreground" />
                    <div>
                      <p className="text-sm text-muted-foreground">Previous Owners</p>
                      <p className="font-medium">{car.owners || 1}</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Description */}
            {car.description && (
              <Card>
                <CardHeader>
                  <CardTitle>Description</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="whitespace-pre-line text-muted-foreground">{car.description}</p>
                </CardContent>
              </Card>
            )}

            {/* Features */}
            {car.features.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle>Features</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {car.features.map((feature) => (
                      <Badge key={feature.id} variant="secondary">
                        {feature.name}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Right Column */}
          <div className="space-y-6">
            <LeadForm carId={car.id} carTitle={`${car.year} ${car.make} ${car.model}`} />

            <LeadForm
              carId={car.id}
              carTitle={`${car.year} ${car.make} ${car.model}`}
              isTestDrive
            />

            <AddToCompareButton
              car={{
                id: car.id,
                slug: car.slug,
                make: car.make,
                model: car.model,
                year: car.year,
                price: car.price,
                discountedPrice: car.discountedPrice,
                photo: car.photos.find((p) => p.isCover)?.url || car.photos[0]?.url,
              }}
              variant="outline"
              className="w-full"
            />

            <ShareButton
              title={`${car.year} ${car.make} ${car.model}`}
              url={`${process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"}/car/${car.slug}`}
            />
          </div>
        </div>

        {/* Related Cars */}
        {relatedCars.length > 0 && (
          <div className="mt-16">
            <h2 className="mb-6 text-2xl font-bold">Similar Vehicles</h2>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {relatedCars.map((relatedCar) => (
                <CarCard key={relatedCar.id} car={relatedCar} />
              ))}
            </div>
          </div>
        )}
      </div>
    </>
  );
}
