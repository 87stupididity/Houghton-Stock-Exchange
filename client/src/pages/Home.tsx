import { useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useTheme } from "@/contexts/ThemeContext";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/AppSidebar";
import { ThemeToggle } from "@/components/ThemeToggle";
import { Button } from "@/components/ui/button";
import { MarketOverview } from "@/components/MarketOverview";
import { PortfolioCard } from "@/components/PortfolioCard";
import { StockCard } from "@/components/StockCard";
import { HoldingRow } from "@/components/HoldingRow";
import { TradeForm } from "@/components/TradeForm";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { LogOut } from "lucide-react";

export default function Home() {
  const { user } = useAuth();
  const { layoutComplexity } = useTheme();
  const [selectedStock, setSelectedStock] = useState<string | null>(null);
  
  // Mock data for demo //todo: remove mock functionality
  const mockStats = {
    totalCompanies: 47,
    totalVolume: 2456780,
    marketCap: 854300000,
    avgChange: 1.23,
    activeTraders: 156,
  };
  
  const mockPortfolio = {
    totalValue: 127563.45,
    cashBalance: 25340.00,
    totalGainLoss: 7563.45,
    totalGainLossPercent: 6.31,
    totalInvested: 120000.00,
  };
  
  const mockStocks = [
    {
      symbol: "TECH",
      name: "TechCorp Industries",
      price: 142.35,
      change: 2.45,
      changePercent: 1.75,
      volume: 125420,
      sector: "Technology",
    },
    {
      symbol: "BLUE",
      name: "Blue Ocean Ltd",
      price: 58.90,
      change: -1.20,
      changePercent: -2.00,
      volume: 89340,
      sector: "Finance",
    },
    {
      symbol: "GRNE",
      name: "Green Energy Co",
      price: 93.77,
      change: 0.00,
      changePercent: 0.00,
      volume: 45230,
      sector: "Energy",
    },
    {
      symbol: "AERO",
      name: "Aerospace Dynamics",
      price: 267.80,
      change: 8.50,
      changePercent: 3.28,
      volume: 67890,
      sector: "Aerospace",
    },
  ];
  
  const mockHoldings = [
    {
      symbol: "TECH",
      name: "TechCorp Industries",
      quantity: 50,
      avgPrice: 135.20,
      currentPrice: 142.35,
      totalValue: 7117.50,
      gainLoss: 357.50,
      gainLossPercent: 5.29,
    },
    {
      symbol: "BLUE",
      name: "Blue Ocean Ltd",
      quantity: 100,
      avgPrice: 62.10,
      currentPrice: 58.90,
      totalValue: 5890.00,
      gainLoss: -320.00,
      gainLossPercent: -5.15,
    },
  ];
  
  const handleTrade = (symbol: string, action: "buy" | "sell") => {
    setSelectedStock(symbol);
    console.log(`${action} ${symbol} triggered`);
  };
  
  const sidebarStyle = {
    "--sidebar-width": "20rem",
    "--sidebar-width-icon": "4rem",
  };
  
  return (
    <SidebarProvider style={sidebarStyle as React.CSSProperties}>
      <div className="flex h-screen w-full">
        <AppSidebar />
        <div className="flex flex-col flex-1">
          <header className="flex items-center justify-between p-4 border-b bg-background">
            <div className="flex items-center gap-4">
              <SidebarTrigger data-testid="button-sidebar-toggle" />
              <h1 className="text-xl font-bold">Welcome back, {user?.firstName || 'Trader'}</h1>
            </div>
            <div className="flex items-center gap-2">
              <ThemeToggle />
              <Button 
                variant="ghost" 
                size="sm" 
                onClick={() => window.location.href = '/api/logout'}
                className="gap-2"
                data-testid="button-logout"
              >
                <LogOut className="h-4 w-4" />
                Logout
              </Button>
            </div>
          </header>
          
          <main className="flex-1 overflow-auto p-6">
            <div className="space-y-6">
              {/* Market Overview */}
              <MarketOverview stats={mockStats} isMarketOpen={true} />
              
              {/* Layout-specific content */}
              {layoutComplexity === "simple" && (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <div className="space-y-6">
                    <PortfolioCard {...mockPortfolio} />
                    {selectedStock && (
                      <TradeForm
                        symbol={selectedStock}
                        currentPrice={mockStocks.find(s => s.symbol === selectedStock)?.price || 0}
                        availableCash={mockPortfolio.cashBalance}
                        availableShares={mockHoldings.find(h => h.symbol === selectedStock)?.quantity || 0}
                        onSubmit={(trade) => console.log('Trade submitted:', trade)}
                      />
                    )}
                  </div>
                  <div className="grid grid-cols-1 gap-4">
                    {mockStocks.slice(0, 4).map((stock) => (
                      <StockCard key={stock.symbol} {...stock} onTrade={handleTrade} />
                    ))}
                  </div>
                </div>
              )}
              
              {layoutComplexity === "intermediate" && (
                <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
                  <div className="xl:col-span-2 space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {mockStocks.map((stock) => (
                        <StockCard key={stock.symbol} {...stock} onTrade={handleTrade} />
                      ))}
                    </div>
                    
                    <Card>
                      <CardHeader>
                        <CardTitle>My Holdings</CardTitle>
                      </CardHeader>
                      <CardContent className="p-0">
                        {mockHoldings.map((holding) => (
                          <HoldingRow key={holding.symbol} {...holding} onTrade={handleTrade} />
                        ))}
                      </CardContent>
                    </Card>
                  </div>
                  
                  <div className="space-y-6">
                    <PortfolioCard {...mockPortfolio} />
                    {selectedStock && (
                      <TradeForm
                        symbol={selectedStock}
                        currentPrice={mockStocks.find(s => s.symbol === selectedStock)?.price || 0}
                        availableCash={mockPortfolio.cashBalance}
                        availableShares={mockHoldings.find(h => h.symbol === selectedStock)?.quantity || 0}
                        onSubmit={(trade) => console.log('Trade submitted:', trade)}
                      />
                    )}
                  </div>
                </div>
              )}
              
              {layoutComplexity === "expert" && (
                <div className="grid grid-cols-1 2xl:grid-cols-4 gap-6">
                  <div className="2xl:col-span-3 space-y-6">
                    <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-4">
                      {mockStocks.map((stock) => (
                        <StockCard key={stock.symbol} {...stock} onTrade={handleTrade} />
                      ))}
                    </div>
                    
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                      <Card>
                        <CardHeader>
                          <CardTitle>My Holdings</CardTitle>
                        </CardHeader>
                        <CardContent className="p-0">
                          {mockHoldings.map((holding) => (
                            <HoldingRow key={holding.symbol} {...holding} onTrade={handleTrade} />
                          ))}
                        </CardContent>
                      </Card>
                      
                      <Card>
                        <CardHeader>
                          <CardTitle>Recent Transactions</CardTitle>
                        </CardHeader>
                        <CardContent>
                          <div className="text-sm text-muted-foreground text-center py-8">
                            Transaction history will appear here
                          </div>
                        </CardContent>
                      </Card>
                    </div>
                  </div>
                  
                  <div className="space-y-6">
                    <PortfolioCard {...mockPortfolio} />
                    {selectedStock && (
                      <TradeForm
                        symbol={selectedStock}
                        currentPrice={mockStocks.find(s => s.symbol === selectedStock)?.price || 0}
                        availableCash={mockPortfolio.cashBalance}
                        availableShares={mockHoldings.find(h => h.symbol === selectedStock)?.quantity || 0}
                        onSubmit={(trade) => console.log('Trade submitted:', trade)}
                      />
                    )}
                    
                    <Card>
                      <CardHeader>
                        <CardTitle>Market Analytics</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="text-sm text-muted-foreground text-center py-8">
                          Advanced charts and analytics coming soon
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              )}
            </div>
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}