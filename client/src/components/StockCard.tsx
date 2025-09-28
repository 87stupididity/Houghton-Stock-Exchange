import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { TrendingUp, TrendingDown, Minus } from "lucide-react";
import { useState } from "react";

interface StockCardProps {
  symbol: string;
  name: string;
  price: number;
  change: number;
  changePercent: number;
  volume: number;
  sector?: string;
  onTrade?: (symbol: string, action: "buy" | "sell") => void;
}

export function StockCard({
  symbol,
  name,
  price,
  change,
  changePercent,
  volume,
  sector,
  onTrade,
}: StockCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  
  const isPositive = change > 0;
  const isNegative = change < 0;
  const trendIcon = isPositive ? TrendingUp : isNegative ? TrendingDown : Minus;
  const TrendIcon = trendIcon;
  
  const priceColor = isPositive ? "text-primary" : isNegative ? "text-destructive" : "text-muted-foreground";
  
  return (
    <Card 
      className="hover-elevate transition-all duration-200"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      data-testid={`card-stock-${symbol}`}
    >
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="text-lg font-mono font-bold" data-testid={`text-symbol-${symbol}`}>
              {symbol}
            </CardTitle>
            <p className="text-sm text-muted-foreground truncate" data-testid={`text-name-${symbol}`}>
              {name}
            </p>
          </div>
          {sector && (
            <Badge variant="secondary" className="text-xs" data-testid={`badge-sector-${symbol}`}>
              {sector}
            </Badge>
          )}
        </div>
      </CardHeader>
      <CardContent className="pt-0">
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-2xl font-mono font-bold" data-testid={`text-price-${symbol}`}>
              ${price.toFixed(2)}
            </span>
            <div className={`flex items-center gap-1 ${priceColor}`}>
              <TrendIcon className="h-4 w-4" />
              <span className="text-sm font-medium" data-testid={`text-change-${symbol}`}>
                {change >= 0 ? '+' : ''}{change.toFixed(2)} ({changePercent >= 0 ? '+' : ''}{changePercent.toFixed(2)}%)
              </span>
            </div>
          </div>
          
          <div className="flex items-center justify-between text-sm text-muted-foreground">
            <span data-testid={`text-volume-${symbol}`}>Vol: {volume.toLocaleString()}</span>
          </div>
          
          {isHovered && onTrade && (
            <div className="flex gap-2 mt-3">
              <Button
                size="sm"
                variant="default"
                className="flex-1"
                onClick={() => onTrade(symbol, "buy")}
                data-testid={`button-buy-${symbol}`}
              >
                Buy
              </Button>
              <Button
                size="sm"
                variant="destructive"
                className="flex-1"
                onClick={() => onTrade(symbol, "sell")}
                data-testid={`button-sell-${symbol}`}
              >
                Sell
              </Button>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}