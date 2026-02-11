import { Zap, MessageSquareCode, ShieldCheck, Database, LineChart, Globe } from "lucide-react";
import { Card } from "@/components/ui/card";

const features = [
  {
    icon: <MessageSquareCode className="w-6 h-6 text-primary" />,
    title: "Natural Language Interface",
    description: "Interact with Excel and web-based models using plain English. No need to navigate complex tab structures."
  },
  {
    icon: <Zap className="w-6 h-6 text-purple-400" />,
    title: "Instant Scenario Analysis",
    description: "Run sensitivity tables and stress tests in seconds. 'What happens if inflation hits 5%?'"
  },
  {
    icon: <Database className="w-6 h-6 text-blue-400" />,
    title: "Real-time Data Integration",
    description: "Connect your models to live market data feeds. Ensure your assumptions are always up to date."
  },
  {
    icon: <ShieldCheck className="w-6 h-6 text-green-400" />,
    title: "Enterprise Grade Security",
    description: "Bank-level encryption and role-based access control. Your proprietary models never leave your secure environment."
  },
  {
    icon: <LineChart className="w-6 h-6 text-orange-400" />,
    title: "Automated Reporting",
    description: "Generate investor decks and memos instantly based on model outputs."
  },
  {
    icon: <Globe className="w-6 h-6 text-cyan-400" />,
    title: "Universal Compatibility",
    description: "Works with Excel, Google Sheets, and custom Python financial stacks."
  }
];

export function Features() {
  return (
    <section id="features" className="py-24 bg-background relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-white mb-4">
            Precision Automation for <br />
            <span className="text-primary">Finance Professionals</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Stop wasting time on manual input updates. Focus on analysis and strategy.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <Card key={index} className="p-6 bg-white/5 border-white/10 hover:bg-white/10 transition-colors backdrop-blur-sm group">
              <div className="w-12 h-12 rounded-lg bg-white/5 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                {feature.icon}
              </div>
              <h3 className="text-xl font-heading font-semibold text-white mb-2">
                {feature.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}