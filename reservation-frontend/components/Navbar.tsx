"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Languages, LogOut } from "lucide-react";
import { useIsAdminUser } from "@/app/auth/AuthHooks";
import { AuthService } from "@/app/auth/AuthService";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const isAdmin = useIsAdminUser();

  if (pathname === "/auth") return null;

  function handleLogout() {
    AuthService.logout();
    router.push("/auth");
  }

  const navLink = (href: string, label: string) => (
    <Link
      href={href}
      className={cn(
        "text-sm font-semibold transition-colors",
        pathname === href || (href !== "/reservation" && pathname.startsWith(href))
          ? "text-[#172026]"
          : "text-[#6b6256] hover:text-[#172026]"
      )}
    >
      {label}
    </Link>
  );

  return (
    <header className="sticky top-0 z-40 border-b border-[#dfceb2] bg-[#fffaf0]/90 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <div className="flex items-center gap-8">
          <Link href="/reservation" className="flex items-center gap-2 text-base font-bold text-[#172026]">
            <span className="language-mark">
              <Languages className="h-4 w-4" aria-hidden="true" />
            </span>
            ETS Reservations
          </Link>
          <nav className="hidden items-center gap-6 sm:flex">
            {navLink("/reservation", "Reservations")}
            {isAdmin && navLink("/admin/sessions", "Sessions")}
            {navLink("/profile", "Profile")}
          </nav>
        </div>
        <div className="flex items-center gap-3">
          {isAdmin && (
            <span className="hidden items-center gap-1 rounded-full bg-[#172026] px-2.5 py-0.5 text-xs font-semibold text-[#fffaf0] sm:inline-flex">
              Admin
            </span>
          )}
          <Button variant="outline" size="sm" onClick={handleLogout}>
            <LogOut className="h-4 w-4" aria-hidden="true" />
            Sign out
          </Button>
        </div>
      </div>
    </header>
  );
}
