import { MarketOverview } from '../MarketOverview';

export default function MarketOverviewExample() {
  const mockStats = {
    totalCompanies: 47,
    totalVolume: 2456780,
    marketCap: 854300000,
    avgChange: 1.23,
    activeTraders: 156,
  };
  
  return (
    <MarketOverview 
      stats={mockStats} 
      isMarketOpen={true} 
    />
  );
}