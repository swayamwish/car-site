"use client";

import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DataTable } from "@/components/DataTable";
import { Badge } from "@/components/ui/badge";
import { formatDateTime, truncate } from "@/lib/utils";

export default function AdminTestimonialsPage() {
  const [testimonials, setTestimonials] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/admin/testimonials-list")
      .then((res) => res.json())
      .then((data) => {
        setTestimonials(data.testimonials || []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center p-8">
        <p>Loading...</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Testimonials</h1>
        <p className="text-muted-foreground">Manage customer testimonials and reviews</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>All Testimonials ({testimonials.length})</CardTitle>
        </CardHeader>
        <CardContent>
          <DataTable
            data={testimonials}
            columns={[
              {
                header: "Name",
                accessor: (t) => t.name,
              },
              {
                header: "Role",
                accessor: (t) => t.role || "—",
              },
              {
                header: "Content",
                accessor: (t) => truncate(t.content, 100),
              },
              {
                header: "Rating",
                accessor: (t) => "⭐".repeat(t.rating),
              },
              {
                header: "Featured",
                accessor: (t) => (t.featured ? <Badge>Featured</Badge> : "—"),
              },
              {
                header: "Date",
                accessor: (t) => formatDateTime(t.createdAt),
              },
            ]}
            emptyMessage="No testimonials found"
          />
        </CardContent>
      </Card>
    </div>
  );
}
