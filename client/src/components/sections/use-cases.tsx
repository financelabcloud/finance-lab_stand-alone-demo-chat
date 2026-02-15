import { ArrowRight, Building2, TrendingUp, PieChart } from "lucide-react";
import { Button } from "@/components/ui/button";

const useCases = [
  {
    icon: <Building2 className="w-6 h-6" />,
    title: "Private Equity",
    description: "Accelerate LBO modeling and due diligence. instantly stress-test revenue drivers and margin expansion assumptions during IC meetings.",
    stats: "40% faster diligence"
  },
  {
    icon: <TrendingUp className="w-6 h-6" />,
    title: "Venture Capital",
    description: "Standardize portfolio reporting. ingest unstructured data from portfolio companies and normalize it into a single, queryable master model.",
    stats: "Zero manual entry"
  },
  {
    icon: <PieChart className="w-6 h-6" />,
    title: "Corporate FP&A",
    description: "Democratize data access. allow business unit leaders to query budget vs. actuals without emailing the finance team for every ad-hoc analysis.",
    stats: "Self-serve insights"
  }
];

export function UseCases() {
  return (
    <section className="py-24 bg-secondary/30 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-foreground/10 to-transparent" />
      <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-foreground/10 to-transparent" />
      
      <div className="container mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4">
            Built for the modern <br/>
            <span className="text-primary">financial stack.</span>
          </h2>
          <p className="text-foreground/70 text-lg">
            Whether you're buying companies or managing budgets, Finance Lab adapts to your specific workflow.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {useCases.map((useCase, index) => (
            <div 
              key={index} 
              className="group relative bg-background rounded-2xl p-8 paper ink-border border hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
            >
              <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:opacity-20 transition-opacity">
                {useCase.icon}
              </div>
              
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary mb-6 group-hover:scale-110 transition-transform duration-300">
                {useCase.icon}
              </div>
              
              <h3 className="text-xl font-bold mb-3">{useCase.title}</h3>
              <p className="text-foreground/70 mb-6 leading-relaxed">
                {useCase.description}
              </p>
              
              <div className="flex items-center justify-between pt-6 border-t border-border/50">
                <span className="text-sm font-semibold text-primary">{useCase.stats}</span>
                <ArrowRight className="w-4 h-4 text-foreground/40 group-hover:text-primary transition-colors" />
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <Button variant="outline" size="lg" className="rounded-full px-8">
            See all integrations
          </Button>
        </div>
      </div>
    </section>
  );
}
