"use client";

import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-muted/40 px-4">
      <Card className="w-full max-w-md">
        <CardContent className="p-12 text-center">
          <h1 className="mb-4 text-6xl font-bold text-destructive">Error</h1>
          <h2 className="mb-2 text-2xl font-semibold">Something went wrong!</h2>
          <p className="mb-6 text-muted-foreground">
            We're sorry, but an unexpected error occurred.
          </p>
          <div className="flex justify-center gap-4">
            <Button onClick={() => reset()}>Try Again</Button>
            <Button asChild variant="outline">
              <a href="/">Go Home</a>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
