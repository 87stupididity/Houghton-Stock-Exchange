import { TradeForm } from '../TradeForm';

export default function TradeFormExample() {
  return (
    <div className="max-w-md">
      <TradeForm
        symbol="TECH"
        currentPrice={142.35}
        availableCash={25340.00}
        availableShares={50}
        onSubmit={(trade) => console.log('Trade submitted:', trade)}
      />
    </div>
  );
}