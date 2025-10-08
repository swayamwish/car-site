# Ganesh Motors - Car Dealer Website

A production-ready car dealer website with admin-only CMS for managing inventory, leads, and content.

## Features

- **Public Site**
  - Modern, responsive design
  - Advanced vehicle search and filtering
  - Vehicle comparison tool
  - Detailed vehicle pages with galleries
  - Lead and test drive booking forms
  - SEO optimized with JSON-LD structured data

- **Admin Dashboard** (Protected)
  - Complete vehicle inventory management
  - Photo upload and management (local storage)
  - Lead tracking and management
  - User management with role-based access control
  - Testimonials management
  - First-time setup wizard for creating admin account

## Tech Stack

- **Framework**: Next.js 14+ (App Router)
- **Language**: TypeScript
- **UI**: Tailwind CSS, shadcn/ui, Framer Motion
- **Database**: PostgreSQL with Prisma ORM
- **Authentication**: NextAuth.js with role-based access
- **File Uploads**: Cloudinary
- **Email**: Resend
- **Testing**: Vitest, React Testing Library, Playwright
- **Deployment**: Vercel-ready

## Getting Started

### Prerequisites

- Node.js 18+ and pnpm
- PostgreSQL database
- Cloudinary account
- Resend account (for emails)

### Installation

1. Clone the repository:

```bash
git clone <repository-url>
cd car-dealer-website
```

2. Install dependencies:

```bash
pnpm install
```

3. Set up environment variables:

```bash
cp .env.example .env.local
```

Edit `.env.local` with your credentials:

```env
# Database
DATABASE_URL="postgresql://USER:PASSWORD@HOST:5432/DB?schema=public"

# NextAuth
NEXTAUTH_SECRET="your-secret-key-here"
NEXTAUTH_URL="http://localhost:3000"

# Resend (Email) - Optional
RESEND_API_KEY="re_your_resend_api_key"

# Site Configuration
SITE_ADMIN_EMAIL="admin@example.com"
SITE_NAME="Ganesh Motors - Premium Car Dealer"
SITE_URL="http://localhost:3000"
```

4. Set up the database:

```bash
pnpm db:migrate
pnpm db:seed
```

5. Run the development server:

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Admin Access

On first run, visit [http://localhost:3000/setup](http://localhost:3000/setup) to create your admin account.

The setup wizard will guide you through creating your first admin user with:

- Custom name
- Custom email
- Strong password (minimum 8 characters with uppercase, lowercase, number, and special character)

After setup, you can access the admin dashboard at [http://localhost:3000/admin](http://localhost:3000/admin).

## Project Structure

```
├── app/                    # Next.js app directory
│   ├── (marketing)/       # Public pages
│   ├── admin/             # Admin dashboard
│   ├── api/               # API routes
│   └── car/[slug]/        # Vehicle detail pages
├── components/            # React components
│   ├── ui/               # shadcn/ui components
│   └── ...               # Custom components
├── lib/                   # Utility functions
│   ├── auth.ts           # NextAuth configuration
│   ├── db.ts             # Prisma client
│   ├── validators.ts     # Zod schemas
│   └── ...
├── prisma/               # Database schema and migrations
├── public/               # Static assets
├── styles/               # Global styles
└── tests/                # Test files
```

## Available Scripts

- `pnpm dev` - Start development server
- `pnpm build` - Build for production
- `pnpm start` - Start production server
- `pnpm lint` - Run ESLint
- `pnpm format` - Format code with Prettier
- `pnpm type-check` - Run TypeScript type checking
- `pnpm test` - Run unit tests
- `pnpm test:e2e` - Run end-to-end tests
- `pnpm db:generate` - Generate Prisma client
- `pnpm db:migrate` - Run database migrations
- `pnpm db:seed` - Seed database with sample data
- `pnpm db:studio` - Open Prisma Studio

## Database Schema

The application uses the following main models:

- `User` - User accounts with role-based access (ADMIN/USER)
- `Car` - Vehicle inventory with full specifications
- `Photo` - Vehicle photos (stored locally in public/uploads/)
- `Feature` - Vehicle features (many-to-many with Car)
- `Lead` - Customer inquiries and test drive requests
- `Testimonial` - Customer reviews
- `RateLimit` - IP-based rate limiting

## Features in Detail

### Vehicle Management

Admins can:

- Add/edit vehicles with detailed specifications
- Upload and manage multiple photos per vehicle
- Set cover photos and reorder images
- Assign features to vehicles
- Mark vehicles as featured
- Publish/unpublish vehicles

### Lead Management

- Capture customer inquiries and test drive requests
- Rate limiting to prevent spam (5 submissions per hour per IP)
- Automatic email notifications to admin and customers
- Track lead status (New, In Progress, Closed)

### SEO

- Dynamic metadata for all pages
- JSON-LD structured data for vehicles
- Automatic sitemap generation
- Robots.txt configuration
- OpenGraph images for social sharing

### Security

- Role-based access control (RBAC)
- Protected admin routes via middleware
- Server-side validation with Zod
- CSRF protection via NextAuth
- Rate limiting on lead submissions
- Secure session cookies

## Deployment

### Vercel (Recommended)

1. Push your code to a Git repository
2. Import the project in Vercel
3. Add environment variables in Vercel dashboard
4. Deploy

### Other Platforms

The application is a standard Next.js app and can be deployed to any platform supporting Node.js:

1. Build the application: `pnpm build`
2. Set up environment variables
3. Run database migrations: `pnpm db:migrate`
4. Start the server: `pnpm start`

## Environment Variables

See `.env.example` for all required environment variables.

### Required for Production

- `DATABASE_URL` - PostgreSQL connection string
- `NEXTAUTH_SECRET` - Random secret for NextAuth
- `NEXTAUTH_URL` - Your production URL
- `CLOUDINARY_*` - Cloudinary credentials
- `RESEND_API_KEY` - Resend API key
- `SITE_ADMIN_EMAIL` - Email for notifications

## Testing

Run tests with:

```bash
# Unit tests
pnpm test

# E2E tests
pnpm test:e2e
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Run tests and linting
5. Submit a pull request

## License

MIT License - feel free to use this project for your own purposes.

## Support

For issues and questions, please open an issue on GitHub.
