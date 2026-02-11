import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { Send, Terminal, User, TrendingUp, AlertCircle, CheckCircle2, ChevronRight, BarChart3, Activity } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
  type?: "text" | "audit" | "update";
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
      content: "System initialized. Connected to Q3_Financial_Model_v4.xlsx. Ready for audit and scenario commands.",
      timestamp: new Date(),
      type: "text"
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

    setTimeout(() => {
      let responseContent = "Command processed successfully.";
      let type: "text" | "audit" | "update" = "text";
      
      if (content.toLowerCase().includes("interest rate") && content.includes("8%")) {
        setModelData(prev => ({ ...prev, interest: "8.0%" }));
        responseContent = "Updated assumption: Interest Rate set to 8.0%. \nImpact Analysis: EBITDA delta -$140k. \nRecalculating dependent cells...";
        type = "update";
      } else if (content.toLowerCase().includes("audit")) {
        responseContent = "Audit complete. Found 2 circular references in Sheet 'Debt_Schedule'. 1 hardcoded value in 'Revenue_Build' (Cell C15).";
        type = "audit";
      } else {
        responseContent = "Scenario parameters accepted. Running Monte Carlo simulation (1000 iterations)...";
        type = "text";
      }

      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: responseContent,
        timestamp: new Date(),
        type
      };

      setMessages(prev => [...prev, botMessage]);
      setIsTyping(false);
    }, 1200);
  };

  const suggestions = [
    "Set interest rate to 8%",
    "Audit Debt Schedule for errors",
    "Run downside scenario (-20% rev)"
  ];

  return (
    <div className="grid lg:grid-cols-12 gap-0 h-[650px] w-full max-w-6xl mx-auto border border-gray-200 shadow-xl bg-white rounded-sm overflow-hidden">
      
      {/* Left: Chat / Command Interface */}
      <div className="lg:col-span-7 flex flex-col h-full bg-white relative z-10">
        <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between bg-white">
          <div className="flex items-center gap-3">
            <div className="w-2 h-2 rounded-full bg-emerald-500" />
            <div>
              <span className="text-sm font-semibold text-gray-900 block">Command Center</span>
              <span className="text-xs text-gray-500 font-mono">Connected: Project_Alpha_DCF.xlsx</span>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="px-2 py-1 bg-gray-50 border border-gray-100 rounded text-[10px] font-mono text-gray-500 uppercase tracking-wider">Secure Connection</span>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-gray-50/50">
          {messages.map((msg) => (
            <motion.div
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              key={msg.id}
              className={`flex gap-4 ${msg.role === "user" ? "flex-row-reverse" : ""}`}
            >
              <div className={`w-8 h-8 rounded-sm flex items-center justify-center shrink-0 border shadow-sm ${
                msg.role === "user" ? "bg-white border-gray-200 text-gray-700" : "bg-primary text-white border-primary"
              }`}>
                {msg.role === "user" ? <User size={14} /> : <Terminal size={14} />}
              </div>
              
              <div className={`max-w-[85%] ${msg.role === "user" ? "items-end flex flex-col" : ""}`}>
                <div className={`rounded-sm px-5 py-3 text-sm leading-relaxed border shadow-sm ${
                  msg.role === "user" 
                    ? "bg-white border-gray-200 text-gray-800" 
                    : "bg-white border-gray-200 text-gray-800"
                }`}>
                  {msg.content.split('\n').map((line, i) => (
                    <p key={i} className={i > 0 ? "mt-1" : ""}>{line}</p>
                  ))}
                  
                  {msg.type === "audit" && (
                    <div className="mt-3 pt-3 border-t border-gray-100 flex flex-col gap-2">
                       <div className="flex items-center gap-2 text-amber-600 text-xs font-medium bg-amber-50 p-2 rounded-sm border border-amber-100">
                         <AlertCircle size={12} />
                         <span>Circular Reference Detected: Sheet 'Debt_Schedule'</span>
                       </div>
                       <div className="flex items-center gap-2 text-red-600 text-xs font-medium bg-red-50 p-2 rounded-sm border border-red-100">
                         <AlertCircle size={12} />
                         <span>Hardcoded Value: Cell C15</span>
                       </div>
                    </div>
                  )}

                  {msg.type === "update" && (
                    <div className="mt-3 flex items-center gap-2 text-emerald-600 text-xs font-medium bg-emerald-50 p-2 rounded-sm border border-emerald-100">
                       <CheckCircle2 size={12} />
                       <span>Model Updated Successfully</span>
                    </div>
                  )}
                </div>
                <span className="text-[10px] text-gray-400 mt-1 block px-1">
                  {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </span>
              </div>
            </motion.div>
          ))}
          
          {isTyping && (
            <div className="flex gap-4">
              <div className="w-8 h-8 rounded-sm bg-primary flex items-center justify-center shrink-0">
                <Terminal size={14} className="text-white" />
              </div>
              <div className="bg-white border border-gray-200 rounded-sm px-4 py-3 flex gap-1 items-center shadow-sm">
                <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-pulse" />
                <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-pulse delay-100" />
                <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-pulse delay-200" />
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        <div className="p-4 bg-white border-t border-gray-100">
          <div className="flex gap-2 overflow-x-auto pb-3 mb-2 scrollbar-none">
            {suggestions.map((suggestion) => (
              <button
                key={suggestion}
                onClick={() => handleSendMessage(suggestion)}
                className="text-xs font-medium whitespace-nowrap px-3 py-1.5 rounded-sm bg-gray-50 hover:bg-gray-100 border border-gray-200 text-gray-600 transition-all flex items-center gap-1.5"
              >
                <ChevronRight size={10} className="text-primary" />
                {suggestion}
              </button>
            ))}
          </div>
          <form 
            onSubmit={(e) => { e.preventDefault(); handleSendMessage(inputValue); }}
            className="flex gap-3 relative"
          >
            <Input
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Enter command or query..."
              className="bg-white border-gray-200 text-gray-900 placeholder:text-gray-400 focus-visible:ring-gray-200 focus-visible:border-primary shadow-sm h-11"
            />
            <Button 
              type="submit" 
              size="icon" 
              className="h-11 w-11 bg-primary text-white hover:bg-primary/90 rounded-sm shrink-0"
              disabled={!inputValue.trim() || isTyping}
            >
              <Send size={16} />
            </Button>
          </form>
        </div>
      </div>

      {/* Right: Live Model Data Visualization */}
      <div className="lg:col-span-5 bg-gray-50 border-l border-gray-200 flex flex-col relative overflow-hidden">
        {/* Decorative Grid Background */}
        <div className="absolute inset-0 z-0 opacity-[0.03]" 
          style={{ backgroundImage: "linear-gradient(#000 1px, transparent 1px), linear-gradient(90deg, #000 1px, transparent 1px)", backgroundSize: "20px 20px" }}
        />

        <div className="p-6 border-b border-gray-200 bg-white/50 backdrop-blur-sm z-10 flex items-center justify-between">
          <h3 className="font-heading font-semibold text-gray-900 flex items-center gap-2">
            <Activity size={16} className="text-primary" />
            Live Model State
          </h3>
          <div className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
            <span className="text-[10px] font-mono text-gray-500 uppercase">Sync Active</span>
          </div>
        </div>

        <div className="p-6 space-y-6 relative z-10">
          <div className="space-y-4">
            <div className="flex items-center justify-between text-xs text-gray-500 uppercase tracking-wider font-semibold mb-2">
              <span>Operating Assumptions</span>
              <span>2024E</span>
            </div>
            
            <div className="bg-white border border-gray-200 rounded-sm p-4 shadow-sm flex items-center justify-between group hover:border-primary/30 transition-colors">
              <div>
                <span className="text-sm font-medium text-gray-600">Total Revenue</span>
                <div className="flex items-center gap-1 mt-1">
                   <BarChart3 size={12} className="text-gray-400" />
                   <span className="text-xs text-gray-400">Base Case</span>
                </div>
              </div>
              <span className="text-xl font-mono font-medium text-gray-900 tracking-tight">${modelData.revenue}</span>
            </div>

            <div className="bg-white border border-gray-200 rounded-sm p-4 shadow-sm flex items-center justify-between group hover:border-primary/30 transition-colors">
              <div>
                <span className="text-sm font-medium text-gray-600">Revenue Growth</span>
                <div className="flex items-center gap-1 mt-1">
                   <TrendingUp size={12} className="text-gray-400" />
                   <span className="text-xs text-gray-400">YoY</span>
                </div>
              </div>
              <span className="text-xl font-mono font-medium text-gray-900 tracking-tight">{modelData.growth}</span>
            </div>

            <div className="bg-white border-2 border-primary/10 rounded-sm p-4 shadow-sm flex items-center justify-between relative overflow-hidden transition-all duration-500">
               <motion.div 
                 key={modelData.interest}
                 initial={{ opacity: 0 }}
                 animate={{ opacity: [0, 0.1, 0] }}
                 transition={{ duration: 1.5 }}
                 className="absolute inset-0 bg-primary pointer-events-none"
               />
              <div>
                <span className="text-sm font-medium text-gray-600">Interest Rate</span>
                <div className="flex items-center gap-1 mt-1">
                   <span className="text-xs text-emerald-600 font-medium bg-emerald-50 px-1.5 py-0.5 rounded">Input</span>
                </div>
              </div>
              <span className="text-xl font-mono font-bold text-primary tracking-tight">{modelData.interest}</span>
            </div>

            <div className="bg-white border border-gray-200 rounded-sm p-4 shadow-sm flex items-center justify-between group hover:border-primary/30 transition-colors">
              <div>
                <span className="text-sm font-medium text-gray-600">Projected EBITDA</span>
                <div className="flex items-center gap-1 mt-1">
                   <span className="text-xs text-gray-400">Margin: 25.6%</span>
                </div>
              </div>
              <span className="text-xl font-mono font-medium text-gray-900 tracking-tight">${modelData.ebitda}</span>
            </div>
          </div>

          <Separator />

          <div>
            <h4 className="text-xs font-semibold text-gray-900 uppercase tracking-wider mb-3">Sensitivity Output</h4>
            <div className="bg-white border border-gray-200 rounded-sm p-3">
              <div className="flex justify-between items-end mb-2">
                 <span className="text-xs text-gray-500">EBITDA Impact</span>
                 <span className="text-xs font-mono font-medium text-red-600">- $140,000</span>
              </div>
              <div className="h-1.5 w-full bg-gray-100 rounded-full overflow-hidden">
                <div className="h-full bg-primary w-[92%]" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}