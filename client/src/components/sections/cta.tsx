import { Button } from "@/components/ui/button";
import { Calendar, ArrowRight } from "lucide-react";

export function CTA() {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="bg-primary text-primary-foreground rounded-[32px] p-8 md:p-16 relative overflow-hidden paper ink-border border-2">
            
          {/* Background Pattern */}
          <div className="absolute inset-0 opacity-10">
             <div className="absolute inset-0 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px]" />
          </div>

          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-12">
            <div className="max-w-2xl">
              <h2 className="text-3xl md:text-5xl font-heading font-bold mb-6" data-testid="text-cta-title">
                Ready to get started?
              </h2>
              <p className="text-primary-foreground/80 text-lg md:text-xl leading-relaxed max-w-xl" data-testid="text-cta-subtitle">
                Book an intro to see how we can convert your existing financial models into a secure, chat-based format in less than 24 hours.
              </p>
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
