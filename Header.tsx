// If you want to use this you need to use react router for link and you have to install shadcn
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { ModeToggle } from "../theme/mode-toggle";

type NavLink = { label: string; href: string };

type Props = {
  logoText?: string;
  links?: NavLink[];
  cta?: { label: string; href: string };
  showSearch?: boolean;
};

export default function PopularHeader({
  logoText = "Brand",
  links = [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Services", href: "/services" },
    { label: "Pricing", href: "/pricing" },
    { label: "Contact", href: "/contact" },
  ],
  cta = { label: "Get Started", href: "/get-started" },
  showSearch = false,
}: Props) {
  const [mobileOpen, setMobileOpen] = useState<boolean>(false);
  const [isDark, setIsDark] = useState<boolean>(false);

  useEffect(() => {
    try {
      const stored = localStorage.getItem("theme");
      if (stored) {
        const dark = stored === "dark";
        setIsDark(dark);
        document.documentElement.classList.toggle("dark", dark);
      } else {
        const prefersDark = window.matchMedia(
          "(prefers-color-scheme: dark)"
        ).matches;
        setIsDark(prefersDark);
        document.documentElement.classList.toggle("dark", prefersDark);
      }
    } catch {
      // ignore localStorage or window errors in some environments
    }
  }, []);

  function toggleDark() {
    const next = !isDark;
    setIsDark(next);
    document.documentElement.classList.toggle("dark", next);
    try {
      localStorage.setItem("theme", next ? "dark" : "light");
    } catch {
      // ignore
    }
  }

  return (
    <header className="sticky top-0 z-40 bg-white/70 dark:bg-slate-900/60 backdrop-blur-md border-b border-slate-200 dark:border-slate-800">
      <div className="max-w-8xl mx-auto px-8 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-md flex items-center justify-center bg-indigo-600 text-white font-semibold">
              {logoText.charAt(0)}
            </div>
            <span className="font-semibold text-slate-900 dark:text-slate-100">
              {logoText}
            </span>
          </Link>

          {/* Nav links (desktop) */}
          <nav className="hidden md:flex md:items-center md:space-x-6">
            {links.map((link: NavLink) => (
              <Link
                key={link.href + link.label}
                to={link.href}
                className="text-sm font-medium text-slate-700 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-3">
            {showSearch && (
              <div className="hidden md:block">
                <Input placeholder="Search..." className="w-56" />
              </div>
            )}

            {/* Dark mode toggle */}
            <Button
              variant="ghost"
              size="icon"
              onClick={toggleDark}
              aria-label="Toggle dark mode"
            >
              {isDark ? (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5 text-yellow-400"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path d="M10 4.5a1 1 0 011 1V7a1 1 0 11-2 0V5.5a1 1 0 011-1zM10 13a3 3 0 100-6 3 3 0 000 6zM4.5 10a1 1 0 011-1H7a1 1 0 110 2H5.5a1 1 0 01-1-1zM13 10a1 1 0 011-1h1.5a1 1 0 110 2H14a1 1 0 01-1-1zM5.05 5.05a1 1 0 011.414 0L7.5 6.09a1 1 0 11-1.414 1.414L5.05 6.464a1 1 0 010-1.414zM12.5 12.5a1 1 0 011.414 0l1.036 1.036a1 1 0 11-1.414 1.414L12.5 13.914a1 1 0 010-1.414zM5.05 14.95a1 1 0 010-1.414L6.09 12.5a1 1 0 111.414 1.414L6.464 15.364a1 1 0 01-1.414 0zM14.95 5.05a1 1 0 010 1.414L13.914 7.5a1 1 0 11-1.414-1.414L13.536 5.05a1 1 0 011.414 0z" />
                </svg>
              ) : (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5 text-slate-700 dark:text-slate-300"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path d="M17.293 13.293A8 8 0 116.707 2.707a7 7 0 0010.586 10.586z" />
                </svg>
              )}
            </Button>

            {/* CTA */}
            <div className="hidden md:block">
              <Link to={cta.href}>
                <Button>{cta.label}</Button>
              </Link>
            </div>

            {/* Avatar */}
            <div className="hidden md:block">
              <Avatar>
                <AvatarImage src="" alt="profile" />
                <AvatarFallback>AK</AvatarFallback>
              </Avatar>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setMobileOpen((v: boolean) => !v)}
                aria-label="Toggle menu"
              >
                {mobileOpen ? (
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-6 w-6"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </svg>
                ) : (
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-6 w-6"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M4 6h16M4 12h16M4 18h16"
                    />
                  </svg>
                )}
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile panel */}
      {mobileOpen && (
        <div className="md:hidden px-4 pt-4 pb-6 space-y-3">
          <nav className="flex flex-col gap-1">
            {links.map((link: NavLink) => (
              <Link
                key={link.href + link.label + "-mobile"}
                to={link.href}
                className="block px-3 py-2 rounded-md text-sm font-medium text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
                onClick={() => setMobileOpen(false)}
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <Link to={cta.href}>
            <Button className="w-full mt-2">{cta.label}</Button>
          </Link>
          <div className="pt-3 flex items-center justify-between">
            <Avatar>
              <AvatarFallback>AK</AvatarFallback>
            </Avatar>
            <Button variant="ghost" size="icon" onClick={toggleDark}>
              {isDark ? (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5 text-yellow-400"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path d="M10 4.5a1 1 0 011 1V7a1 1 0 11-2 0V5.5a1 1 0 011-1zM10 13a3 3 0 100-6 3 3 0 000 6zM4.5 10a1 1 0 011-1H7a1 1 0 110 2H5.5a1 1 0 01-1-1zM13 10a1 1 0 011-1h1.5a1 1 0 110 2H14a1 1 0 01-1-1zM5.05 5.05a1 1 0 011.414 0L7.5 6.09a1 1 0 11-1.414 1.414L5.05 6.464a1 1 0 010-1.414zM12.5 12.5a1 1 0 011.414 0l1.036 1.036a1 1 0 11-1.414 1.414L12.5 13.914a1 1 0 010-1.414zM5.05 14.95a1 1 0 010-1.414L6.09 12.5a1 1 0 111.414 1.414L6.464 15.364a1 1 0 01-1.414 0zM14.95 5.05a1 1 0 010 1.414L13.914 7.5a1 1 0 11-1.414-1.414L13.536 5.05a1 1 0 011.414 0z" />
                </svg>
              ) : (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5 text-slate-700 dark:text-slate-300"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path d="M17.293 13.293A8 8 0 116.707 2.707a7 7 0 0010.586 10.586z" />
                </svg>
              )}
            </Button>
          </div>
          <ModeToggle />
        </div>
      )}
    </header>
  );
}
