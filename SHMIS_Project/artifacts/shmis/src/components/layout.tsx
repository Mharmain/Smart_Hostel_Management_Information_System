import { useState } from "react";
import { Link, useLocation } from "wouter";
import {
  LayoutDashboard,
  Users,
  BedDouble,
  KeyRound,
  Receipt,
  AlertTriangle,
  UserRoundCheck,
  Menu,
  LogOut,
  GraduationCap,
  ShieldCheck,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useAuth } from "@/context/auth-context";

const adminNavItems = [
  { href: "/", label: "Dashboard", icon: LayoutDashboard },
  { href: "/students", label: "Students", icon: Users },
  { href: "/rooms", label: "Rooms", icon: BedDouble },
  { href: "/allocations", label: "Allocations", icon: KeyRound },
  { href: "/fees", label: "Fees & Dues", icon: Receipt },
  { href: "/complaints", label: "Complaints", icon: AlertTriangle },
  { href: "/visitors", label: "Visitors Log", icon: UserRoundCheck },
];

const studentNavItems = [
  { href: "/", label: "My Dashboard", icon: LayoutDashboard },
  { href: "/my-fees", label: "My Fees", icon: Receipt },
  { href: "/my-complaints", label: "My Complaints", icon: AlertTriangle },
  { href: "/my-visitors", label: "My Visitors", icon: UserRoundCheck },
];

export function Layout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { user, logout } = useAuth();
  const isAdmin = user?.role === "admin";
  const navItems = isAdmin ? adminNavItems : studentNavItems;

  return (
    <div className="min-h-screen flex w-full bg-background font-sans">
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}

      <aside className={`
        fixed inset-y-0 left-0 z-50 w-64 bg-sidebar border-r border-sidebar-border text-sidebar-foreground transform transition-transform duration-200 ease-in-out
        md:translate-x-0 md:static flex flex-col
        ${mobileMenuOpen ? "translate-x-0" : "-translate-x-full"}
      `}>
        <div className="h-16 flex items-center px-6 border-b border-sidebar-border bg-sidebar font-bold text-lg text-sidebar-primary tracking-tight">
          SHMIS
        </div>

        <div className="flex-1 overflow-y-auto py-4 px-3 space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = location === item.href || (item.href !== "/" && location.startsWith(item.href));
            return (
              <Link key={item.href} href={item.href} onClick={() => setMobileMenuOpen(false)}>
                <span className={`
                  flex items-center gap-3 px-3 py-2.5 rounded-md text-sm font-medium transition-colors
                  ${isActive
                    ? "bg-sidebar-primary text-sidebar-primary-foreground shadow-sm"
                    : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                  }
                `}>
                  <Icon className="h-5 w-5 opacity-90" />
                  {item.label}
                </span>
              </Link>
            );
          })}
        </div>

        <div className="p-4 border-t border-sidebar-border space-y-3">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-sidebar-primary/20 flex items-center justify-center flex-shrink-0">
              {isAdmin
                ? <ShieldCheck className="h-4 w-4 text-sidebar-primary" />
                : <GraduationCap className="h-4 w-4 text-sidebar-primary" />}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-semibold text-sidebar-foreground truncate">
                {isAdmin ? "Administrator" : user?.student?.name ?? user?.username}
              </p>
              <p className="text-[10px] text-sidebar-foreground/50 truncate">
                {isAdmin ? user?.username : user?.student?.studentId}
              </p>
            </div>
            <Badge className={`text-[10px] px-1.5 py-0.5 flex-shrink-0 border-0 ${isAdmin ? "bg-amber-500/20 text-amber-400" : "bg-blue-500/20 text-blue-400"}`}>
              {isAdmin ? "Admin" : "Student"}
            </Badge>
          </div>
          <Button
            variant="ghost"
            size="sm"
            data-testid="button-logout"
            className="w-full justify-start text-sidebar-foreground/60 hover:text-sidebar-foreground hover:bg-sidebar-accent/50 text-xs gap-2"
            onClick={logout}
          >
            <LogOut className="h-3.5 w-3.5" />
            Sign Out
          </Button>
        </div>
      </aside>

      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-16 flex items-center justify-between px-4 sm:px-6 lg:px-8 border-b border-border bg-card shadow-sm sticky top-0 z-30">
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden -ml-2"
              onClick={() => setMobileMenuOpen(true)}
            >
              <Menu className="h-5 w-5" />
            </Button>
            <h1 className="text-xl font-semibold tracking-tight text-foreground hidden sm:block">
              {navItems.find(
                (item) => item.href === location || (item.href !== "/" && location.startsWith(item.href))
              )?.label || "Smart Hostel Management"}
            </h1>
          </div>
          <div className="flex items-center gap-3">
            <div className="hidden sm:block text-right">
              <p className="text-xs font-medium text-foreground leading-tight">
                {isAdmin ? "Administrator" : user?.student?.name}
              </p>
              <p className="text-[10px] text-muted-foreground leading-tight">
                {isAdmin ? "Full Access" : user?.student?.course}
              </p>
            </div>
            <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold shadow-inner text-sm">
              {(isAdmin ? "A" : user?.student?.name?.[0]) ?? "?"}
            </div>
          </div>
        </header>

        <main className="flex-1 overflow-auto p-4 sm:p-6 lg:p-8 bg-muted/30">
          <div className="max-w-7xl mx-auto space-y-6">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
