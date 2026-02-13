import { Zap, MessageSquare, Lock, Database, FileSpreadsheet, GitBranch } from "lucide-react";
import { Card } from "@/components/ui/card";

const iconClass = "w-5 h-5 text-primary";

const features = [
  {
    icon: <MessageSquare className={iconClass} />,
    title: "Semantic Interface",
    description: "Navigate complex tab structures using natural language commands. Designed for analysts, not chatbots."
  },
  {
    icon: <GitBranch className={iconClass} />,
    title: "Scenario Branching",
    description: "Instantly spin up parallel scenario versions without corrupting your base case model file."
  },
  {
    icon: <Database className={iconClass} />,
    title: "Live Data Feeds",
    description: "Inject real-time market data directly into model assumptions cells via secure API connectors."
  },
  {
    icon: <Lock className={iconClass} />,
    title: "Bank-Grade Security",
    description: "SOC 2 Type II compliant. End-to-end encryption for proprietary models. On-premise deployment available."
  },
  {
    icon: <FileSpreadsheet className={iconClass} />,
    title: "Native Excel Sync",
    description: "Bi-directional synchronization. Changes in the chat reflect instantly in your .xlsx file, and vice versa."
  },
  {
    icon: <Zap className={iconClass} />,
    title: "Instant Sensitivity",
    description: "Run multi-variable sensitivity tables in seconds. Visualize impact on IRR and MOIC immediately."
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
              Engineered for the <br />
              <span className="text-foreground/45">institutional workflow.</span>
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