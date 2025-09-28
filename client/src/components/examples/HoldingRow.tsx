import { HoldingRow } from '../HoldingRow';

export default function HoldingRowExample() {
  return (
    <div className="bg-card border rounded-lg overflow-hidden">
      <div className="p-4 border-b bg-muted/50">
        <h3 className="font-semibold">My Holdings</h3>
      </div>
      <HoldingRow
        symbol="TECH"
        name="TechCorp Industries"
        quantity={50}
        avgPrice={135.20}
        currentPrice={142.35}
        totalValue={7117.50}
        gainLoss={357.50}
        gainLossPercent={5.29}
        onTrade={(symbol, action) => console.log(`${action} ${symbol} triggered`)}
      />
      <HoldingRow
        symbol="BLUE"
        name="Blue Ocean Ltd"
        quantity={100}
        avgPrice={62.10}
        currentPrice={58.90}
        totalValue={5890.00}
        gainLoss={-320.00}
        gainLossPercent={-5.15}
        onTrade={(symbol, action) => console.log(`${action} ${symbol} triggered`)}
      />
      <HoldingRow
        symbol="GRNE"
        name="Green Energy Co"
        quantity={25}
        avgPrice={93.77}
        currentPrice={93.77}
        totalValue={2344.25}
        gainLoss={0.00}
        gainLossPercent={0.00}
        onTrade={(symbol, action) => console.log(`${action} ${symbol} triggered`)}
      />
    </div>
  );
}