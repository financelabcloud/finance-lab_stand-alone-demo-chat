import { Link } from "wouter";
import { Button } from "@/components/ui/button";

export function Navbar() {
  return (
    <nav className="fixed top-0 w-full z-50 border-b border-gray-100 bg-white/95 backdrop-blur-sm">
      <div className="container mx-auto px-6 h-20 flex items-center justify-between">
        <Link href="/">
          <a className="flex items-center gap-3 group" data-testid="link-home">
            <div className="w-9 h-9 border border-primary/20 bg-primary/5 flex items-center justify-center rounded-sm group-hover:bg-primary group-hover:border-primary transition-all duration-300">
              <span className="font-heading font-bold text-primary text-xl group-hover:text-white transition-colors">F</span>
            </div>
            <div className="flex flex-col">
              <span className="font-heading font-bold text-xl tracking-tight text-primary leading-none">
                Finance Lab
              </span>
              <span className="text-[10px] text-muted-foreground uppercase tracking-widest font-medium">
                Automation Services
              </span>
            </div>
          </a>
        </Link>

        <div className="hidden md:flex items-center gap-10">
          <a href="#services" className="text-sm font-medium text-gray-600 hover:text-primary transition-colors" data-testid="link-services">
            Capabilities
          </a>
          <a href="#platform" className="text-sm font-medium text-gray-600 hover:text-primary transition-colors" data-testid="link-platform">
            Platform
          </a>
          <a href="#security" className="text-sm font-medium text-gray-600 hover:text-primary transition-colors" data-testid="link-security">
            Enterprise
          </a>
        </div>

        <div className="flex items-center gap-6">
          <Link href="/login">
            <a className="text-sm font-medium text-gray-600 hover:text-primary transition-colors hidden sm:block" data-testid="link-login">
              Client Portal
            </a>
          </Link>
          <Button className="bg-primary text-white hover:bg-primary/90 font-medium rounded-sm px-6 shadow-sm" data-testid="button-demo">
            Request Access
          </Button>
        </div>
      </div>
    </nav>
  );
}