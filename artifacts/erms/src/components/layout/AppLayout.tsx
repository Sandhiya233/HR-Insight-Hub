import { Link, useLocation } from "wouter";
import { LayoutDashboard, Users, TrendingUp, Target, Shield, Settings, LogOut } from "lucide-react";
import { SidebarProvider, Sidebar, SidebarContent, SidebarGroup, SidebarGroupContent, SidebarGroupLabel, SidebarMenu, SidebarMenuButton, SidebarMenuItem, SidebarHeader, SidebarFooter } from "@/components/ui/sidebar";
import { Button } from "@/components/ui/button";
import { HRChatbot } from "@/components/widgets/HRChatbot";
import { VoiceCommand } from "@/components/widgets/VoiceCommand";

export function AppLayout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();

  const navigation = [
    { name: "Dashboard", href: "/", icon: LayoutDashboard },
    { name: "Employees", href: "/employees", icon: Users },
    { name: "Performance Insights", href: "/performance", icon: TrendingUp },
    { name: "Skill Analysis", href: "/skills", icon: Target },
  ];

  return (
    <SidebarProvider style={{ "--sidebar-width": "16rem", "--sidebar-width-icon": "4rem" } as React.CSSProperties}>
      <div className="flex h-screen w-full bg-background overflow-hidden">
        <Sidebar variant="sidebar" className="border-r border-border">
          <SidebarHeader className="py-6 px-4">
            <div className="flex items-center gap-3 px-2">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center shrink-0">
                <Shield className="w-5 h-5 text-primary-foreground" />
              </div>
              <span className="font-display font-bold text-lg text-foreground tracking-tight">ERMS Suite</span>
            </div>
          </SidebarHeader>

          <SidebarContent>
            <SidebarGroup>
              <SidebarGroupLabel className="text-xs uppercase tracking-wider mb-2 font-semibold">Core Modules</SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu className="gap-1">
                  {navigation.map((item) => {
                    const isActive = location === item.href;
                    return (
                      <SidebarMenuItem key={item.name}>
                        <SidebarMenuButton asChild isActive={isActive} className="px-3 py-2.5 h-auto transition-colors font-medium">
                          <Link href={item.href}>
                            <item.icon className={`w-4 h-4 ${isActive ? 'text-primary' : 'text-muted-foreground'}`} />
                            <span className={isActive ? 'text-foreground' : 'text-muted-foreground'}>{item.name}</span>
                          </Link>
                        </SidebarMenuButton>
                      </SidebarMenuItem>
                    );
                  })}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          </SidebarContent>

          <SidebarFooter className="p-4">
            <div className="flex flex-col gap-2">
              <Button variant="ghost" className="w-full justify-start text-muted-foreground hover:text-foreground hover:bg-muted/50">
                <Settings className="w-4 h-4 mr-2" /> Settings
              </Button>
              <Button variant="ghost" className="w-full justify-start text-muted-foreground hover:text-destructive hover:bg-destructive/10">
                <LogOut className="w-4 h-4 mr-2" /> Log Out
              </Button>
            </div>
          </SidebarFooter>
        </Sidebar>

        <div className="flex-1 flex flex-col min-w-0">
          <header className="h-16 flex items-center justify-between px-8 border-b border-border/50 bg-background/95 backdrop-blur z-10 shrink-0">
            <div className="flex-1" />
            <div className="flex items-center gap-4">
              <VoiceCommand />
              <div className="flex items-center gap-3 pl-4 border-l border-border">
                <div className="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center border border-primary/20">
                  <span className="text-sm font-bold text-primary">HR</span>
                </div>
                <div className="hidden md:block text-sm">
                  <p className="font-semibold text-foreground leading-none">Admin User</p>
                  <p className="text-muted-foreground text-xs mt-1">HR Department</p>
                </div>
              </div>
            </div>
          </header>

          <main className="flex-1 overflow-y-auto bg-slate-50/50 dark:bg-transparent">
            {children}
          </main>
        </div>
        
        <HRChatbot />
      </div>
    </SidebarProvider>
  );
}
