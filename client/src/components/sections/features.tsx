import { Zap, MessageSquare, ShieldCheck, FileSpreadsheet, CheckCircle, ScrollText } from "lucide-react";
import { Card } from "@/components/ui/card";

const iconClass = "w-5 h-5 text-primary";

const features = [
  {
    icon: <MessageSquare className={iconClass} />,
    title: "Natural Language Modeling",
    description: 'Stop wrestling with cell references. Just tell the AI "Update the Hold Period to 5 years" or "Set EBITDA Growth to 3%" and watch the model update instantly.'
  },
  {
    icon: <FileSpreadsheet className={iconClass} />,
    title: "Transparent Calculation Engine",
    description: "We don't hide logic in a black box. Your financial model lives in a real Google Sheet. You can audit formulas, check references, and verify every calculation."
  },
  {
    icon: <Zap className={iconClass} />,
    title: "Instant Scenario Analysis",
    description: "Run sensitivity analysis in seconds. Change variables on the fly and immediately retrieve complex outputs like IRR, NPV, and Equity Multiples without waiting."
  },
  {
    icon: <ShieldCheck className={iconClass} />,
    title: "Private User Sandboxes",
    description: "Every session creates a unique copy of the master template. Your data is isolated, secure, and saved directly to your private Google Drive folder."
  },
  {
    icon: <CheckCircle className={iconClass} />,
    title: "Smart Error Handling",
    description: 'The AI validates inputs before they touch your model. It understands financial context, ensuring that "10M" is read as 10,000,000 and percentages are formatted correctly.'
  },
  {
    icon: <ScrollText className={iconClass} />,
    title: "Full Audit Trail",
    description: "Keep track of every assumption change. Review the chat history to see exactly when and why an input was modified during your analysis."
  }
];

export function Features() {
  return (
    <section id="services" className="py-28 relative">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-14 gap-8">
          <div className="max-w-2xl">
            <span
              className="text-foreground/70 font-bold tracking-[0.22em] text-xs uppercase mb-4 block"
              data-testid="text-core-capabilities"
            >
              Core Capabilities
            </span>
            <h2 className="text-4xl font-heading font-bold text-foreground mb-5" data-testid="text-features-title">
              Financial Models with <br />
              <span className="text-foreground/45">Natural Language.</span>
            </h2>
            <p className="text-foreground/70 text-lg leading-relaxed" data-testid="text-features-subtitle">
              Finance Lab isn't just a chatbot. It's an intelligent layer on top of your existing financial
              infrastructure, designed to eliminate manual data entry error and accelerate decision velocity.
            </p>
          </div>
          <a
            href="#"
            className="text-foreground font-medium underline decoration-[hsl(var(--border))] underline-offset-4 hover:decoration-foreground/40 transition-colors flex items-center gap-2 group"
            data-testid="link-documentation"
          >
            Explore Full Documentation
            <span className="group-hover:translate-x-1 transition-transform">→</span>
          </a>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <Card
              key={index}
              className="p-7 paper ink-border border rounded-[22px] group hover:-translate-y-0.5 transition-transform duration-300"
              data-testid={`card-feature-${index}`}
            >
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-[16px] bg-background/40 ink-border border flex items-center justify-center text-foreground shadow-sm">
                  {feature.icon}
                </div>
                <div>
                  <h3 className="text-xl font-heading font-bold text-foreground mb-2" data-testid={`text-feature-title-${index}`}>
                    {feature.title}
                  </h3>
                  <p className="text-foreground/70 leading-relaxed text-sm" data-testid={`text-feature-desc-${index}`}>
                    {feature.description}
                  </p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}