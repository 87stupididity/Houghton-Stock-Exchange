import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { TrendingUp, TrendingDown, Clock, BarChart3 } from "lucide-react";

interface MarketStats {
  totalCompanies: number;
  totalVolume: number;
  marketCap: number;
  avgChange: number;
  activeTraders: number;
}

interface MarketOverviewProps {
  stats: MarketStats;
  isMarketOpen: boolean;
}

export function MarketOverview({ stats, isMarketOpen }: MarketOverviewProps) {
  const isPositiveChange = stats.avgChange >= 0;
  const TrendIcon = isPositiveChange ? TrendingUp : TrendingDown;
  const changeColor = isPositiveChange ? "text-primary" : "text-destructive";
  
  return (
    <Card data-testid="card-market-overview">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <BarChart3 className="h-5 w-5" />
          Houghton Stock Exchange
          <Badge 
            variant={isMarketOpen ? "default" : "secondary"}
            className="gap-1"
            data-testid="badge-market-status"
          >
            <Clock className="h-3 w-3" />
            {isMarketOpen ? "Market Open" : "Market Closed"}
          </Badge>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          <div className="space-y-1">
            <p className="text-sm text-muted-foreground">Companies</p>
            <p className="text-xl font-mono font-bold" data-testid="text-total-companies">
              {stats.totalCompanies}
            </p>
          </div>
          
          <div className="space-y-1">
            <p className="text-sm text-muted-foreground">Volume</p>
            <p className="text-xl font-mono font-bold" data-testid="text-total-volume">
              {(stats.totalVolume / 1000).toFixed(0)}K
            </p>
          </div>
          
          <div className="space-y-1">
            <p className="text-sm text-muted-foreground">Market Cap</p>
            <p className="text-xl font-mono font-bold" data-testid="text-market-cap">
              ${(stats.marketCap / 1000000).toFixed(1)}M
            </p>
          </div>
          
          <div className="space-y-1">
            <p className="text-sm text-muted-foreground">Avg Change</p>
            <div className={`flex items-center gap-1 ${changeColor}`}>
              <TrendIcon className="h-4 w-4" />
              <span className="text-xl font-mono font-bold" data-testid="text-avg-change">
                {stats.avgChange >= 0 ? '+' : ''}{stats.avgChange.toFixed(2)}%
              </span>
            </div>
          </div>
          
          <div className="space-y-1">
            <p className="text-sm text-muted-foreground">Traders</p>
            <p className="text-xl font-mono font-bold" data-testid="text-active-traders">
              {stats.activeTraders}
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}