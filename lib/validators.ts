import { z } from "zod";

// Auth schemas
export const loginSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

export const registerSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  password: z
    .string()
    .min(8, "Password must be at least 8 characters")
    .regex(/[A-Z]/, "Password must contain at least one uppercase letter")
    .regex(/[a-z]/, "Password must contain at least one lowercase letter")
    .regex(/[0-9]/, "Password must contain at least one number"),
});

// Car schemas
export const carSchema = z.object({
  make: z.string().min(1, "Make is required"),
  model: z.string().min(1, "Model is required"),
  trim: z.string().optional(),
  year: z
    .number()
    .min(1990)
    .max(new Date().getFullYear() + 1),
  bodyType: z.string().min(1, "Body type is required"),
  fuelType: z.string().min(1, "Fuel type is required"),
  transmission: z.string().min(1, "Transmission is required"),
  drivetrain: z.string().optional(),
  color: z.string().min(1, "Color is required"),
  mileage: z.number().min(0, "Mileage must be positive"),
  vin: z.string().optional(),
  owners: z.number().min(1).optional(),
  registrationNo: z.string().optional(),
  location: z.string().min(1, "Location is required"),
  condition: z.enum(["New", "Used"]),
  description: z.string().optional(),
  price: z.number().min(0, "Price must be positive"),
  discountedPrice: z.number().min(0).optional().nullable(),
  featured: z.boolean().default(false),
  status: z.enum(["DRAFT", "PUBLISHED"]).default("DRAFT"),
});

export const carUpdateSchema = carSchema.partial().extend({
  id: z.string(),
});

// Lead schemas
export const leadSchema = z.object({
  carId: z.string().optional(),
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  phone: z
    .string()
    .min(10, "Phone number must be at least 10 digits")
    .regex(/^[0-9+\s-()]+$/, "Invalid phone number format"),
  message: z.string().optional(),
  preferredAt: z.string().optional(),
});

export const leadStatusSchema = z.object({
  id: z.string(),
  status: z.enum(["NEW", "IN_PROGRESS", "CLOSED"]),
});

// Filter schemas
export const inventoryFilterSchema = z.object({
  page: z.number().min(1).default(1),
  pageSize: z.number().min(1).max(50).default(12),
  make: z.string().optional(),
  model: z.string().optional(),
  minYear: z.number().min(1990).optional(),
  maxYear: z
    .number()
    .max(new Date().getFullYear() + 1)
    .optional(),
  minPrice: z.number().min(0).optional(),
  maxPrice: z.number().optional(),
  bodyType: z.string().optional(),
  fuelType: z.string().optional(),
  transmission: z.string().optional(),
  minMileage: z.number().min(0).optional(),
  maxMileage: z.number().optional(),
  color: z.string().optional(),
  location: z.string().optional(),
  condition: z.string().optional(),
  features: z.array(z.string()).optional(),
  sort: z
    .enum([
      "newest",
      "price_asc",
      "price_desc",
      "year_asc",
      "year_desc",
      "mileage_asc",
      "mileage_desc",
    ])
    .default("newest"),
  search: z.string().optional(),
});

export type InventoryFilters = z.infer<typeof inventoryFilterSchema>;

// Photo schemas
export const photoSchema = z.object({
  publicId: z.string(),
  url: z.string().url(),
  width: z.number().optional(),
  height: z.number().optional(),
  isCover: z.boolean().default(false),
  position: z.number().default(0),
});

export const photoUploadSchema = z.object({
  carId: z.string(),
  photos: z.array(photoSchema),
});

// Testimonial schemas
export const testimonialSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  role: z.string().optional(),
  content: z.string().min(10, "Content must be at least 10 characters"),
  rating: z.number().min(1).max(5).default(5),
  image: z.string().optional(),
  featured: z.boolean().default(false),
});

// User management schemas
export const userCreateSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  password: z.string().min(8),
  role: z.enum(["ADMIN", "USER"]).default("USER"),
});

export const userUpdateSchema = z.object({
  id: z.string(),
  name: z.string().min(2).optional(),
  email: z.string().email().optional(),
  role: z.enum(["ADMIN", "USER"]).optional(),
});

export const passwordResetSchema = z.object({
  userId: z.string(),
  newPassword: z.string().min(8),
});

export type LoginInput = z.infer<typeof loginSchema>;
export type RegisterInput = z.infer<typeof registerSchema>;
export type CarInput = z.infer<typeof carSchema>;
export type CarUpdateInput = z.infer<typeof carUpdateSchema>;
export type LeadInput = z.infer<typeof leadSchema>;
export type TestimonialInput = z.infer<typeof testimonialSchema>;
export type UserCreateInput = z.infer<typeof userCreateSchema>;
export type UserUpdateInput = z.infer<typeof userUpdateSchema>;
