# Quick Setup Guide

Follow these steps to get the car dealer website running locally:

## 1. Prerequisites

Install the following on your system:

- [Node.js](https://nodejs.org/) (v18 or higher)
- [pnpm](https://pnpm.io/) (run `npm install -g pnpm`)
- [PostgreSQL](https://www.postgresql.org/) database
- [Cloudinary account](https://cloudinary.com/) (free tier works)
- [Resend account](https://resend.com/) (free tier works)

## 2. Clone and Install

```bash
# Install dependencies
pnpm install
```

## 3. Configure Environment Variables

Create a `.env.local` file in the root directory:

```env
# Database - Replace with your PostgreSQL credentials
DATABASE_URL="postgresql://postgres:password@localhost:5432/car_dealer?schema=public"

# NextAuth - Generate a random secret
NEXTAUTH_SECRET="your-random-secret-here-use-openssl-rand-base64-32"
NEXTAUTH_URL="http://localhost:3000"

# Resend - Get from https://resend.com/api-keys
RESEND_API_KEY="re_your_key_here"

# Cloudinary - Get from https://cloudinary.com/console
CLOUDINARY_CLOUD_NAME="your_cloud_name"
CLOUDINARY_API_KEY="your_api_key"
CLOUDINARY_API_SECRET="your_api_secret"
NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME="your_cloud_name"
NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET="car_dealer"

# Site Configuration
SITE_ADMIN_EMAIL="your-email@example.com"
SITE_NAME="Ganesh Motors - Premium Car Dealer"
SITE_URL="http://localhost:3000"
```

### Cloudinary Upload Preset Setup

1. Go to Cloudinary Dashboard → Settings → Upload
2. Scroll to "Upload presets"
3. Click "Add upload preset"
4. Name it `car_dealer`
5. Set "Signing Mode" to "Unsigned"
6. Save

## 4. Database Setup

```bash
# Generate Prisma client
pnpm db:generate

# Run migrations
pnpm db:migrate

# Seed with sample data
pnpm db:seed
```

## 5. Start Development Server

```bash
pnpm dev
```

Visit [http://localhost:3000](http://localhost:3000)

## 6. Admin Access

Use these credentials to log in at [http://localhost:3000/login](http://localhost:3000/login):

- **Email**: `admin@site.test`
- **Password**: `Admin@1234`

## Troubleshooting

### Database Connection Issues

If you get database connection errors:

1. Make sure PostgreSQL is running
2. Verify your DATABASE_URL is correct
3. Check if the database exists: `createdb car_dealer`

### Cloudinary Upload Issues

1. Verify your cloud name and API credentials
2. Make sure the upload preset `car_dealer` exists and is unsigned
3. Check browser console for detailed error messages

### Email Not Sending

1. Verify your Resend API key is correct
2. In development, check your Resend dashboard for sent emails
3. Emails may go to spam - check spam folder

### Port Already in Use

If port 3000 is taken, use a different port:

```bash
PORT=3001 pnpm dev
```

## Next Steps

1. Customize the branding (colors, logo, content)
2. Add real vehicle inventory via admin dashboard
3. Configure production environment variables
4. Deploy to Vercel or your preferred platform

For detailed documentation, see [README.md](./README.md)
