import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { TrendingUp, TrendingDown, Calculator } from "lucide-react";

interface TradeFormProps {
  symbol?: string;
  currentPrice?: number;
  availableCash?: number;
  availableShares?: number;
  onSubmit?: (trade: {
    symbol: string;
    orderType: "market" | "limit";
    side: "buy" | "sell";
    quantity: number;
    price?: number;
  }) => void;
}

export function TradeForm({
  symbol = "TECH",
  currentPrice = 142.35,
  availableCash = 25340.00,
  availableShares = 50,
  onSubmit,
}: TradeFormProps) {
  const [orderType, setOrderType] = useState<"market" | "limit">("market");
  const [side, setSide] = useState<"buy" | "sell">("buy");
  const [quantity, setQuantity] = useState<string>("");
  const [limitPrice, setLimitPrice] = useState<string>("");
  
  const quantityNum = parseInt(quantity) || 0;
  const limitPriceNum = parseFloat(limitPrice) || 0;
  const estimatedPrice = orderType === "market" ? currentPrice : limitPriceNum;
  const estimatedTotal = quantityNum * estimatedPrice;
  
  const maxBuyableShares = Math.floor(availableCash / currentPrice);
  const canAfford = side === "buy" ? estimatedTotal <= availableCash : quantityNum <= availableShares;
  const isValid = quantityNum > 0 && (orderType === "market" || limitPriceNum > 0) && canAfford;
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isValid && onSubmit) {
      onSubmit({
        symbol,
        orderType,
        side,
        quantity: quantityNum,
        price: orderType === "limit" ? limitPriceNum : undefined,
      });
    }
  };
  
  return (
    <Card data-testid="card-trade-form">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Calculator className="h-5 w-5" />
          Trade {symbol}
          <Badge variant="secondary" className="font-mono">
            ${currentPrice.toFixed(2)}
          </Badge>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-2">
            <Button
              type="button"
              variant={side === "buy" ? "default" : "outline"}
              onClick={() => setSide("buy")}
              className="gap-2"
              data-testid="button-buy-side"
            >
              <TrendingUp className="h-4 w-4" />
              Buy
            </Button>
            <Button
              type="button"
              variant={side === "sell" ? "destructive" : "outline"}
              onClick={() => setSide("sell")}
              className="gap-2"
              data-testid="button-sell-side"
            >
              <TrendingDown className="h-4 w-4" />
              Sell
            </Button>
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="order-type">Order Type</Label>
            <Select value={orderType} onValueChange={(value: "market" | "limit") => setOrderType(value)}>
              <SelectTrigger data-testid="select-order-type">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="market">Market Order</SelectItem>
                <SelectItem value="limit">Limit Order</SelectItem>
              </SelectContent>
            </Select>
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="quantity">Quantity</Label>
            <Input
              id="quantity"
              type="number"
              value={quantity}
              onChange={(e) => setQuantity(e.target.value)}
              placeholder="Number of shares"
              min="1"
              max={side === "buy" ? maxBuyableShares : availableShares}
              data-testid="input-quantity"
            />
            <p className="text-xs text-muted-foreground">
              {side === "buy" 
                ? `Max buyable: ${maxBuyableShares} shares`
                : `Available: ${availableShares} shares`
              }
            </p>
          </div>
          
          {orderType === "limit" && (
            <div className="space-y-2">
              <Label htmlFor="limit-price">Limit Price</Label>
              <Input
                id="limit-price"
                type="number"
                value={limitPrice}
                onChange={(e) => setLimitPrice(e.target.value)}
                placeholder="Price per share"
                step="0.01"
                min="0.01"
                data-testid="input-limit-price"
              />
            </div>
          )}
          
          <div className="p-3 bg-muted rounded-lg space-y-1">
            <div className="flex justify-between text-sm">
              <span>Estimated Total:</span>
              <span className="font-mono font-bold" data-testid="text-estimated-total">
                ${estimatedTotal.toFixed(2)}
              </span>
            </div>
            {side === "buy" && (
              <div className="flex justify-between text-sm text-muted-foreground">
                <span>Available Cash:</span>
                <span className="font-mono">${availableCash.toFixed(2)}</span>
              </div>
            )}
            {!canAfford && (
              <p className="text-xs text-destructive">
                {side === "buy" ? "Insufficient cash" : "Insufficient shares"}
              </p>
            )}
          </div>
          
          <Button 
            type="submit" 
            disabled={!isValid}
            className="w-full"
            variant={side === "buy" ? "default" : "destructive"}
            data-testid="button-submit-trade"
          >
            {side === "buy" ? "Place Buy Order" : "Place Sell Order"}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}