
import { StockDashboard } from "@/components/StockDashboard";
import { Navigation } from "@/components/Navigation";

const Index = () => {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900">
      <Navigation />
      <StockDashboard />
    </div>
  );
};

export default Index;
