import { useState } from "react";
import { Link } from "wouter";
import { 
  LayoutDashboard, 
  MessageSquare, 
  PieChart, 
  Settings, 
  FileText, 
  Bell, 
  Search,
  Menu,
  ChevronRight,
  Home,
  CreditCard,
  TrendingUp,
  Users
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { ChatDemo } from "@/components/interactive/chat-demo";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarProvider,
  SidebarTrigger,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarGroupContent,
} from "@/components/ui/sidebar";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";

export default function DemoPage() {
  const [activeTab, setActiveTab] = useState("chat");

  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full bg-[#fcfdfc]">
        <AppSidebar activeTab={activeTab} setActiveTab={setActiveTab} />
        
        <div className="flex-1 flex flex-col min-w-0">
          {/* Top Navigation Bar */}
          <header className="sticky top-0 z-10 flex h-14 items-center gap-4 border-b bg-white/80 backdrop-blur-md px-6">
            <SidebarTrigger />
            <Separator orientation="vertical" className="h-6" />
            <Breadcrumb>
              <BreadcrumbList>
                <BreadcrumbItem>
                  <BreadcrumbLink href="/" className="flex items-center gap-1">
                    <Home className="h-3 w-3" />
                    Home
                  </BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                  <BreadcrumbLink>Product</BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                  <BreadcrumbPage>Interactive Demo</BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
            
            <div className="ml-auto flex items-center gap-3">
              <div className="relative hidden md:block">
                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                  type="search"
                  placeholder="Search assets..."
                  className="w-64 rounded-full bg-background pl-9 h-9 text-sm"
                />
              </div>
              <Button variant="ghost" size="icon" className="text-muted-foreground">
                <Bell className="h-5 w-5" />
              </Button>
              <div className="h-8 w-8 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center text-xs font-bold text-primary">
                JD
              </div>
            </div>
          </header>

          {/* Main Content Area */}
          <main className="flex-1 p-6 overflow-hidden flex flex-col">
            <div className="max-w-6xl mx-auto w-full h-full flex flex-col gap-6">
              
              <div className="flex items-center justify-between">
                <div>
                  <h1 className="text-2xl font-heading font-semibold text-primary">Financial Assistant</h1>
                  <p className="text-muted-foreground text-sm mt-1">
                    Interactive audit and modeling session • Q3_Financial_Model_v4.xlsx
                  </p>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" className="h-9 gap-2">
                    <FileText className="h-4 w-4" />
                    Export Report
                  </Button>
                  <Button size="sm" className="h-9 gap-2">
                    <Users className="h-4 w-4" />
                    Share Session
                  </Button>
                </div>
              </div>

              {/* The Chat Interface */}
              <div className="flex-1 min-h-[600px] relative">
                {/* We wrap the existing ChatDemo to fit our layout */}
                <div className="absolute inset-0">
                  <ChatDemo />
                </div>
              </div>

              {/* Quick Stats / Footer Info */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 pt-4">
                <StatCard 
                  label="Model Accuracy" 
                  value="98.2%" 
                  trend="+0.4%" 
                  trendUp={true} 
                  icon={TrendingUp}
                />
                <StatCard 
                  label="Linked Data Sources" 
                  value="12 Active" 
                  trend="All Synced" 
                  trendUp={true}
                  icon={CreditCard}
                />
                <StatCard 
                  label="Audit Flags" 
                  value="3 Detected" 
                  trend="Needs Review" 
                  trendUp={false}
                  icon={FileText}
                />
                <StatCard 
                  label="Cloud Usage" 
                  value="240 MB" 
                  trend="12% of Limit" 
                  trendUp={true}
                  icon={Settings}
                />
              </div>

            </div>
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}

function AppSidebar({ activeTab, setActiveTab }: { activeTab: string, setActiveTab: (v: string) => void }) {
  return (
    <Sidebar collapsible="icon" className="border-r border-gray-200">
      <SidebarHeader className="h-14 flex items-center justify-center border-b px-4">
        <div className="flex items-center gap-2 font-heading font-bold text-xl text-primary w-full group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:px-0">
          <div className="h-8 w-8 rounded-lg bg-primary text-primary-foreground flex items-center justify-center shrink-0">
            FL
          </div>
          <span className="group-data-[collapsible=icon]:hidden">FinanceLab</span>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Platform</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton isActive={activeTab === "dashboard"} onClick={() => setActiveTab("dashboard")}>
                  <LayoutDashboard />
                  <span>Dashboard</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton isActive={activeTab === "chat"} onClick={() => setActiveTab("chat")}>
                  <MessageSquare />
                  <span>Assistant</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton isActive={activeTab === "analytics"} onClick={() => setActiveTab("analytics")}>
                  <PieChart />
                  <span>Analytics</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup>
          <SidebarGroupLabel>Recent Files</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton>
                  <FileText className="text-muted-foreground" />
                  <span>Q3_Financial_Model</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton>
                  <FileText className="text-muted-foreground" />
                  <span>Merger_Analysis_v2</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton>
                  <FileText className="text-muted-foreground" />
                  <span>Cap_Table_2025</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton>
              <Settings />
              <span>Settings</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}

function StatCard({ label, value, trend, trendUp, icon: Icon }: any) {
  return (
    <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm flex items-start justify-between">
      <div>
        <p className="text-xs font-medium text-muted-foreground">{label}</p>
        <h4 className="text-lg font-bold text-primary mt-1">{value}</h4>
        <div className={`flex items-center gap-1 mt-1 text-xs font-medium ${trendUp ? 'text-emerald-600' : 'text-amber-600'}`}>
          {trendUp ? <TrendingUp size={12} /> : <AlertCircle size={12} />}
          <span>{trend}</span>
        </div>
      </div>
      <div className="p-2 bg-gray-50 rounded-lg text-gray-500">
        <Icon size={16} />
      </div>
    </div>
  );
}

import { AlertCircle } from "lucide-react";
