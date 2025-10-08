import { Card, CardContent } from "@/components/ui/card";
import { generateMetadata as genMeta } from "@/lib/seo";
import { Award, Users, Heart, Target } from "lucide-react";

export const metadata = genMeta({
  title: "About Us",
  description: "Learn about Ganesh Motors - your trusted partner in finding the perfect vehicle.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <div className="container mx-auto px-4 py-16">
      <div className="mx-auto max-w-4xl">
        <div className="mb-12 text-center">
          <h1 className="mb-4 text-4xl font-bold">About Ganesh Motors</h1>
          <p className="text-lg text-muted-foreground">
            Your trusted partner in finding the perfect vehicle
          </p>
        </div>

        <div className="prose prose-lg mx-auto mb-16">
          <p>
            At Ganesh Motors, we've been helping customers find their dream vehicles for over a
            decade. Our commitment to quality, transparency, and customer satisfaction has made us
            one of the most trusted names in the automotive industry.
          </p>
          <p>
            We carefully inspect every vehicle in our inventory to ensure it meets our high
            standards. Whether you're looking for a reliable family car, a fuel-efficient commuter,
            or a luxury SUV, we have something for everyone.
          </p>
        </div>

        <div className="mb-16 grid gap-8 md:grid-cols-2">
          <Card>
            <CardContent className="flex flex-col items-center p-8 text-center">
              <div className="mb-4 rounded-full bg-primary/10 p-4">
                <Award className="h-8 w-8 text-primary" />
              </div>
              <h3 className="mb-2 text-xl font-semibold">Quality Assured</h3>
              <p className="text-muted-foreground">
                Every vehicle undergoes rigorous inspection before being added to our inventory
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="flex flex-col items-center p-8 text-center">
              <div className="mb-4 rounded-full bg-primary/10 p-4">
                <Users className="h-8 w-8 text-primary" />
              </div>
              <h3 className="mb-2 text-xl font-semibold">Expert Team</h3>
              <p className="text-muted-foreground">
                Our experienced professionals are here to guide you through every step
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="flex flex-col items-center p-8 text-center">
              <div className="mb-4 rounded-full bg-primary/10 p-4">
                <Heart className="h-8 w-8 text-primary" />
              </div>
              <h3 className="mb-2 text-xl font-semibold">Customer First</h3>
              <p className="text-muted-foreground">
                Your satisfaction is our top priority, and we'll go above and beyond to help
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="flex flex-col items-center p-8 text-center">
              <div className="mb-4 rounded-full bg-primary/10 p-4">
                <Target className="h-8 w-8 text-primary" />
              </div>
              <h3 className="mb-2 text-xl font-semibold">Transparent Pricing</h3>
              <p className="text-muted-foreground">
                No hidden fees or surprises. What you see is what you get
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="rounded-2xl bg-primary p-8 text-primary-foreground md:p-12">
          <h2 className="mb-4 text-2xl font-bold">Our Mission</h2>
          <p className="text-lg opacity-90">
            To provide an exceptional car buying experience by offering quality vehicles,
            transparent pricing, and outstanding customer service. We believe everyone deserves to
            drive their dream car, and we're here to make that happen.
          </p>
        </div>
      </div>
    </div>
  );
}
