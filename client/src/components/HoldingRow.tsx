import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { TrendingUp, TrendingDown, Minus } from "lucide-react";

interface HoldingRowProps {
  symbol: string;
  name: string;
  quantity: number;
  avgPrice: number;
  currentPrice: number;
  totalValue: number;
  gainLoss: number;
  gainLossPercent: number;
  onTrade?: (symbol: string, action: "buy" | "sell") => void;
}

export function HoldingRow({
  symbol,
  name,
  quantity,
  avgPrice,
  currentPrice,
  totalValue,
  gainLoss,
  gainLossPercent,
  onTrade,
}: HoldingRowProps) {
  const isPositive = gainLoss > 0;
  const isNegative = gainLoss < 0;
  const TrendIcon = isPositive ? TrendingUp : isNegative ? TrendingDown : Minus;
  const gainLossColor = isPositive ? "text-primary" : isNegative ? "text-destructive" : "text-muted-foreground";
  
  return (
    <div className="flex items-center justify-between p-4 border-b hover-elevate" data-testid={`row-holding-${symbol}`}>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-3">
          <div>
            <p className="font-mono font-bold" data-testid={`text-symbol-${symbol}`}>{symbol}</p>
            <p className="text-sm text-muted-foreground truncate" data-testid={`text-name-${symbol}`}>{name}</p>
          </div>
        </div>
      </div>
      
      <div className="grid grid-cols-3 gap-6 items-center text-right">
        <div>
          <p className="font-mono text-sm" data-testid={`text-quantity-${symbol}`}>{quantity} shares</p>
          <p className="text-xs text-muted-foreground">Avg: ${avgPrice.toFixed(2)}</p>
        </div>
        
        <div>
          <p className="font-mono font-bold" data-testid={`text-current-price-${symbol}`}>${currentPrice.toFixed(2)}</p>
          <p className="font-mono text-sm" data-testid={`text-total-value-${symbol}`}>${totalValue.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</p>
        </div>
        
        <div className="flex items-center gap-4">
          <div className={`text-right ${gainLossColor}`}>
            <div className="flex items-center gap-1">
              <TrendIcon className="h-3 w-3" />
              <span className="font-mono text-sm" data-testid={`text-gain-loss-${symbol}`}>
                {gainLoss >= 0 ? '+' : ''}${gainLoss.toFixed(2)}
              </span>
            </div>
            <Badge 
              variant={isPositive ? "default" : isNegative ? "destructive" : "secondary"} 
              className="text-xs font-mono"
              data-testid={`badge-gain-loss-percent-${symbol}`}
            >
              {gainLossPercent >= 0 ? '+' : ''}{gainLossPercent.toFixed(2)}%
            </Badge>
          </div>
          
          {onTrade && (
            <div className="flex gap-1">
              <Button
                size="sm"
                variant="ghost"
                onClick={() => onTrade(symbol, "buy")}
                data-testid={`button-buy-${symbol}`}
              >
                Buy
              </Button>
              <Button
                size="sm"
                variant="ghost"
                onClick={() => onTrade(symbol, "sell")}
                data-testid={`button-sell-${symbol}`}
              >
                Sell
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}