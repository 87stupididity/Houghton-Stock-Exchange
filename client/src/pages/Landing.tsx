import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { MarketOverview } from "@/components/MarketOverview";
import { StockCard } from "@/components/StockCard";
import { TrendingUp, BarChart3, DollarSign, Users, Shield, Zap } from "lucide-react";

export default function Landing() {
  // Mock data for demo //todo: remove mock functionality
  const mockStats = {
    totalCompanies: 47,
    totalVolume: 2456780,
    marketCap: 854300000,
    avgChange: 1.23,
    activeTraders: 156,
  };
  
  const featuredStocks = [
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
  ];
  
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto text-center">
          <div className="mb-8">
            <Badge variant="secondary" className="mb-4">
              Live Trading Platform
            </Badge>
            <h1 className="text-5xl font-bold mb-6">
              Houghton Stock Exchange
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
              Experience realistic stock trading with live market dynamics, intelligent bots, and real-time price discovery. 
              Create companies, trade shares, and build your portfolio.
            </p>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Button 
              size="lg" 
              onClick={() => window.location.href = '/api/login'}
              className="gap-2"
              data-testid="button-get-started"
            >
              <TrendingUp className="h-5 w-5" />
              Start Trading
            </Button>
            <Button 
              size="lg" 
              variant="outline"
              onClick={() => window.location.href = '/api/login'}
              data-testid="button-sign-in"
            >
              Sign In
            </Button>
          </div>
        </div>
      </section>
      
      {/* Market Overview */}
      <section className="py-12 px-4 bg-muted/30">
        <div className="container mx-auto">
          <MarketOverview stats={mockStats} isMarketOpen={true} />
        </div>
      </section>
      
      {/* Featured Stocks */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Featured Companies</h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Explore actively traded companies across different sectors
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {featuredStocks.map((stock) => (
              <StockCard key={stock.symbol} {...stock} />
            ))}
          </div>
        </div>
      </section>
      
      {/* Features Section */}
      <section className="py-16 px-4 bg-muted/30">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Why Choose HSE?</h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Advanced features for both novice and expert traders
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <Card className="hover-elevate">
              <CardHeader>
                <BarChart3 className="h-8 w-8 text-primary mb-2" />
                <CardTitle>Real Market Dynamics</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Prices determined by actual trades, not random numbers. Experience genuine market mechanics.
                </p>
              </CardContent>
            </Card>
            
            <Card className="hover-elevate">
              <CardHeader>
                <Users className="h-8 w-8 text-primary mb-2" />
                <CardTitle>Intelligent Trading Bots</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  AI-powered bots create realistic market activity and ensure liquidity across all securities.
                </p>
              </CardContent>
            </Card>
            
            <Card className="hover-elevate">
              <CardHeader>
                <DollarSign className="h-8 w-8 text-primary mb-2" />
                <CardTitle>Create Companies</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Launch your own public companies and watch them grow as traders buy and sell your shares.
                </p>
              </CardContent>
            </Card>
            
            <Card className="hover-elevate">
              <CardHeader>
                <Zap className="h-8 w-8 text-primary mb-2" />
                <CardTitle>Multiple Layouts</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Choose from Simple, Intermediate, or Expert interfaces tailored to your experience level.
                </p>
              </CardContent>
            </Card>
            
            <Card className="hover-elevate">
              <CardHeader>
                <Shield className="h-8 w-8 text-primary mb-2" />
                <CardTitle>Secure Authentication</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Sign in with Google or email. Your portfolio and preferences are safely stored.
                </p>
              </CardContent>
            </Card>
            
            <Card className="hover-elevate">
              <CardHeader>
                <BarChart3 className="h-8 w-8 text-primary mb-2" />
                <CardTitle>REST API Access</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Integrate with external tools using our comprehensive API for automated trading.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
      
      {/* CTA Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Start Trading?</h2>
          <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
            Join the Houghton Stock Exchange and experience the future of simulated trading
          </p>
          <Button 
            size="lg" 
            onClick={() => window.location.href = '/api/login'}
            className="gap-2"
            data-testid="button-cta-start"
          >
            <TrendingUp className="h-5 w-5" />
            Get Started Today
          </Button>
        </div>
      </section>
    </div>
  );
}