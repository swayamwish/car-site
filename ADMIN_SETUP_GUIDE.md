# Admin Setup Guide

## Overview

The admin panel now uses a **setup wizard** instead of hardcoded credentials. This provides better security and allows you to create your own admin account on first run.

## First-Time Setup

### 1. Complete Database Setup

Before running the setup wizard, ensure your database is properly configured:

```bash
# Run migrations
npm run db:migrate

# Seed the database (this will NOT create an admin user anymore)
npm run db:seed
```

### 2. Start the Development Server

```bash
npm run dev
```

### 3. Access the Setup Wizard

Visit **http://localhost:3000/setup** in your browser.

The setup wizard will:

- Check if an admin account already exists
- If yes, redirect you to the login page
- If no, show the setup form

### 4. Create Your Admin Account

Fill in the setup form with:

- **Full Name**: Your full name (e.g., "John Doe")
- **Email**: Your admin email address (e.g., "admin@mycompany.com")
- **Password**: A strong password with:
  - Minimum 8 characters
  - At least one uppercase letter
  - At least one lowercase letter
  - At least one number
  - At least one special character (@, $, !, %, \*, ?, &, #)
- **Confirm Password**: Re-enter your password

### 5. Login

After successful setup, you'll be redirected to the login page at **http://localhost:3000/login**.

Use the credentials you just created to access the admin dashboard.

## Security Features

### Password Requirements

The system enforces strong password requirements:

- Minimum 8 characters
- Must contain uppercase letters (A-Z)
- Must contain lowercase letters (a-z)
- Must contain numbers (0-9)
- Must contain special characters (@$!%\*?&#)

### Setup Protection

- The setup page is only accessible when **no admin user exists**
- Once an admin is created, the setup page automatically redirects to login
- Multiple admins cannot be created through the setup wizard (only the first one)
- Additional admins can be created through the admin dashboard

## Automatic Redirects

The system includes smart redirects:

1. **Login Page** (`/login`):
   - Checks if setup is complete
   - If no admin exists → redirects to `/setup`
   - If admin exists → shows login form

2. **Setup Page** (`/setup`):
   - Checks if admin exists
   - If admin exists → redirects to `/login`
   - If no admin → shows setup form

3. **Admin Dashboard** (`/admin/*`):
   - Requires authentication
   - Requires ADMIN role
   - Unauthenticated users → redirected to `/login`

## Creating Additional Admins

After the first admin is created through the setup wizard, additional admin users can be created by:

1. Login as an existing admin
2. Navigate to **Admin Dashboard → Users**
3. Click "Create New User"
4. Set the role to "ADMIN"
5. Fill in the user details

## Troubleshooting

### "Setup already completed" error

This means an admin user already exists. If you want to reset:

1. Access your database
2. Delete all users with role="ADMIN"
3. Visit `/setup` again

Or use Prisma Studio:

```bash
npm run db:studio
```

### Cannot access admin dashboard

Make sure:

1. You've completed the setup wizard
2. You're using the correct email and password
3. Your account has ADMIN role

### Forgot password

Currently, password reset must be done manually through the database:

1. Generate a new password hash using bcrypt
2. Update the user's passwordHash in the database

Or delete the admin user and go through setup again.

## Technical Details

### Files Modified

1. **app/setup/page.tsx**: Setup wizard UI
2. **app/api/setup/status/route.ts**: API to check if setup is complete
3. **app/api/setup/create-admin/route.ts**: API to create first admin
4. **middleware.ts**: Updated to allow setup routes
5. **app/login/page.tsx**: Auto-redirect to setup if needed
6. **prisma/seed.ts**: Removed hardcoded admin creation

### Database Changes

No schema changes were required. The system uses the existing User model with the ADMIN role.

### Security Considerations

- Setup routes are public (not behind authentication)
- Setup API validates that no admin exists before creating one
- Password validation is enforced both client-side and server-side
- Passwords are hashed using bcrypt before storage
- JWT tokens are used for session management

## Production Deployment

For production:

1. Deploy your application to your hosting provider
2. Ensure DATABASE_URL is set correctly
3. Run migrations: `npm run db:migrate`
4. Run seed (optional for sample data): `npm run db:seed`
5. Visit `https://yourdomain.com/setup` to create your admin account
6. After setup, the setup route remains accessible but will redirect to login if an admin exists

### Recommended: Disable Setup in Production (Optional)

For extra security in production, you can disable the setup route after creating your admin:

1. Comment out the setup route in `middleware.ts`
2. Or add an environment variable check to the setup page

This prevents unauthorized access attempts to the setup wizard.
