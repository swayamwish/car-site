import { Prisma } from "@prisma/client";
import { InventoryFilters } from "./validators";

export function buildCarQuery(filters: InventoryFilters) {
  const where: Prisma.CarWhereInput = {
    status: "PUBLISHED",
  };

  // Search across make, model, and description
  if (filters.search) {
    where.OR = [
      { make: { contains: filters.search, mode: "insensitive" } },
      { model: { contains: filters.search, mode: "insensitive" } },
      { description: { contains: filters.search, mode: "insensitive" } },
    ];
  }

  if (filters.make) {
    where.make = { equals: filters.make, mode: "insensitive" };
  }

  if (filters.model) {
    where.model = { equals: filters.model, mode: "insensitive" };
  }

  if (filters.minYear || filters.maxYear) {
    where.year = {};
    if (filters.minYear) where.year.gte = filters.minYear;
    if (filters.maxYear) where.year.lte = filters.maxYear;
  }

  if (filters.minPrice || filters.maxPrice) {
    where.price = {};
    if (filters.minPrice) where.price.gte = filters.minPrice;
    if (filters.maxPrice) where.price.lte = filters.maxPrice;
  }

  if (filters.bodyType) {
    where.bodyType = { equals: filters.bodyType, mode: "insensitive" };
  }

  if (filters.fuelType) {
    where.fuelType = { equals: filters.fuelType, mode: "insensitive" };
  }

  if (filters.transmission) {
    where.transmission = { equals: filters.transmission, mode: "insensitive" };
  }

  if (filters.minMileage || filters.maxMileage) {
    where.mileage = {};
    if (filters.minMileage) where.mileage.gte = filters.minMileage;
    if (filters.maxMileage) where.mileage.lte = filters.maxMileage;
  }

  if (filters.color) {
    where.color = { equals: filters.color, mode: "insensitive" };
  }

  if (filters.location) {
    where.location = { equals: filters.location, mode: "insensitive" };
  }

  if (filters.condition) {
    where.condition = { equals: filters.condition, mode: "insensitive" };
  }

  if (filters.features && filters.features.length > 0) {
    where.features = {
      some: {
        name: { in: filters.features },
      },
    };
  }

  // Build orderBy
  let orderBy: Prisma.CarOrderByWithRelationInput = { createdAt: "desc" };

  switch (filters.sort) {
    case "price_asc":
      orderBy = { price: "asc" };
      break;
    case "price_desc":
      orderBy = { price: "desc" };
      break;
    case "year_asc":
      orderBy = { year: "asc" };
      break;
    case "year_desc":
      orderBy = { year: "desc" };
      break;
    case "mileage_asc":
      orderBy = { mileage: "asc" };
      break;
    case "mileage_desc":
      orderBy = { mileage: "desc" };
      break;
    case "newest":
    default:
      orderBy = { createdAt: "desc" };
  }

  return { where, orderBy };
}

export async function getFilterOptions(prisma: any) {
  const [makes, bodyTypes, fuelTypes, transmissions, locations, colors] = await Promise.all([
    prisma.car.findMany({
      where: { status: "PUBLISHED" },
      select: { make: true },
      distinct: ["make"],
      orderBy: { make: "asc" },
    }),
    prisma.car.findMany({
      where: { status: "PUBLISHED" },
      select: { bodyType: true },
      distinct: ["bodyType"],
      orderBy: { bodyType: "asc" },
    }),
    prisma.car.findMany({
      where: { status: "PUBLISHED" },
      select: { fuelType: true },
      distinct: ["fuelType"],
      orderBy: { fuelType: "asc" },
    }),
    prisma.car.findMany({
      where: { status: "PUBLISHED" },
      select: { transmission: true },
      distinct: ["transmission"],
      orderBy: { transmission: "asc" },
    }),
    prisma.car.findMany({
      where: { status: "PUBLISHED" },
      select: { location: true },
      distinct: ["location"],
      orderBy: { location: "asc" },
    }),
    prisma.car.findMany({
      where: { status: "PUBLISHED" },
      select: { color: true },
      distinct: ["color"],
      orderBy: { color: "asc" },
    }),
  ]);

  return {
    makes: makes.map((m) => m.make),
    bodyTypes: bodyTypes.map((b) => b.bodyType),
    fuelTypes: fuelTypes.map((f) => f.fuelType),
    transmissions: transmissions.map((t) => t.transmission),
    locations: locations.map((l) => l.location),
    colors: colors.map((c) => c.color),
  };
}
