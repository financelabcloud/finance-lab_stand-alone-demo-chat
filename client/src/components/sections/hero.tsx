import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ChatDemo } from "@/components/interactive/chat-demo";
import heroBg from "@/assets/finance-bg-pro.png";

export function Hero() {
  return (
    <section className="relative min-h-screen pt-32 pb-20 overflow-hidden flex flex-col justify-center bg-gray-50/30">
      {/* Professional Architectural Background */}
      <div className="absolute inset-0 z-0">
        <img 
          src={heroBg} 
          alt="Financial Infrastructure" 
          className="w-full h-full object-cover opacity-[0.08]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-white/0 via-white/50 to-white" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          
          <div className="lg:w-[45%] text-left">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-primary/5 border border-primary/10 rounded-full mb-8">
                <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                <span className="text-xs font-bold text-primary tracking-wide uppercase">Finance Lab v2.0 Enterprise</span>
              </div>
              
              <h1 className="text-5xl md:text-6xl font-heading font-medium tracking-tight text-gray-900 mb-6 leading-[1.1]">
                Precision automation for <span className="text-primary border-b-4 border-primary/10">complex models</span>.
              </h1>
              
              <p className="text-lg md:text-xl text-gray-600 mb-10 leading-relaxed max-w-xl text-balance">
                Replace manual inputs with natural language. Finance Lab provides an audit-ready, secure conversational layer for your institutional financial models.
              </p>
              
              <div className="flex items-center gap-4">
                <Button size="lg" className="h-14 px-8 text-base bg-primary text-white hover:bg-primary/90 font-medium rounded-sm shadow-pro transition-all">
                  Request Platform Demo
                </Button>
                <Button size="lg" variant="outline" className="h-14 px-8 text-base border-gray-200 text-gray-700 hover:bg-gray-50 rounded-sm hover:text-primary">
                  Read Whitepaper
                </Button>
              </div>
              
              <div className="mt-12 flex items-center gap-8 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
                <span className="text-sm font-bold text-gray-400">TRUSTED BY</span>
                {/* Simple text logos for professional feel */}
                <span className="text-sm font-heading font-bold text-gray-500">NEXUS CAPITAL</span>
                <span className="text-sm font-heading font-bold text-gray-500">ALPHA QUANT</span>
                <span className="text-sm font-heading font-bold text-gray-500">GLOBAL S.A.</span>
              </div>
            </motion.div>
          </div>

          <div className="lg:w-[55%] w-full">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <ChatDemo />
            </motion.div>
          </div>
          
        </div>
      </div>
    </section>
  );
}