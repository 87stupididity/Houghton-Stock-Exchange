import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Sun, Moon, Monitor, Settings } from "lucide-react";
import { useTheme } from "@/contexts/ThemeContext";

export function ThemeToggle() {
  const { theme, layoutComplexity, setTheme, setLayoutComplexity } = useTheme();
  
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon" data-testid="button-theme-toggle">
          {theme === "light" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          <span className="sr-only">Toggle theme and layout</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-56">
        <div className="px-2 py-1 text-sm font-semibold">Theme</div>
        <DropdownMenuItem onClick={() => setTheme("light")} data-testid="menu-theme-light">
          <Sun className="mr-2 h-4 w-4" />
          Light
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => setTheme("dark")} data-testid="menu-theme-dark">
          <Moon className="mr-2 h-4 w-4" />
          Dark
        </DropdownMenuItem>
        <div className="border-t my-1"></div>
        <div className="px-2 py-1 text-sm font-semibold">Layout</div>
        <DropdownMenuItem onClick={() => setLayoutComplexity("simple")} data-testid="menu-layout-simple">
          <Monitor className="mr-2 h-4 w-4" />
          Simple
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => setLayoutComplexity("intermediate")} data-testid="menu-layout-intermediate">
          <Settings className="mr-2 h-4 w-4" />
          Intermediate
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => setLayoutComplexity("expert")} data-testid="menu-layout-expert">
          <Settings className="mr-2 h-4 w-4" />
          Expert
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}