import { Metadata } from "next";

const SITE_NAME = process.env.SITE_NAME || "Ganesh Motors - Premium Car Dealer";
const SITE_URL = process.env.SITE_URL || "http://localhost:3000";

export function generateMetadata({
  title,
  description,
  image,
  path = "",
}: {
  title: string;
  description: string;
  image?: string;
  path?: string;
}): Metadata {
  const url = `${SITE_URL}${path}`;
  const ogImage = image || `${SITE_URL}/og/default.jpg`;

  return {
    title: `${title} | ${SITE_NAME}`,
    description,
    openGraph: {
      title,
      description,
      url,
      siteName: SITE_NAME,
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
        },
      ],
      locale: "en_IN",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage],
    },
    alternates: {
      canonical: url,
    },
  };
}

export function generateVehicleSchema(car: {
  make: string;
  model: string;
  year: number;
  price: number;
  discountedPrice?: number | null;
  mileage: number;
  fuelType: string;
  transmission: string;
  color: string;
  vin?: string | null;
  description?: string | null;
  photos: Array<{ url: string; isCover: boolean }>;
  slug: string;
}) {
  const coverPhoto = car.photos.find((p) => p.isCover) || car.photos[0];

  return {
    "@context": "https://schema.org",
    "@type": "Vehicle",
    name: `${car.year} ${car.make} ${car.model}`,
    brand: {
      "@type": "Brand",
      name: car.make,
    },
    model: car.model,
    vehicleModelDate: car.year,
    price: car.discountedPrice || car.price,
    priceCurrency: "INR",
    mileageFromOdometer: {
      "@type": "QuantitativeValue",
      value: car.mileage,
      unitCode: "KMT",
    },
    fuelType: car.fuelType,
    vehicleTransmission: car.transmission,
    color: car.color,
    ...(car.vin && { vehicleIdentificationNumber: car.vin }),
    ...(car.description && { description: car.description }),
    ...(coverPhoto && { image: coverPhoto.url }),
    url: `${SITE_URL}/car/${car.slug}`,
    offers: {
      "@type": "Offer",
      price: car.discountedPrice || car.price,
      priceCurrency: "INR",
      availability: "https://schema.org/InStock",
    },
  };
}

export function generateBreadcrumbSchema(items: Array<{ name: string; url: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${SITE_URL}${item.url}`,
    })),
  };
}
