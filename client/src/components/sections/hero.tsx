import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ChatDemo } from "@/components/interactive/chat-demo";
import heroBg from "@/assets/hero-bg.png";

export function Hero() {
  return (
    <section className="relative min-h-screen pt-24 pb-12 overflow-hidden flex flex-col justify-center">
      {/* Background with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src={heroBg} 
          alt="Abstract Financial Background" 
          className="w-full h-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background via-background/80 to-background" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-5xl md:text-7xl font-heading font-bold tracking-tight text-white mb-6 leading-tight">
              Talk to your <br />
              <span className="text-gradient">Financial Model.</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto leading-relaxed">
              Finance Lab automates the interaction with your complex financial models. 
              Change inputs, run scenarios, and audit formulas using natural language.
            </p>
            
            <div className="flex items-center justify-center gap-4">
              <Button size="lg" className="h-12 px-8 text-base bg-primary text-background hover:bg-primary/90 font-semibold rounded-full shadow-[0_0_20px_rgba(45,212,191,0.3)] hover:shadow-[0_0_30px_rgba(45,212,191,0.5)] transition-all">
                Start Automating
              </Button>
              <Button size="lg" variant="outline" className="h-12 px-8 text-base border-white/10 text-white hover:bg-white/5 rounded-full">
                View Documentation
              </Button>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <ChatDemo />
        </motion.div>
      </div>
    </section>
  );
}