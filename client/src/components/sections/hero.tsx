import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ChatDemo } from "@/components/interactive/chat-demo";
import inspo from "@assets/inspiration_1771014183595.jpg";

export function Hero() {
  return (
    <section className="relative min-h-screen pt-32 pb-20 overflow-hidden flex flex-col justify-center">
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 opacity-[0.10] mix-blend-multiply">
          <img
            src={inspo}
            alt="Pastel line art inspiration"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="absolute inset-0 scribble" />
        <div className="absolute inset-0 bg-gradient-to-b from-background/30 via-background/65 to-background" />
      </div>

      <div className="container mx-auto px-6 relative">
        <div className="flex flex-col lg:flex-row gap-14 items-center">
          <div className="lg:w-[45%] text-left">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div
                className="inline-flex items-center gap-2 px-3 py-1 paper ink-border border rounded-full mb-7"
                data-testid="badge-version"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-[hsl(334_70%_70%)]" />
                <span className="text-xs font-semibold text-foreground/80 tracking-[0.14em] uppercase">
                  Finance Lab v2.0 Enterprise
                </span>
              </div>

              <h1
                className="text-5xl md:text-6xl font-heading font-bold tracking-tight text-foreground mb-6 leading-[1.05]"
                data-testid="text-hero-title"
              >
                Precision automation for{" "}
                <span className="relative inline-block">
                  <span className="relative z-10">complex models</span>
                  <span className="absolute -inset-x-2 -bottom-1 h-3 bg-[hsl(44_88%_88%)] -z-0 rounded-full" />
                </span>
                .
              </h1>

              <p
                className="text-lg md:text-xl text-foreground/70 mb-9 leading-relaxed max-w-xl text-balance"
                data-testid="text-hero-subtitle"
              >
                Replace manual inputs with natural language. Finance Lab provides an audit-ready, secure conversational
                layer for your institutional financial models.
              </p>

              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 sm:gap-4">
                <Button
                  size="lg"
                  className="h-12 px-7 text-base rounded-full paper ink-border border bg-[hsl(44_78%_84%)] text-primary hover:bg-[hsl(44_78%_84%/0.92)]"
                  data-testid="button-request-demo"
                >
                  Request Platform Demo
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="h-12 px-7 text-base rounded-full bg-transparent ink-border border text-foreground hover:bg-background/40"
                  data-testid="button-whitepaper"
                >
                  Read Whitepaper
                </Button>
              </div>

              <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 text-foreground/60">
                <span className="text-xs font-bold tracking-[0.22em]" data-testid="text-trusted-by">
                  TRUSTED BY
                </span>
                <span className="text-sm font-heading font-bold">NEXUS CAPITAL</span>
                <span className="text-sm font-heading font-bold">ALPHA QUANT</span>
                <span className="text-sm font-heading font-bold">GLOBAL S.A.</span>
              </div>
            </motion.div>
          </div>

          <div className="lg:w-[55%] w-full">
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.15 }}
              className="line-art"
            >
              <div className="paper ink-border border rounded-[28px] p-3 sm:p-4">
                <ChatDemo />
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}