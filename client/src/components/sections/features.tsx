import { Zap, MessageSquare, Lock, Database, FileSpreadsheet, GitBranch } from "lucide-react";
import { Card } from "@/components/ui/card";

const features = [
  {
    icon: <MessageSquare className="w-5 h-5 text-primary" />,
    title: "Semantic Interface",
    description: "Navigate complex tab structures using natural language commands. Designed for analysts, not chatbots."
  },
  {
    icon: <GitBranch className="w-5 h-5 text-primary" />,
    title: "Scenario Branching",
    description: "Instantly spin up parallel scenario versions without corrupting your base case model file."
  },
  {
    icon: <Database className="w-5 h-5 text-primary" />,
    title: "Live Data Feeds",
    description: "Inject real-time market data directly into model assumptions cells via secure API connectors."
  },
  {
    icon: <Lock className="w-5 h-5 text-primary" />,
    title: "Bank-Grade Security",
    description: "SOC 2 Type II compliant. End-to-end encryption for proprietary models. On-premise deployment available."
  },
  {
    icon: <FileSpreadsheet className="w-5 h-5 text-primary" />,
    title: "Native Excel Sync",
    description: "Bi-directional synchronization. Changes in the chat reflect instantly in your .xlsx file, and vice versa."
  },
  {
    icon: <Zap className="w-5 h-5 text-primary" />,
    title: "Instant Sensitivity",
    description: "Run multi-variable sensitivity tables in seconds. Visualize impact on IRR and MOIC immediately."
  }
];

export function Features() {
  return (
    <section id="services" className="py-32 bg-white relative">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
          <div className="max-w-2xl">
            <span className="text-primary font-bold tracking-widest text-xs uppercase mb-4 block">Core Capabilities</span>
            <h2 className="text-4xl font-heading font-medium text-gray-900 mb-6">
              Engineered for the <br/>
              <span className="text-gray-400">institutional workflow.</span>
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed">
              Finance Lab isn't just a chatbot. It's an intelligent layer on top of your existing financial infrastructure, designed to eliminate manual data entry error and accelerate decision velocity.
            </p>
          </div>
          <a href="#" className="text-primary font-medium hover:underline decoration-primary/30 underline-offset-4 flex items-center gap-2 group">
            Explore Full Documentation 
            <span className="group-hover:translate-x-1 transition-transform">→</span>
          </a>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <Card key={index} className="p-8 bg-gray-50/50 border border-gray-100 hover:border-gray-200 hover:bg-white hover:shadow-pro transition-all duration-300 rounded-sm group">
              <div className="w-10 h-10 rounded-sm bg-white border border-gray-200 flex items-center justify-center mb-6 text-gray-900 group-hover:border-primary/20 group-hover:text-primary transition-colors shadow-sm">
                {feature.icon}
              </div>
              <h3 className="text-xl font-heading font-medium text-gray-900 mb-3 group-hover:text-primary transition-colors">
                {feature.title}
              </h3>
              <p className="text-gray-600 leading-relaxed text-sm">
                {feature.description}
              </p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}