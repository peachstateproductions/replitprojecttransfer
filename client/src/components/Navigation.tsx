import { Link, useLocation } from "wouter";
import { cn } from "@/lib/utils";
import { Menu, X } from "lucide-react";
import { useState } from "react";

const links = [
  { href: "/", label: "Home" },
  { href: "/problem", label: "The Problem" },
  { href: "/solution", label: "The Solution" },
  { href: "/comparison", label: "Before vs After" },
  { href: "/work", label: "Our Work" },
  { href: "/process", label: "Process" },
  { href: "/contact", label: "Contact", primary: true },
];

export function Navigation() {
  const [location] = useLocation();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-border/50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-20 items-center justify-between px-4 md:px-8 max-w-7xl mx-auto">
        <Link href="/" className="mr-8 flex items-center space-x-2">
          <span className="font-serif text-xl font-bold tracking-tight text-foreground">
            PEACH STATE
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-6">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "text-sm font-medium transition-colors hover:text-primary",
                location === link.href ? "text-primary" : "text-muted-foreground",
                link.primary && "px-4 py-2 bg-primary text-primary-foreground rounded-sm hover:bg-primary/90 hover:text-primary-foreground"
              )}
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Mobile Nav Toggle */}
        <button
          className="lg:hidden p-2 text-foreground"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="lg:hidden absolute top-20 left-0 w-full bg-background border-b border-border p-4 shadow-lg animate-in slide-in-from-top-2">
          <div className="flex flex-col space-y-4">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className={cn(
                  "text-base font-medium p-2 transition-colors hover:bg-secondary/50 rounded-md",
                  location === link.href ? "text-primary bg-secondary/30" : "text-foreground",
                  link.primary && "bg-primary text-primary-foreground hover:bg-primary/90 hover:text-primary-foreground text-center"
                )}
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}
