import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, Bot, User, Sparkles, TrendingUp, DollarSign, Percent } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
}

const MOCK_DATA = {
  revenue: "12,500,000",
  growth: "15.0%",
  interest: "5.0%",
  ebitda: "3,200,000"
};

export function ChatDemo() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      role: "assistant",
      content: "Welcome. I'm connected to your Q3 Financial Model. I can run scenarios, update assumptions, or audit formulas. How can I help?",
      timestamp: new Date()
    }
  ]);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [modelData, setModelData] = useState(MOCK_DATA);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleSendMessage = (content: string) => {
    if (!content.trim()) return;

    const newMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: content,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, newMessage]);
    setInputValue("");
    setIsTyping(true);

    // Simulate bot response logic
    setTimeout(() => {
      let responseContent = "I've processed that request.";
      
      if (content.toLowerCase().includes("interest rate") && content.includes("8%")) {
        setModelData(prev => ({ ...prev, interest: "8.0%" }));
        responseContent = "I've updated the interest rate assumption to 8%. This sensitivity change reduced the projected EBITDA by approximately $140k. Would you like to see the full impact analysis?";
      } else if (content.toLowerCase().includes("growth")) {
        responseContent = "I can adjust the growth assumptions. The current base case is 15% YoY. What scenario would you like to run?";
      } else {
        responseContent = "I understand. I'm running that scenario through the model now. The updated outputs will be reflected in your dashboard shortly.";
      }

      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: responseContent,
        timestamp: new Date()
      };

      setMessages(prev => [...prev, botMessage]);
      setIsTyping(false);
    }, 1500);
  };

  const suggestions = [
    "Change interest rate to 8%",
    "Run a recession scenario",
    "What is the impact of 20% growth?"
  ];

  return (
    <div className="grid lg:grid-cols-2 gap-6 h-[600px] w-full max-w-5xl mx-auto">
      {/* Left: Chat Interface */}
      <Card className="flex flex-col h-full bg-card/50 backdrop-blur-sm border-white/10 overflow-hidden shadow-2xl">
        <div className="p-4 border-b border-white/10 flex items-center justify-between bg-white/5">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            <span className="text-sm font-medium text-white/80">Model Assistant Active</span>
          </div>
          <span className="text-xs text-muted-foreground font-mono">v2.4.0</span>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.map((msg) => (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              key={msg.id}
              className={`flex gap-3 ${msg.role === "user" ? "flex-row-reverse" : ""}`}
            >
              <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
                msg.role === "user" ? "bg-primary/20 text-primary" : "bg-white/10 text-white"
              }`}>
                {msg.role === "user" ? <User size={14} /> : <Bot size={14} />}
              </div>
              <div className={`max-w-[80%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                msg.role === "user" 
                  ? "bg-primary text-primary-foreground" 
                  : "bg-white/5 border border-white/10 text-slate-200"
              }`}>
                {msg.content}
              </div>
            </motion.div>
          ))}
          
          {isTyping && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex gap-3">
              <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center shrink-0">
                <Bot size={14} className="text-white" />
              </div>
              <div className="bg-white/5 border border-white/10 rounded-2xl px-4 py-3 flex gap-1 items-center">
                <span className="w-1.5 h-1.5 bg-white/40 rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                <span className="w-1.5 h-1.5 bg-white/40 rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                <span className="w-1.5 h-1.5 bg-white/40 rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
              </div>
            </motion.div>
          )}
          <div ref={messagesEndRef} />
        </div>

        <div className="p-4 bg-white/5 border-t border-white/10 space-y-4">
          <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-none">
            {suggestions.map((suggestion) => (
              <button
                key={suggestion}
                onClick={() => handleSendMessage(suggestion)}
                className="text-xs whitespace-nowrap px-3 py-1.5 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-slate-300 transition-colors"
              >
                {suggestion}
              </button>
            ))}
          </div>
          <form 
            onSubmit={(e) => { e.preventDefault(); handleSendMessage(inputValue); }}
            className="flex gap-2 relative"
          >
            <Input
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Ask your model to run a scenario..."
              className="bg-black/20 border-white/10 text-white placeholder:text-slate-500 pr-10 focus-visible:ring-primary/50"
            />
            <Button 
              type="submit" 
              size="icon" 
              className="absolute right-1 top-1 h-8 w-8 bg-primary text-primary-foreground hover:bg-primary/90"
              disabled={!inputValue.trim() || isTyping}
            >
              <Send size={14} />
            </Button>
          </form>
        </div>
      </Card>

      {/* Right: Live Model Data Visualization */}
      <div className="hidden lg:flex flex-col gap-4">
        <Card className="flex-1 bg-white/5 border-white/10 p-6 backdrop-blur-sm relative overflow-hidden group">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
          
          <div className="flex items-center justify-between mb-8">
            <h3 className="font-heading text-lg font-medium text-white flex items-center gap-2">
              <TrendingUp className="text-primary" size={20} />
              Key Assumptions
            </h3>
            <span className="text-xs font-mono text-green-400 bg-green-400/10 px-2 py-1 rounded">Live Connected</span>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="p-4 rounded-xl bg-black/20 border border-white/5">
              <p className="text-xs text-muted-foreground mb-1 flex items-center gap-1">
                <DollarSign size={12} /> Revenue Base
              </p>
              <p className="text-2xl font-mono text-white">{modelData.revenue}</p>
            </div>
            <div className="p-4 rounded-xl bg-black/20 border border-white/5">
              <p className="text-xs text-muted-foreground mb-1 flex items-center gap-1">
                <Percent size={12} /> Growth Rate
              </p>
              <p className="text-2xl font-mono text-white">{modelData.growth}</p>
            </div>
            <div className="p-4 rounded-xl bg-black/20 border border-white/5 relative overflow-hidden">
               <motion.div 
                 key={modelData.interest}
                 initial={{ backgroundColor: "rgba(45, 212, 191, 0.2)" }}
                 animate={{ backgroundColor: "transparent" }}
                 transition={{ duration: 1 }}
                 className="absolute inset-0 pointer-events-none"
               />
              <p className="text-xs text-muted-foreground mb-1 flex items-center gap-1">
                <Percent size={12} /> Interest Rate
              </p>
              <p className="text-2xl font-mono text-primary font-bold">{modelData.interest}</p>
            </div>
            <div className="p-4 rounded-xl bg-black/20 border border-white/5">
              <p className="text-xs text-muted-foreground mb-1 flex items-center gap-1">
                <DollarSign size={12} /> EBITDA
              </p>
              <p className="text-2xl font-mono text-white">{modelData.ebitda}</p>
            </div>
          </div>

          <div className="mt-8 pt-8 border-t border-white/10">
            <h4 className="text-sm font-medium text-white mb-4 flex items-center gap-2">
              <Sparkles size={14} className="text-purple-400" />
              AI Sensitivity Analysis
            </h4>
            <div className="space-y-3">
              <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                <div className="h-full bg-primary w-[75%]" />
              </div>
              <div className="flex justify-between text-xs text-muted-foreground font-mono">
                <span>Base Case</span>
                <span>Optimistic</span>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}