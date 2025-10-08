"use client";

import { useEffect, useState } from "react";
import { StatCard } from "@/components/StatCard";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DataTable } from "@/components/DataTable";
import { Badge } from "@/components/ui/badge";
import { formatDateTime } from "@/lib/utils";
import { Car, Mail, TrendingUp, Eye } from "lucide-react";

export default function AdminDashboard() {
  const [stats, setStats] = useState({
    totalCars: 0,
    publishedCars: 0,
    draftCars: 0,
    totalLeads: 0,
    recentLeads: 0,
    newLeads: [] as any[],
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/admin/dashboard")
      .then((res) => res.json())
      .then((data) => {
        setStats(data);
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

  const { totalCars, publishedCars, draftCars, totalLeads, recentLeads, newLeads } = stats;

  return (
    <div className="space-y-8">
      <div>
        <h1 className="mb-2 text-3xl font-bold">Dashboard</h1>
        <p className="text-muted-foreground">Welcome back! Here's what's happening.</p>
      </div>

      {/* Stats */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Total Cars"
          value={totalCars}
          description={`${publishedCars} published, ${draftCars} draft`}
          icon={Car}
        />
        <StatCard
          title="Published Cars"
          value={publishedCars}
          description="Live on website"
          icon={Eye}
        />
        <StatCard title="Total Leads" value={totalLeads} description="All time" icon={Mail} />
        <StatCard
          title="Recent Leads"
          value={recentLeads}
          description="Last 7 days"
          icon={TrendingUp}
        />
      </div>

      {/* Recent Leads */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Leads</CardTitle>
        </CardHeader>
        <CardContent>
          {newLeads.length > 0 ? (
            <DataTable
              data={newLeads}
              columns={[
                {
                  header: "Name",
                  accessor: (lead) => lead.name,
                },
                {
                  header: "Email",
                  accessor: (lead) => lead.email,
                },
                {
                  header: "Phone",
                  accessor: (lead) => lead.phone,
                },
                {
                  header: "Vehicle",
                  accessor: (lead) =>
                    lead.car
                      ? `${lead.car.year} ${lead.car.make} ${lead.car.model}`
                      : "General Inquiry",
                },
                {
                  header: "Status",
                  accessor: (lead) => (
                    <Badge variant={lead.status === "NEW" ? "default" : "secondary"}>
                      {lead.status}
                    </Badge>
                  ),
                },
                {
                  header: "Date",
                  accessor: (lead) => formatDateTime(lead.createdAt),
                },
              ]}
              emptyMessage="No new leads"
            />
          ) : (
            <p className="py-8 text-center text-muted-foreground">No new leads at the moment</p>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
