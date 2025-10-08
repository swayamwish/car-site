"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { leadSchema, type LeadInput } from "@/lib/validators";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/components/ui/use-toast";
import { Loader2 } from "lucide-react";

interface LeadFormProps {
  carId?: string;
  carTitle?: string;
  isTestDrive?: boolean;
}

export function LeadForm({ carId, carTitle, isTestDrive = false }: LeadFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<LeadInput>({
    resolver: zodResolver(leadSchema),
    defaultValues: {
      carId,
    },
  });

  const onSubmit = async (data: LeadInput) => {
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Failed to submit");
      }

      toast({
        title: "Success!",
        description: isTestDrive
          ? "Your test drive request has been submitted. We'll contact you shortly."
          : "Your inquiry has been submitted. We'll get back to you soon.",
      });

      reset();
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message || "Something went wrong. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Card id="contact">
      <CardHeader>
        <CardTitle>{isTestDrive ? "Book a Test Drive" : "Contact Us"}</CardTitle>
        <CardDescription>
          {isTestDrive
            ? "Fill out the form below to schedule a test drive"
            : "Interested in this vehicle? Get in touch with us"}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name">Full Name *</Label>
            <Input id="name" {...register("name")} placeholder="John Doe" disabled={isSubmitting} />
            {errors.name && <p className="text-sm text-destructive">{errors.name.message}</p>}
          </div>

          <div className="space-y-2">
            <Label htmlFor="email">Email *</Label>
            <Input
              id="email"
              type="email"
              {...register("email")}
              placeholder="john@example.com"
              disabled={isSubmitting}
            />
            {errors.email && <p className="text-sm text-destructive">{errors.email.message}</p>}
          </div>

          <div className="space-y-2">
            <Label htmlFor="phone">Phone Number *</Label>
            <Input
              id="phone"
              type="tel"
              {...register("phone")}
              placeholder="+91 98765 43210"
              disabled={isSubmitting}
            />
            {errors.phone && <p className="text-sm text-destructive">{errors.phone.message}</p>}
          </div>

          {isTestDrive && (
            <div className="space-y-2">
              <Label htmlFor="preferredAt">Preferred Date & Time</Label>
              <Input
                id="preferredAt"
                type="datetime-local"
                {...register("preferredAt")}
                disabled={isSubmitting}
              />
              {errors.preferredAt && (
                <p className="text-sm text-destructive">{errors.preferredAt.message}</p>
              )}
            </div>
          )}

          <div className="space-y-2">
            <Label htmlFor="message">Message (Optional)</Label>
            <Textarea
              id="message"
              {...register("message")}
              placeholder="Any specific questions or requirements..."
              rows={4}
              disabled={isSubmitting}
            />
            {errors.message && <p className="text-sm text-destructive">{errors.message.message}</p>}
          </div>

          <Button type="submit" className="w-full" disabled={isSubmitting}>
            {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            {isTestDrive ? "Book Test Drive" : "Send Inquiry"}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
