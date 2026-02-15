import { Button } from "@/components/ui/button";
import { Calendar, ArrowRight } from "lucide-react";

export function CTA() {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="bg-primary text-primary-foreground rounded-[32px] p-8 md:p-16 relative overflow-hidden ink-border border-2 shadow-2xl">
            
          {/* Background Pattern */}
          <div className="absolute inset-0 opacity-10">
             <div className="absolute inset-0 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px]" />
          </div>

          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-12">
            <div className="max-w-2xl">
              <h2 className="text-3xl md:text-5xl font-heading font-bold mb-6 text-primary-foreground" data-testid="text-cta-title">
                Ready to get started?
              </h2>
              <p className="text-primary-foreground/80 text-lg md:text-xl leading-relaxed max-w-xl mb-8" data-testid="text-cta-subtitle">
                Join the forward-thinking investment firms already using Finance Lab to accelerate their decision-making. No complex integration required—we work directly with your existing Excel files.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-6 text-sm font-medium text-primary-foreground">
                <div className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-secondary" />
                  Bank-grade security
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-secondary" />
                  Audit-ready trails
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-secondary" />
                  24-hour turnaround
                </div>
              </div>
            </div>

            <div className="flex-shrink-0">
              <Button 
                size="lg" 
                variant="secondary"
                className="h-14 px-8 text-lg rounded-full font-semibold shadow-lg hover:scale-105 transition-transform duration-200 gap-3"
                data-testid="button-cta-book"
              >
                <Calendar className="w-5 h-5" />
                Book Intro
                <ArrowRight className="w-5 h-5 opacity-50" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
