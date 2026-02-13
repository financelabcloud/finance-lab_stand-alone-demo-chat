import { Link } from "wouter";
import { Button } from "@/components/ui/button";

export function Navbar() {
  return (
    <nav className="fixed top-0 w-full z-50">
      <div className="absolute inset-0 bg-background/60 backdrop-blur-md" />
      <div className="absolute inset-x-0 bottom-0 h-px bg-[hsl(var(--border))]" />

      <div className="container mx-auto px-6 h-20 flex items-center justify-between relative">
        <Link href="/" className="flex items-center gap-3 group" data-testid="link-home">
          <div className="w-10 h-10 rounded-[14px] paper ink-border border flex items-center justify-center transition-transform duration-300 group-hover:-rotate-2 group-hover:scale-[1.03]">
            <span className="font-heading font-bold text-primary text-xl">F</span>
          </div>
          <div className="flex flex-col">
            <span className="font-heading font-bold text-xl tracking-tight text-primary leading-none">
              Finance Lab
            </span>
            <span className="text-[10px] text-muted-foreground uppercase tracking-[0.22em] font-semibold">
              Automation Services
            </span>
          </div>
        </Link>

        <div className="hidden md:flex items-center gap-10">
          <a href="#services" className="text-sm font-medium text-foreground/70 hover:text-foreground transition-colors" data-testid="link-services">
            Capabilities
          </a>
          <a href="#platform" className="text-sm font-medium text-foreground/70 hover:text-foreground transition-colors" data-testid="link-platform">
            Platform
          </a>
          <a href="#security" className="text-sm font-medium text-foreground/70 hover:text-foreground transition-colors" data-testid="link-security">
            Enterprise
          </a>
        </div>

        <div className="flex items-center gap-3 sm:gap-4">
          <Link
            href="/login"
            className="text-sm font-medium text-foreground/70 hover:text-foreground transition-colors hidden sm:block"
            data-testid="link-login"
          >
            Client Portal
          </Link>
          <Button
            className="rounded-full px-6 h-11 bg-[hsl(44_78%_84%)] text-primary hover:bg-[hsl(44_78%_84%/0.9)] border ink-border shadow-sm"
            data-testid="button-demo"
          >
            Request Access
          </Button>
        </div>
      </div>
    </nav>
  );
}