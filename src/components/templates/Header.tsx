"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  CalendarCheck,
  CalendarDays,
  ChevronDown,
  Home,
  LogOut,
  Menu,
  Moon,
  Sun,
  UserRound,
  Settings,
  X,
  Users,
} from "lucide-react";
import { useUserStore } from "@/providers/UserProvider";

interface HeaderProps {
  userName?: string;
  userEmail?: string;
  onLogout?: () => void;
}

const navigation = [
  {
    label: "Home",
    href: "/in",
    icon: Home,
  },
  {
    label: "Users",
    href: "/in/users",
    icon: Users,
  },
  {
    label: "Servicios",
    href: "/in/services",
    icon: Settings,
  },
];

export default function Header({
  userName = "John Doe",
  userEmail = "john.doe@example.com",
  onLogout,
}: HeaderProps) {
  const pathname = usePathname();
  const router = useRouter();

  const [isDark, setIsDark] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [themeLoaded, setThemeLoaded] = useState(false);
  const isHydrated = useUserStore((state) => state.isHydrated);
  const userId = useUserStore((state) => state._id);
  const logout = useUserStore((state) => state.logout);
  const isAuthenticated = isHydrated && Boolean(userId);

  // Load saved theme
  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    const prefersDark = window.matchMedia(
      "(prefers-color-scheme: dark)"
    ).matches;

    const dark = savedTheme
      ? savedTheme === "dark"
      : prefersDark;

    setIsDark(dark);
    document.documentElement.classList.toggle("dark", dark);
    setThemeLoaded(true);
  }, []);

  // Close menus after navigation
  useEffect(() => {
    setMobileMenuOpen(false);
    setUserMenuOpen(false);
  }, [pathname]);

  const toggleTheme = () => {
    const nextTheme = !isDark;

    setIsDark(nextTheme);
    document.documentElement.classList.toggle("dark", nextTheme);
    localStorage.setItem("theme", nextTheme ? "dark" : "light");
  };

  const handleLogout = () => {
    setUserMenuOpen(false);
    logout();

    if (onLogout) {
      onLogout();
    } else {
      router.push("/");
    }
  };

  if (!isAuthenticated) {
    return (
      <header className="sticky top-0 z-40 w-full border-b border-border bg-surface/95 backdrop-blur-md">
        <div className="mx-auto flex h-[76px] max-w-7xl items-center px-4 sm:px-6 lg:px-8">
          <Link href="/" aria-label="Slotly home">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-white">
              <CalendarCheck size={25} strokeWidth={2.2} />
            </div>
          </Link>
        </div>
      </header>
    );
  }

  const initials = userName
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  const activeHref = navigation
    .filter(
      ({ href }) => pathname === href || pathname.startsWith(`${href}/`)
    )
    .reduce<string | null>(
      (mostSpecific, { href }) =>
        !mostSpecific || href.length > mostSpecific.length
          ? href
          : mostSpecific,
      null
    );

  const ThemeButton = () => (
    <button
      type="button"
      onClick={toggleTheme}
      disabled={!themeLoaded}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      title={isDark ? "Light mode" : "Dark mode"}
      className="flex h-10 w-10 items-center justify-center rounded-xl
        text-muted transition-colors hover:bg-surface-elevated
        hover:text-foreground disabled:opacity-50"
    >
      {isDark ? (
        <Sun size={20} strokeWidth={1.8} />
      ) : (
        <Moon size={20} strokeWidth={1.8} />
      )}
    </button>
  );

  const UserDropdown = () => (
    <div className="absolute right-0 top-full z-50 mt-3 w-64
      overflow-hidden rounded-xl border border-border bg-surface
      shadow-xl shadow-black/5"
    >
      <div className="flex items-center gap-3 p-4">
        <div className="flex h-11 w-11 shrink-0 items-center
          justify-center rounded-full bg-primary text-sm font-semibold text-white"
        >
          {initials}
        </div>

        <div className="min-w-0">
          <p className="truncate text-sm font-semibold text-foreground">
            {userName}
          </p>
          <p className="truncate text-xs text-muted">
            {userEmail}
          </p>
        </div>
      </div>

      <div className="border-t border-border p-2">
        <Link
          href="/profile"
          className="flex items-center gap-3 rounded-lg px-3 py-2.5
            text-sm text-foreground transition-colors hover:bg-surface-elevated"
        >
          <UserRound size={18} className="text-muted" />
          My Profile
        </Link>

        <Link
          href="/appointments"
          className="flex items-center gap-3 rounded-lg px-3 py-2.5
            text-sm text-foreground transition-colors hover:bg-surface-elevated"
        >
          <CalendarDays size={18} className="text-muted" />
          My Appointments
        </Link>

        <Link
          href="/settings"
          className="flex items-center gap-3 rounded-lg px-3 py-2.5
            text-sm text-foreground transition-colors hover:bg-surface-elevated"
        >
          <Settings size={18} className="text-muted" />
          Settings
        </Link>
      </div>

      <div className="border-t border-border p-2">
        <button
          type="button"
          onClick={handleLogout}
          className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5
            text-sm text-danger transition-colors hover:bg-danger/10"
        >
          <LogOut size={18} />
          Log out
        </button>
      </div>
    </div>
  );

  return (
    <header className="sticky top-0 z-40 w-full border-b border-border
      bg-surface/95 backdrop-blur-md"
    >
      <div className="mx-auto flex h-[76px] max-w-7xl items-center
        justify-between px-4 sm:px-6 lg:px-8"
      >
        {/* Logo */}
        <Link
          href="/in"
          className="flex shrink-0 items-center gap-3"
        >
          <div className="flex h-10 w-10 items-center justify-center
            rounded-xl bg-primary text-white"
          >
            <CalendarCheck size={25} strokeWidth={2.2} />
          </div>

          <span className="text-2xl font-bold tracking-tight text-foreground">
            Slotly
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden h-full items-center gap-2 md:flex">
          {navigation.map((item) => {
            const Icon = item.icon;
            const active = activeHref === item.href;

            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`relative flex h-full items-center gap-2 px-4
                  text-sm font-medium transition-colors
                  ${
                    active
                      ? "text-primary"
                      : "text-muted hover:text-foreground"
                  }`}
              >
                <Icon size={19} strokeWidth={active ? 2.2 : 1.8} />
                {item.label}

                {active && (
                  <span className="absolute bottom-0 left-4 right-4
                    h-[3px] rounded-t-full bg-primary"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-2">
          <ThemeButton />

          {/* User dropdown - Desktop */}
          <div className="relative hidden border-l border-border pl-4 sm:block">
            <button
              type="button"
              onClick={() => setUserMenuOpen(!userMenuOpen)}
              aria-expanded={userMenuOpen}
              aria-label="Open user menu"
              className="flex items-center gap-2 rounded-xl p-1.5
                transition-colors hover:bg-surface-elevated"
            >
              <div className="flex h-10 w-10 items-center justify-center
                rounded-full bg-primary text-sm font-semibold text-white"
              >
                {initials}
              </div>

              <ChevronDown
                size={18}
                className={`text-muted transition-transform ${
                  userMenuOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {userMenuOpen && <UserDropdown />}
          </div>

          {/* Mobile user avatar */}
          <button
            type="button"
            onClick={() => setUserMenuOpen(!userMenuOpen)}
            aria-label="Open user menu"
            className="flex h-10 w-10 items-center justify-center
              rounded-full bg-primary text-sm font-semibold text-white sm:hidden"
          >
            {initials}
          </button>

          {/* Mobile menu button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
            className="flex h-10 w-10 items-center justify-center
              rounded-xl text-foreground transition-colors
              hover:bg-surface-elevated md:hidden"
          >
            {mobileMenuOpen ? <X size={23} /> : <Menu size={23} />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {mobileMenuOpen && (
        <div className="border-t border-border bg-surface px-4 py-3 md:hidden">
          <nav className="mx-auto flex max-w-7xl flex-col gap-1">
            {navigation.map((item) => {
              const Icon = item.icon;
              const active = activeHref === item.href;

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`flex items-center gap-3 rounded-xl px-4 py-3
                    text-sm font-medium transition-colors
                    ${
                      active
                        ? "bg-primary/10 text-primary"
                        : "text-muted hover:bg-surface-elevated hover:text-foreground"
                    }`}
                >
                  <Icon size={20} />
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>
      )}

      {/* Mobile User Dropdown */}
      {userMenuOpen && (
        <div className="absolute right-4 top-[68px] z-50 sm:hidden">
          <UserDropdown />
        </div>
      )}
    </header>
  );
}
