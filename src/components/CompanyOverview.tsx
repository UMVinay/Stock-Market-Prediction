
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Building2, IndianRupee, TrendingUp, Users } from "lucide-react";

interface CompanyOverviewProps {
  data: {
    symbol: string;
    company_name: string;
    company_info: {
      industry: string;
      market_cap: string;
      description: string;
      current_price: number;
    };
  };
}

export const CompanyOverview = ({ data }: CompanyOverviewProps) => {
  return (
    <Card className="bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700">
      <CardHeader>
        <CardTitle className="text-slate-800 dark:text-white flex items-center">
          <Building2 className="mr-2 h-5 w-5 text-blue-500" />
          Company Overview
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div>
          <h3 className="text-lg font-semibold text-slate-800 dark:text-white mb-2">
            {data.company_name}
          </h3>
          <p className="text-sm text-slate-600 dark:text-slate-300 mb-1">
            Symbol: {data.symbol.replace('.NS', '')}
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="bg-slate-50 dark:bg-slate-700 p-4 rounded-lg">
            <div className="flex items-center space-x-2 mb-2">
              <IndianRupee className="h-4 w-4 text-green-500" />
              <span className="text-sm font-medium text-slate-700 dark:text-slate-300">Current Price</span>
            </div>
            <div className="text-2xl font-bold text-slate-800 dark:text-white">
              ₹{data.company_info.current_price.toFixed(2)}
            </div>
          </div>

          <div className="bg-slate-50 dark:bg-slate-700 p-4 rounded-lg">
            <div className="flex items-center space-x-2 mb-2">
              <TrendingUp className="h-4 w-4 text-blue-500" />
              <span className="text-sm font-medium text-slate-700 dark:text-slate-300">Market Cap</span>
            </div>
            <div className="text-xl font-bold text-slate-800 dark:text-white">
              {data.company_info.market_cap}
            </div>
          </div>
        </div>

        <div className="bg-slate-50 dark:bg-slate-700 p-4 rounded-lg">
          <div className="flex items-center space-x-2 mb-2">
            <Users className="h-4 w-4 text-purple-500" />
            <span className="text-sm font-medium text-slate-700 dark:text-slate-300">Industry</span>
          </div>
          <div className="text-lg font-semibold text-slate-800 dark:text-white">
            {data.company_info.industry}
          </div>
        </div>

        <div>
          <h4 className="text-sm font-medium text-slate-700 dark:text-slate-300 mb-3">About the Company</h4>
          <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
            {data.company_info.description}
          </p>
        </div>
      </CardContent>
    </Card>
  );
};
