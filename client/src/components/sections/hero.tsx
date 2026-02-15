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

              <h1
                className="text-5xl md:text-6xl font-heading font-bold tracking-tight text-foreground mb-6 leading-[1.05]"
                data-testid="text-hero-title"
              >
                Turn your{" "}
                <span className="relative inline-block">
                  <span className="relative z-10">financial models</span>
                  <span className="absolute -inset-x-2 -bottom-1 h-3 bg-[hsl(44_88%_88%)] -z-0 rounded-full" />
                </span>{" "}
                into conversations.
              </h1>

              <p
                className="text-lg md:text-xl text-foreground/70 mb-9 leading-relaxed max-w-xl text-balance"
                data-testid="text-hero-subtitle"
              >
                Stop drowning in spreadsheets. Start asking questions.
              </p>

              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 sm:gap-4">
                <Button
                  size="lg"
                  className="h-12 px-7 text-base rounded-full paper ink-border border bg-[hsl(44_78%_84%)] text-primary hover:bg-[hsl(44_78%_84%/0.92)]"
                  data-testid="button-request-demo"
                >
                  View Demo
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="h-12 px-7 text-base rounded-full border-2 hover:bg-secondary/50"
                  data-testid="button-book-consultation"
                >
                  Book Consultation
                </Button>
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