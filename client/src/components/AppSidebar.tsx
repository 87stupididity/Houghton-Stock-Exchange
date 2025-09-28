import { BarChart3, Home, TrendingUp, Building2, Settings, Plus, History } from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import { useTheme } from "@/contexts/ThemeContext";
import { Badge } from "@/components/ui/badge";

// Navigation items based on complexity
const getMenuItems = (complexity: string) => {
  const baseItems = [
    {
      title: "Dashboard",
      url: "#dashboard",
      icon: Home,
    },
    {
      title: "Portfolio",
      url: "#portfolio",
      icon: TrendingUp,
    },
    {
      title: "Market",
      url: "#market",
      icon: BarChart3,
    },
  ];
  
  if (complexity === "intermediate" || complexity === "expert") {
    baseItems.push(
      {
        title: "Companies",
        url: "#companies",
        icon: Building2,
      },
      {
        title: "Create Stock",
        url: "#create",
        icon: Plus,
      }
    );
  }
  
  if (complexity === "expert") {
    baseItems.push(
      {
        title: "History",
        url: "#history",
        icon: History,
      },
      {
        title: "API Settings",
        url: "#api",
        icon: Settings,
      }
    );
  }
  
  return baseItems;
};

export function AppSidebar() {
  const { layoutComplexity } = useTheme();
  const items = getMenuItems(layoutComplexity);
  
  return (
    <Sidebar>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel className="flex items-center gap-2">
            <BarChart3 className="h-4 w-4" />
            Houghton Stock Exchange
            <Badge variant="secondary" className="text-xs">
              {layoutComplexity}
            </Badge>
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {items.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild>
                    <a 
                      href={item.url}
                      onClick={(e) => {
                        e.preventDefault();
                        console.log(`Navigate to ${item.title}`);
                      }}
                      data-testid={`link-${item.title.toLowerCase().replace(/\s+/g, '-')}`}
                    >
                      <item.icon />
                      <span>{item.title}</span>
                    </a>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
        
        {/* Mock user stats */}
        <SidebarGroup>
          <SidebarGroupLabel>Account</SidebarGroupLabel>
          <SidebarGroupContent>
            <div className="px-2 py-1 space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Cash:</span>
                <span className="font-mono font-bold">$25,340.00</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Portfolio:</span>
                <span className="font-mono font-bold text-primary">$127,563.45</span>
              </div>
            </div>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}