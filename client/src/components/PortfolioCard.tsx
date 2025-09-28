import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { TrendingUp, TrendingDown, DollarSign, Wallet } from "lucide-react";

interface PortfolioCardProps {
  totalValue: number;
  cashBalance: number;
  totalGainLoss: number;
  totalGainLossPercent: number;
  totalInvested: number;
}

export function PortfolioCard({
  totalValue,
  cashBalance,
  totalGainLoss,
  totalGainLossPercent,
  totalInvested,
}: PortfolioCardProps) {
  const isPositive = totalGainLoss > 0;
  const TrendIcon = isPositive ? TrendingUp : TrendingDown;
  const gainLossColor = isPositive ? "text-primary" : "text-destructive";
  
  return (
    <Card className="hover-elevate" data-testid="card-portfolio">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Wallet className="h-5 w-5" />
          Portfolio Overview
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1">
            <p className="text-sm text-muted-foreground">Total Value</p>
            <p className="text-2xl font-mono font-bold" data-testid="text-total-value">
              ${totalValue.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </p>
          </div>
          <div className="space-y-1">
            <p className="text-sm text-muted-foreground">Cash</p>
            <p className="text-2xl font-mono font-bold text-muted-foreground" data-testid="text-cash-balance">
              ${cashBalance.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </p>
          </div>
        </div>
        
        <div className="flex items-center justify-between">
          <div className="space-y-1">
            <p className="text-sm text-muted-foreground">Gain/Loss</p>
            <div className={`flex items-center gap-2 ${gainLossColor}`}>
              <TrendIcon className="h-4 w-4" />
              <span className="font-mono font-bold" data-testid="text-gain-loss">
                {totalGainLoss >= 0 ? '+' : ''}${totalGainLoss.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </span>
              <Badge 
                variant={isPositive ? "default" : "destructive"} 
                className="font-mono"
                data-testid="badge-gain-loss-percent"
              >
                {totalGainLossPercent >= 0 ? '+' : ''}{totalGainLossPercent.toFixed(2)}%
              </Badge>
            </div>
          </div>
          
          <div className="text-right space-y-1">
            <p className="text-sm text-muted-foreground">Invested</p>
            <p className="font-mono text-muted-foreground" data-testid="text-total-invested">
              ${totalInvested.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}