import { PortfolioCard } from '../PortfolioCard';

export default function PortfolioCardExample() {
  return (
    <div className="max-w-md">
      <PortfolioCard
        totalValue={127563.45}
        cashBalance={25340.00}
        totalGainLoss={7563.45}
        totalGainLossPercent={6.31}
        totalInvested={120000.00}
      />
    </div>
  );
}