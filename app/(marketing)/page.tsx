import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { SearchBar } from "@/components/SearchBar";
import { CarCard } from "@/components/CarCard";
import { Badge } from "@/components/ui/badge";
import { prisma } from "@/lib/db";
import { Car, Shield, Award, HeadphonesIcon, ArrowRight } from "lucide-react";

export const revalidate = 3600; // Revalidate every hour

export default async function HomePage() {
  const [featuredCars, testimonials] = await Promise.all([
    prisma.car.findMany({
      where: {
        status: "PUBLISHED",
        featured: true,
      },
      include: {
        photos: {
          orderBy: { position: "asc" },
        },
      },
      take: 6,
      orderBy: { createdAt: "desc" },
    }),
    prisma.testimonial.findMany({
      where: { featured: true },
      take: 3,
      orderBy: { createdAt: "desc" },
    }),
  ]);

  return (
    <div>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary/10 via-background to-background py-20">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-3xl text-center">
            <Badge className="mb-4">Trusted by Thousands</Badge>
            <h1 className="mb-6 text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
              Find Your Dream Car Today
            </h1>
            <p className="mb-8 text-lg text-muted-foreground">
              Browse our extensive inventory of quality vehicles. From compact cars to luxury SUVs,
              we have the perfect vehicle waiting for you.
            </p>
            <div className="mx-auto max-w-2xl">
              <SearchBar />
            </div>
            <div className="mt-6 flex flex-wrap justify-center gap-4">
              <Button asChild size="lg">
                <Link href="/inventory">
                  Browse Inventory
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link href="/contact">Contact Us</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="border-b py-16">
        <div className="container mx-auto px-4">
          <div className="grid gap-8 md:grid-cols-4">
            <Card>
              <CardContent className="flex flex-col items-center p-6 text-center">
                <div className="mb-4 rounded-full bg-primary/10 p-3">
                  <Car className="h-6 w-6 text-primary" />
                </div>
                <h3 className="mb-2 font-semibold">Wide Selection</h3>
                <p className="text-sm text-muted-foreground">
                  Hundreds of vehicles from trusted brands
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="flex flex-col items-center p-6 text-center">
                <div className="mb-4 rounded-full bg-primary/10 p-3">
                  <Shield className="h-6 w-6 text-primary" />
                </div>
                <h3 className="mb-2 font-semibold">Quality Assured</h3>
                <p className="text-sm text-muted-foreground">Every vehicle thoroughly inspected</p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="flex flex-col items-center p-6 text-center">
                <div className="mb-4 rounded-full bg-primary/10 p-3">
                  <Award className="h-6 w-6 text-primary" />
                </div>
                <h3 className="mb-2 font-semibold">Best Prices</h3>
                <p className="text-sm text-muted-foreground">
                  Competitive pricing and flexible financing
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="flex flex-col items-center p-6 text-center">
                <div className="mb-4 rounded-full bg-primary/10 p-3">
                  <HeadphonesIcon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="mb-2 font-semibold">Expert Support</h3>
                <p className="text-sm text-muted-foreground">
                  Dedicated team to help you find the right car
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Featured Cars */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold">Featured Vehicles</h2>
            <p className="text-muted-foreground">Handpicked selection of our best vehicles</p>
          </div>

          {featuredCars.length > 0 ? (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {featuredCars.map((car) => (
                <CarCard key={car.id} car={car} />
              ))}
            </div>
          ) : (
            <Card className="p-12 text-center">
              <p className="text-muted-foreground">No featured vehicles at the moment</p>
            </Card>
          )}

          <div className="mt-12 text-center">
            <Button asChild variant="outline" size="lg">
              <Link href="/inventory">
                View All Vehicles
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      {testimonials.length > 0 && (
        <section className="border-t bg-muted/40 py-16">
          <div className="container mx-auto px-4">
            <div className="mb-12 text-center">
              <h2 className="mb-4 text-3xl font-bold">What Our Customers Say</h2>
              <p className="text-muted-foreground">Don't just take our word for it</p>
            </div>

            <div className="grid gap-8 md:grid-cols-3">
              {testimonials.map((testimonial) => (
                <Card key={testimonial.id}>
                  <CardContent className="p-6">
                    <div className="mb-4 flex gap-1">
                      {Array.from({ length: testimonial.rating }).map((_, i) => (
                        <span key={i} className="text-yellow-500">
                          ★
                        </span>
                      ))}
                    </div>
                    <p className="mb-4 text-sm">{testimonial.content}</p>
                    <div>
                      <p className="font-semibold">{testimonial.name}</p>
                      {testimonial.role && (
                        <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA Section */}
      <section className="border-t py-16">
        <div className="container mx-auto px-4">
          <Card className="bg-primary text-primary-foreground">
            <CardContent className="p-12 text-center">
              <h2 className="mb-4 text-3xl font-bold">Ready to Find Your Perfect Car?</h2>
              <p className="mb-8 text-lg opacity-90">
                Start your journey today. Browse our inventory or get in touch with our team.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Button asChild size="lg" variant="secondary">
                  <Link href="/inventory">Browse Inventory</Link>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="bg-transparent text-primary-foreground hover:bg-primary-foreground/10"
                >
                  <Link href="/contact">Contact Us</Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}
