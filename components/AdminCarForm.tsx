"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { carSchema, type CarInput } from "@/lib/validators";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/components/ui/use-toast";
import { PhotoUploader } from "@/components/PhotoUploader";
import { Loader2 } from "lucide-react";

interface AdminCarFormProps {
  car?: any;
  features: Array<{ id: string; name: string }>;
}

export function AdminCarForm({ car, features }: AdminCarFormProps) {
  const router = useRouter();
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [photos, setPhotos] = useState(car?.photos || []);
  const [selectedFeatures, setSelectedFeatures] = useState<string[]>(
    car?.features?.map((f: any) => f.id) || []
  );

  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
    watch,
  } = useForm<CarInput>({
    resolver: zodResolver(carSchema),
    defaultValues: car
      ? {
          make: car.make,
          model: car.model,
          trim: car.trim || "",
          year: car.year,
          bodyType: car.bodyType,
          fuelType: car.fuelType,
          transmission: car.transmission,
          drivetrain: car.drivetrain || "",
          color: car.color,
          mileage: car.mileage,
          vin: car.vin || "",
          owners: car.owners || 1,
          registrationNo: car.registrationNo || "",
          location: car.location,
          condition: car.condition,
          description: car.description || "",
          price: car.price,
          discountedPrice: car.discountedPrice,
          featured: car.featured,
          status: car.status,
        }
      : {
          featured: false,
          status: "DRAFT",
          condition: "Used",
          owners: 1,
        },
  });

  const onSubmit = async (data: CarInput) => {
    if (photos.length === 0) {
      toast({
        title: "Error",
        description: "Please upload at least one photo",
        variant: "destructive",
      });
      return;
    }

    setIsSubmitting(true);

    try {
      const payload = {
        ...data,
        photos,
        featureIds: selectedFeatures,
      };

      const url = car ? `/api/admin/cars/${car.id}` : "/api/admin/cars";
      const method = car ? "PUT" : "POST";

      const response = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Failed to save car");
      }

      toast({
        title: "Success",
        description: car ? "Car updated successfully" : "Car created successfully",
      });

      router.push("/admin/cars");
      router.refresh();
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const toggleFeature = (featureId: string) => {
    setSelectedFeatures((prev) =>
      prev.includes(featureId) ? prev.filter((id) => id !== featureId) : [...prev, featureId]
    );
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Basic Information</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-4 md:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="make">Make *</Label>
            <Input id="make" {...register("make")} />
            {errors.make && <p className="text-sm text-destructive">{errors.make.message}</p>}
          </div>

          <div className="space-y-2">
            <Label htmlFor="model">Model *</Label>
            <Input id="model" {...register("model")} />
            {errors.model && <p className="text-sm text-destructive">{errors.model.message}</p>}
          </div>

          <div className="space-y-2">
            <Label htmlFor="trim">Trim</Label>
            <Input id="trim" {...register("trim")} />
          </div>

          <div className="space-y-2">
            <Label htmlFor="year">Year *</Label>
            <Input id="year" type="number" {...register("year", { valueAsNumber: true })} />
            {errors.year && <p className="text-sm text-destructive">{errors.year.message}</p>}
          </div>

          <div className="space-y-2">
            <Label htmlFor="condition">Condition *</Label>
            <Select
              value={watch("condition")}
              onValueChange={(value) => setValue("condition", value as "New" | "Used")}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="New">New</SelectItem>
                <SelectItem value="Used">Used</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="bodyType">Body Type *</Label>
            <Input id="bodyType" {...register("bodyType")} placeholder="Sedan, SUV, Hatchback..." />
            {errors.bodyType && (
              <p className="text-sm text-destructive">{errors.bodyType.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="color">Color *</Label>
            <Input id="color" {...register("color")} />
            {errors.color && <p className="text-sm text-destructive">{errors.color.message}</p>}
          </div>

          <div className="space-y-2">
            <Label htmlFor="location">Location *</Label>
            <Input id="location" {...register("location")} />
            {errors.location && (
              <p className="text-sm text-destructive">{errors.location.message}</p>
            )}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Technical Specifications</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-4 md:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="fuelType">Fuel Type *</Label>
            <Input
              id="fuelType"
              {...register("fuelType")}
              placeholder="Petrol, Diesel, Electric..."
            />
            {errors.fuelType && (
              <p className="text-sm text-destructive">{errors.fuelType.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="transmission">Transmission *</Label>
            <Input
              id="transmission"
              {...register("transmission")}
              placeholder="Manual, Automatic..."
            />
            {errors.transmission && (
              <p className="text-sm text-destructive">{errors.transmission.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="drivetrain">Drivetrain</Label>
            <Input id="drivetrain" {...register("drivetrain")} placeholder="FWD, RWD, AWD..." />
          </div>

          <div className="space-y-2">
            <Label htmlFor="mileage">Mileage (km) *</Label>
            <Input id="mileage" type="number" {...register("mileage", { valueAsNumber: true })} />
            {errors.mileage && <p className="text-sm text-destructive">{errors.mileage.message}</p>}
          </div>

          <div className="space-y-2">
            <Label htmlFor="vin">VIN</Label>
            <Input id="vin" {...register("vin")} />
          </div>

          <div className="space-y-2">
            <Label htmlFor="registrationNo">Registration Number</Label>
            <Input id="registrationNo" {...register("registrationNo")} />
          </div>

          <div className="space-y-2">
            <Label htmlFor="owners">Previous Owners</Label>
            <Input id="owners" type="number" {...register("owners", { valueAsNumber: true })} />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Pricing</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-4 md:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="price">Price (₹) *</Label>
            <Input id="price" type="number" {...register("price", { valueAsNumber: true })} />
            {errors.price && <p className="text-sm text-destructive">{errors.price.message}</p>}
          </div>

          <div className="space-y-2">
            <Label htmlFor="discountedPrice">Discounted Price (₹)</Label>
            <Input
              id="discountedPrice"
              type="number"
              {...register("discountedPrice", {
                setValueAs: (v) => (v === "" ? null : Number(v)),
              })}
            />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Description</CardTitle>
        </CardHeader>
        <CardContent>
          <Textarea
            {...register("description")}
            rows={6}
            placeholder="Detailed description of the vehicle..."
          />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Photos</CardTitle>
          <CardDescription>
            Upload images of the vehicle. The first photo will be the cover image.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <PhotoUploader photos={photos} onChange={setPhotos} />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Features</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4">
            {features.map((feature) => (
              <div key={feature.id} className="flex items-center space-x-2">
                <Checkbox
                  id={feature.id}
                  checked={selectedFeatures.includes(feature.id)}
                  onCheckedChange={() => toggleFeature(feature.id)}
                />
                <Label htmlFor={feature.id} className="cursor-pointer font-normal">
                  {feature.name}
                </Label>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Publishing</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center space-x-2">
            <Checkbox id="featured" {...register("featured")} />
            <Label htmlFor="featured" className="cursor-pointer font-normal">
              Mark as Featured
            </Label>
          </div>

          <div className="space-y-2">
            <Label>Status</Label>
            <Select
              value={watch("status")}
              onValueChange={(value) => setValue("status", value as "DRAFT" | "PUBLISHED")}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="DRAFT">Draft</SelectItem>
                <SelectItem value="PUBLISHED">Published</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      <div className="flex gap-4">
        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
          {car ? "Update Car" : "Create Car"}
        </Button>
        <Button type="button" variant="outline" onClick={() => router.back()}>
          Cancel
        </Button>
      </div>
    </form>
  );
}
