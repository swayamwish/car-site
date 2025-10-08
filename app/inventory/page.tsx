import { Suspense } from "react";
import { prisma } from "@/lib/db";
import { buildCarQuery, getFilterOptions } from "@/lib/filter";
import { inventoryFilterSchema } from "@/lib/validators";
import { CarCard } from "@/components/CarCard";
import { CarFilters } from "@/components/CarFilters";
import { Pagination } from "@/components/Pagination";
import { Card } from "@/components/ui/card";
import { generateMetadata as genMeta } from "@/lib/seo";

export const metadata = genMeta({
  title: "Vehicle Inventory",
  description:
    "Browse our complete inventory of quality vehicles. Filter by make, model, price, and more.",
  path: "/inventory",
});

interface SearchParams {
  page?: string;
  pageSize?: string;
  make?: string;
  model?: string;
  minYear?: string;
  maxYear?: string;
  minPrice?: string;
  maxPrice?: string;
  bodyType?: string;
  fuelType?: string;
  transmission?: string;
  location?: string;
  condition?: string;
  sort?: string;
  search?: string;
}

export default async function InventoryPage({ searchParams }: { searchParams: SearchParams }) {
  // Parse and validate filters
  const filters = inventoryFilterSchema.parse({
    page: parseInt(searchParams.page || "1"),
    pageSize: parseInt(searchParams.pageSize || "12"),
    make: searchParams.make,
    model: searchParams.model,
    minYear: searchParams.minYear ? parseInt(searchParams.minYear) : undefined,
    maxYear: searchParams.maxYear ? parseInt(searchParams.maxYear) : undefined,
    minPrice: searchParams.minPrice ? parseInt(searchParams.minPrice) : undefined,
    maxPrice: searchParams.maxPrice ? parseInt(searchParams.maxPrice) : undefined,
    bodyType: searchParams.bodyType,
    fuelType: searchParams.fuelType,
    transmission: searchParams.transmission,
    location: searchParams.location,
    condition: searchParams.condition,
    sort: searchParams.sort || "newest",
    search: searchParams.search,
  });

  // Build query
  const { where, orderBy } = buildCarQuery(filters);

  // Fetch data
  const [cars, total, filterOptions] = await Promise.all([
    prisma.car.findMany({
      where,
      orderBy,
      include: {
        photos: {
          orderBy: { position: "asc" },
        },
      },
      skip: (filters.page - 1) * filters.pageSize,
      take: filters.pageSize,
    }),
    prisma.car.count({ where }),
    getFilterOptions(prisma),
  ]);

  const totalPages = Math.ceil(total / filters.pageSize);

  const buildUrl = (page: number) => {
    const params = new URLSearchParams();
    params.set("page", page.toString());
    if (filters.pageSize !== 12) params.set("pageSize", filters.pageSize.toString());
    if (filters.make) params.set("make", filters.make);
    if (filters.model) params.set("model", filters.model);
    if (filters.minYear) params.set("minYear", filters.minYear.toString());
    if (filters.maxYear) params.set("maxYear", filters.maxYear.toString());
    if (filters.minPrice) params.set("minPrice", filters.minPrice.toString());
    if (filters.maxPrice) params.set("maxPrice", filters.maxPrice.toString());
    if (filters.bodyType) params.set("bodyType", filters.bodyType);
    if (filters.fuelType) params.set("fuelType", filters.fuelType);
    if (filters.transmission) params.set("transmission", filters.transmission);
    if (filters.location) params.set("location", filters.location);
    if (filters.condition) params.set("condition", filters.condition);
    if (filters.sort !== "newest") params.set("sort", filters.sort);
    if (filters.search) params.set("search", filters.search);
    return `/inventory?${params.toString()}`;
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="mb-2 text-3xl font-bold">Vehicle Inventory</h1>
        <p className="text-muted-foreground">
          {total} {total === 1 ? "vehicle" : "vehicles"} found
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-[300px_1fr]">
        {/* Filters Sidebar */}
        <aside>
          <CarFilters options={filterOptions} />
        </aside>

        {/* Results */}
        <div>
          {cars.length > 0 ? (
            <>
              <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
                {cars.map((car) => (
                  <CarCard key={car.id} car={car} />
                ))}
              </div>

              {totalPages > 1 && (
                <div className="mt-12">
                  <Pagination
                    currentPage={filters.page}
                    totalPages={totalPages}
                    buildUrl={buildUrl}
                  />
                </div>
              )}
            </>
          ) : (
            <Card className="p-12 text-center">
              <p className="text-lg text-muted-foreground">
                No vehicles found matching your criteria
              </p>
              <p className="mt-2 text-sm text-muted-foreground">Try adjusting your filters</p>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
