import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, Terminal, User, TrendingUp, AlertCircle, CheckCircle2, ChevronRight, BarChart3, Activity, MoreHorizontal, Phone, Video } from "lucide-react";
import { FaSlack, FaMicrosoft, FaWhatsapp, FaTelegramPlane } from "react-icons/fa";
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

type Channel = 'slack' | 'teams' | 'whatsapp';

export function ChatDemo() {
  const [activeChannel, setActiveChannel] = useState<Channel>('slack');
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
  }, [messages, isTyping, activeChannel]);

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

  const getChannelStyles = () => {
    switch (activeChannel) {
      case 'slack':
        return {
          headerBg: "bg-[#350d36]",
          headerText: "text-white",
          sidebar: "bg-[#3F0E40]", 
          accent: "bg-[#007a5a]",
          messageUserBg: "bg-white border-gray-200",
          messageBotBg: "bg-gray-50 border-gray-100",
          font: "font-sans"
        };
      case 'teams':
        return {
          headerBg: "bg-[#464775]", // Teams purple
          headerText: "text-white",
          sidebar: "bg-[#f0f0f0]",
          accent: "bg-[#6264A7]",
          messageUserBg: "bg-[#E8EBFA] border-transparent",
          messageBotBg: "bg-white border-gray-200",
          font: "font-sans"
        };
      case 'whatsapp':
        return {
          headerBg: "bg-[#008069]", // WhatsApp Green
          headerText: "text-white",
          sidebar: "bg-[#ffffff]",
          accent: "bg-[#25D366]",
          messageUserBg: "bg-[#d9fdd3] border-transparent shadow-sm",
          messageBotBg: "bg-white border-gray-100 shadow-sm",
          font: "font-sans"
        };
    }
  };

  const styles = getChannelStyles();

  return (
    <div className="grid lg:grid-cols-12 gap-0 h-[650px] w-full max-w-6xl mx-auto border border-gray-200 shadow-xl bg-white rounded-sm overflow-hidden font-sans">
      
      {/* Left: Chat / Command Interface */}
      <div className="lg:col-span-7 flex flex-col h-full bg-[#f8f9fa] relative z-10 transition-colors duration-300">
        
        {/* Channel Switcher Tabs */}
        <div className="flex items-center gap-1 p-2 bg-gray-100/50 border-b border-gray-200">
          <button 
            onClick={() => setActiveChannel('slack')}
            className={`flex items-center gap-2 px-3 py-1.5 rounded text-xs font-medium transition-all ${activeChannel === 'slack' ? 'bg-white shadow-sm text-gray-900' : 'text-gray-500 hover:text-gray-900'}`}
          >
            <FaSlack size={14} className={activeChannel === 'slack' ? 'text-[#E01E5A]' : ''} />
            Slack
          </button>
          <button 
            onClick={() => setActiveChannel('teams')}
            className={`flex items-center gap-2 px-3 py-1.5 rounded text-xs font-medium transition-all ${activeChannel === 'teams' ? 'bg-white shadow-sm text-gray-900' : 'text-gray-500 hover:text-gray-900'}`}
          >
            <FaMicrosoft size={14} className={activeChannel === 'teams' ? 'text-[#6264A7]' : ''} />
            Teams
          </button>
           <button 
            onClick={() => setActiveChannel('whatsapp')}
            className={`flex items-center gap-2 px-3 py-1.5 rounded text-xs font-medium transition-all ${activeChannel === 'whatsapp' ? 'bg-white shadow-sm text-gray-900' : 'text-gray-500 hover:text-gray-900'}`}
          >
            <FaWhatsapp size={14} className={activeChannel === 'whatsapp' ? 'text-[#25D366]' : ''} />
            WhatsApp
          </button>
        </div>

        {/* App Header */}
        <div className={`px-4 py-3 flex items-center justify-between shadow-sm transition-colors duration-300 ${styles.headerBg} ${styles.headerText}`}>
          <div className="flex items-center gap-3">
             <div className="relative">
               <div className="w-9 h-9 rounded-md bg-white/10 flex items-center justify-center text-white font-bold border border-white/20">
                 FL
               </div>
               <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-green-400 border-2 border-transparent"></span>
             </div>
            <div>
              <span className="text-sm font-bold block leading-tight">Finance Lab</span>
              <span className="text-[11px] opacity-80 flex items-center gap-1">
                 {activeChannel === 'slack' && <span className="opacity-70">APP</span>}
                 {activeChannel === 'teams' && <span className="opacity-70">Bot</span>}
                 {activeChannel === 'whatsapp' && <span className="opacity-70">Business Account</span>}
                 • Active now
              </span>
            </div>
          </div>
          <div className="flex items-center gap-3 opacity-80">
            <Phone size={16} />
            <Video size={16} />
            <MoreHorizontal size={16} />
          </div>
        </div>

        {/* Chat Area */}
        <div className={`flex-1 overflow-y-auto p-4 space-y-4 ${activeChannel === 'whatsapp' ? 'bg-[#efeae2] bg-opacity-50' : 'bg-white'}`}>
          {/* WhatsApp Background Pattern */}
          {activeChannel === 'whatsapp' && (
             <div className="absolute inset-0 opacity-[0.06] pointer-events-none z-0" style={{ backgroundImage: "url('https://user-images.githubusercontent.com/15075759/28719144-86dc0f70-73b1-11e7-911d-60d70fcded21.png')" }}></div>
          )}

          <div className="relative z-10 space-y-4">
            <div className="flex justify-center my-4">
              <span className="text-[10px] bg-gray-100 text-gray-500 px-2 py-1 rounded-full border border-gray-200">
                Today, {new Date().toLocaleDateString()}
              </span>
            </div>

            <AnimatePresence mode="popLayout">
            {messages.map((msg) => (
              <motion.div
                initial={{ opacity: 0, y: 10, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                key={msg.id}
                className={`flex gap-3 ${msg.role === "user" ? "justify-end" : "justify-start"}`}
              >
                {msg.role === "assistant" && activeChannel !== 'whatsapp' && (
                   <div className="w-8 h-8 rounded bg-gradient-to-br from-primary to-primary/80 flex items-center justify-center text-white text-xs font-bold shrink-0 mt-0.5">
                     FL
                   </div>
                )}
                
                <div className={`max-w-[85%] ${msg.role === "user" ? "items-end" : "items-start"}`}>
                   {activeChannel !== 'whatsapp' && msg.role === 'assistant' && (
                     <span className="text-[11px] font-bold text-gray-900 mb-1 block">Finance Lab <span className="text-gray-400 font-normal ml-1">10:42 AM</span></span>
                   )}
                   
                  <div className={`rounded-lg px-4 py-2.5 text-sm leading-relaxed relative group shadow-sm ${
                    msg.role === "user" 
                      ? styles.messageUserBg + " rounded-tr-none"
                      : styles.messageBotBg + " rounded-tl-none"
                  }`}>
                    {msg.content.split('\n').map((line, i) => (
                      <p key={i} className={i > 0 ? "mt-1" : ""}>{line}</p>
                    ))}
                    
                    {msg.type === "audit" && (
                      <div className="mt-3 pt-2 border-t border-gray-200/50 flex flex-col gap-2">
                         <div className="flex items-center gap-2 text-amber-700 text-xs font-medium bg-amber-50 p-2 rounded border border-amber-100">
                           <AlertCircle size={12} />
                           <span>Circular Reference: Debt_Schedule</span>
                         </div>
                         <div className="flex items-center gap-2 text-red-700 text-xs font-medium bg-red-50 p-2 rounded border border-red-100">
                           <AlertCircle size={12} />
                           <span>Hardcoded Value: Cell C15</span>
                         </div>
                      </div>
                    )}

                    {msg.type === "update" && (
                      <div className="mt-3 flex items-center gap-2 text-emerald-700 text-xs font-medium bg-emerald-50 p-2 rounded border border-emerald-100">
                         <CheckCircle2 size={12} />
                         <span>Model Updated Successfully</span>
                      </div>
                    )}

                    {activeChannel === 'whatsapp' && (
                      <span className="text-[9px] text-gray-400 flex justify-end mt-1 gap-1 items-center">
                        {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        {msg.role === 'user' && <CheckCircle2 size={10} className="text-blue-500" />}
                      </span>
                    )}
                  </div>
                </div>
                
                {msg.role === "user" && activeChannel !== 'whatsapp' && (
                   <div className="w-8 h-8 rounded bg-gray-200 flex items-center justify-center text-gray-600 text-xs font-bold shrink-0 mt-0.5">
                     You
                   </div>
                )}
              </motion.div>
            ))}
            </AnimatePresence>
            
            {isTyping && (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex gap-3 items-end"
              >
                {activeChannel !== 'whatsapp' && (
                   <div className="w-8 h-8 rounded bg-gradient-to-br from-primary to-primary/80 flex items-center justify-center text-white text-xs font-bold shrink-0">
                     FL
                   </div>
                )}
                <div className={`${styles.messageBotBg} px-4 py-3 rounded-2xl rounded-tl-none shadow-sm flex gap-1 items-center`}>
                  <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-pulse" />
                  <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-pulse delay-100" />
                  <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-pulse delay-200" />
                </div>
              </motion.div>
            )}
            <div ref={messagesEndRef} />
          </div>
        </div>

        {/* Input Area */}
        <div className="p-4 bg-white border-t border-gray-100 relative z-20">
          <div className="flex gap-2 overflow-x-auto pb-3 mb-2 scrollbar-none">
            {suggestions.map((suggestion) => (
              <button
                key={suggestion}
                onClick={() => handleSendMessage(suggestion)}
                className="text-xs font-medium whitespace-nowrap px-3 py-1.5 rounded-full bg-gray-50 hover:bg-gray-100 border border-gray-200 text-gray-600 transition-all flex items-center gap-1.5"
              >
                <ChevronRight size={10} className="text-primary" />
                {suggestion}
              </button>
            ))}
          </div>
          <form 
            onSubmit={(e) => { e.preventDefault(); handleSendMessage(inputValue); }}
            className="flex gap-2 relative items-center"
          >
            <div className="flex-1 relative">
               <Input
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder={`Message Finance Lab on ${activeChannel === 'slack' ? 'Slack' : activeChannel === 'teams' ? 'Teams' : 'WhatsApp'}...`}
                className={`bg-gray-50 border-gray-200 text-gray-900 placeholder:text-gray-400 focus-visible:ring-1 focus-visible:ring-gray-300 focus-visible:border-gray-300 shadow-sm h-11 rounded-xl pr-10`}
              />
            </div>
            <Button 
              type="submit" 
              size="icon" 
              className={`h-11 w-11 ${activeChannel === 'slack' ? 'bg-[#007a5a]' : activeChannel === 'teams' ? 'bg-[#6264A7]' : 'bg-[#25D366]'} text-white hover:opacity-90 rounded-xl shrink-0 transition-colors`}
              disabled={!inputValue.trim() || isTyping}
            >
              <Send size={18} />
            </Button>
          </form>
        </div>
      </div>

      {/* Right: Live Model Data Visualization (Unchanged logic, minor styling tweaks if needed) */}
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