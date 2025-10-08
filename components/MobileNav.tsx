"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/ThemeToggle";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";

export function MobileNav() {
  const [open, setOpen] = useState(false);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon" className="md:hidden">
          <Menu className="h-6 w-6" />
          <span className="sr-only">Toggle menu</span>
        </Button>
      </SheetTrigger>
      <SheetContent side="right" className="w-[300px] sm:w-[400px]">
        <SheetHeader>
          <SheetTitle>Menu</SheetTitle>
        </SheetHeader>
        <nav className="mt-8 flex flex-col gap-4">
          <Link
            href="/"
            onClick={() => setOpen(false)}
            className="py-2 text-lg font-medium transition-colors hover:text-primary"
          >
            Home
          </Link>
          <Link
            href="/inventory"
            onClick={() => setOpen(false)}
            className="py-2 text-lg font-medium transition-colors hover:text-primary"
          >
            Inventory
          </Link>
          <Link
            href="/compare"
            onClick={() => setOpen(false)}
            className="py-2 text-lg font-medium transition-colors hover:text-primary"
          >
            Compare
          </Link>
          <Link
            href="/about"
            onClick={() => setOpen(false)}
            className="py-2 text-lg font-medium transition-colors hover:text-primary"
          >
            About
          </Link>
          <Link
            href="/contact"
            onClick={() => setOpen(false)}
            className="py-2 text-lg font-medium transition-colors hover:text-primary"
          >
            Contact
          </Link>
          <div className="border-t pt-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Theme</span>
              <ThemeToggle />
            </div>
          </div>
        </nav>
      </SheetContent>
    </Sheet>
  );
}
