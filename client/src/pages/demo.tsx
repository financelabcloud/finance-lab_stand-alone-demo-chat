import { ChatDemo } from "@/components/interactive/chat-demo";

export default function DemoPage() {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden selection:bg-primary/20 selection:text-primary flex flex-col items-center justify-center p-6">
      <main className="w-full max-w-5xl">
        <div className="mb-8 text-center">
             <h1 className="text-3xl md:text-4xl font-heading font-bold text-primary">
               Finance Lab Demo
             </h1>
        </div>
        
        <div className="w-full">
          <ChatDemo />
        </div>
      </main>
    </div>
  );
}
