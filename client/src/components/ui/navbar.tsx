import { Link } from "wouter";
import { Button } from "@/components/ui/button";

export function Navbar() {
  return (
    <nav className="fixed top-0 w-full z-50 border-b border-white/5 bg-background/80 backdrop-blur-md">
      <div className="container mx-auto px-6 h-16 flex items-center justify-between">
        <Link href="/">
          <a className="flex items-center gap-2" data-testid="link-home">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
              <span className="font-heading font-bold text-background text-xl">F</span>
            </div>
            <span className="font-heading font-bold text-xl tracking-tight text-white">
              Finance Lab
            </span>
          </a>
        </Link>

        <div className="hidden md:flex items-center gap-8">
          <a href="#features" className="text-sm font-medium text-muted-foreground hover:text-white transition-colors" data-testid="link-features">
            Services
          </a>
          <a href="#platform" className="text-sm font-medium text-muted-foreground hover:text-white transition-colors" data-testid="link-platform">
            Platform
          </a>
          <a href="#security" className="text-sm font-medium text-muted-foreground hover:text-white transition-colors" data-testid="link-security">
            Security
          </a>
        </div>

        <div className="flex items-center gap-4">
          <Link href="/login">
            <a className="text-sm font-medium text-white hover:text-primary transition-colors hidden sm:block" data-testid="link-login">
              Client Login
            </a>
          </Link>
          <Button className="bg-primary text-background hover:bg-primary/90 font-medium" data-testid="button-demo">
            Request Demo
          </Button>
        </div>
      </div>
    </nav>
  );
}