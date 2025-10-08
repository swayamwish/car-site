import { redirect } from "next/navigation";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import Link from "next/link";
import { Car, LayoutDashboard, CarFront, Mail, MessageSquare, Users, LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/ThemeToggle";
import { AdminMobileNav } from "@/components/AdminMobileNav";

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const session = await getServerSession(authOptions);

  if (!session || session.user.role !== "ADMIN") {
    redirect("/login");
  }

  return (
    <div className="flex min-h-screen">
      {/* Sidebar - Hidden on mobile */}
      <aside className="hidden w-64 border-r bg-muted/40 md:block">
        <div className="flex h-full flex-col">
          <div className="border-b p-6">
            <Link href="/admin" className="flex items-center gap-2 text-xl font-bold">
              <Car className="h-6 w-6" />
              Ganesh Motors Admin
            </Link>
          </div>

          <nav className="flex-1 space-y-1 p-4">
            <Link
              href="/admin"
              className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors hover:bg-accent"
            >
              <LayoutDashboard className="h-4 w-4" />
              Dashboard
            </Link>
            <Link
              href="/admin/cars"
              className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors hover:bg-accent"
            >
              <CarFront className="h-4 w-4" />
              Cars
            </Link>
            <Link
              href="/admin/leads"
              className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors hover:bg-accent"
            >
              <Mail className="h-4 w-4" />
              Leads
            </Link>
            <Link
              href="/admin/testimonials"
              className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors hover:bg-accent"
            >
              <MessageSquare className="h-4 w-4" />
              Testimonials
            </Link>
            <Link
              href="/admin/users"
              className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors hover:bg-accent"
            >
              <Users className="h-4 w-4" />
              Users
            </Link>
          </nav>

          <div className="border-t p-4">
            <div className="mb-2 text-sm">
              <p className="font-medium">{session.user.name}</p>
              <p className="text-xs text-muted-foreground">{session.user.email}</p>
            </div>
            <form action="/api/auth/signout" method="post">
              <Button variant="outline" size="sm" className="w-full" type="submit">
                <LogOut className="mr-2 h-4 w-4" />
                Sign Out
              </Button>
            </form>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1">
        <header className="border-b bg-background">
          <div className="flex h-16 items-center justify-between px-4 md:px-6">
            <div className="flex items-center gap-2">
              <AdminMobileNav />
              <Button asChild variant="ghost" size="sm" className="hidden sm:inline-flex">
                <Link href="/">← Back to Website</Link>
              </Button>
            </div>
            <div className="flex items-center gap-2">
              <div className="hidden text-sm sm:block">
                <p className="font-medium">{session.user.name}</p>
              </div>
              <ThemeToggle />
            </div>
          </div>
        </header>
        <main className="p-4 md:p-6">{children}</main>
      </div>
    </div>
  );
}
