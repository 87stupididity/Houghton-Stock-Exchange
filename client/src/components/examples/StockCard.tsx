import { StockCard } from '../StockCard';

export default function StockCardExample() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 p-4">
      <StockCard
        symbol="TECH"
        name="TechCorp Industries"
        price={142.35}
        change={2.45}
        changePercent={1.75}
        volume={125420}
        sector="Technology"
        onTrade={(symbol, action) => console.log(`${action} ${symbol} triggered`)}
      />
      <StockCard
        symbol="BLUE"
        name="Blue Ocean Ltd"
        price={58.90}
        change={-1.20}
        changePercent={-2.00}
        volume={89340}
        sector="Finance"
        onTrade={(symbol, action) => console.log(`${action} ${symbol} triggered`)}
      />
      <StockCard
        symbol="GRNE"
        name="Green Energy Co"
        price={93.77}
        change={0.00}
        changePercent={0.00}
        volume={45230}
        sector="Energy"
        onTrade={(symbol, action) => console.log(`${action} ${symbol} triggered`)}
      />
    </div>
  );
}