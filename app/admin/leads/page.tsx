"use client";

import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DataTable } from "@/components/DataTable";
import { Badge } from "@/components/ui/badge";
import { formatDateTime } from "@/lib/utils";

export default function AdminLeadsPage() {
  const [leads, setLeads] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/admin/leads-list")
      .then((res) => res.json())
      .then((data) => {
        setLeads(data.leads || []);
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

  const stats = {
    total: leads.length,
    new: leads.filter((l) => l.status === "NEW").length,
    inProgress: leads.filter((l) => l.status === "IN_PROGRESS").length,
    closed: leads.filter((l) => l.status === "CLOSED").length,
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Leads</h1>
        <p className="text-muted-foreground">Manage customer inquiries and test drive requests</p>
      </div>

      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardContent className="pt-6">
            <div className="text-2xl font-bold">{stats.total}</div>
            <p className="text-xs text-muted-foreground">Total Leads</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="text-2xl font-bold text-blue-600">{stats.new}</div>
            <p className="text-xs text-muted-foreground">New</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="text-2xl font-bold text-yellow-600">{stats.inProgress}</div>
            <p className="text-xs text-muted-foreground">In Progress</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="text-2xl font-bold text-green-600">{stats.closed}</div>
            <p className="text-xs text-muted-foreground">Closed</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>All Leads</CardTitle>
        </CardHeader>
        <CardContent>
          <DataTable
            data={leads}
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
                accessor: (lead) => {
                  const variant =
                    lead.status === "NEW"
                      ? "default"
                      : lead.status === "IN_PROGRESS"
                        ? "secondary"
                        : "outline";
                  return <Badge variant={variant}>{lead.status.replace("_", " ")}</Badge>;
                },
              },
              {
                header: "Date",
                accessor: (lead) => formatDateTime(lead.createdAt),
              },
            ]}
            emptyMessage="No leads found"
          />
        </CardContent>
      </Card>
    </div>
  );
}
