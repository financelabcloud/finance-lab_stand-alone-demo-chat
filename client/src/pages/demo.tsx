import { Navbar } from "@/components/ui/navbar";
import { Footer } from "@/components/sections/footer";
import { ChatDemo } from "@/components/interactive/chat-demo";

export default function DemoPage() {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden selection:bg-primary/20 selection:text-primary">
      <Navbar />
      <main className="pt-20 pb-20 min-h-screen flex flex-col items-center justify-center">
        <div className="container mx-auto px-6 max-w-5xl">
          <div className="text-center mb-12">
             <h1 className="text-4xl md:text-5xl font-heading font-bold text-primary mb-4">
               Try Finance Lab
             </h1>
             <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
               Experience the power of conversational financial modeling. Ask questions, run scenarios, and audit your models in real-time.
             </p>
          </div>
          
          <div className="w-full">
            <ChatDemo />
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
