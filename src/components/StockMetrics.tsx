
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart3, IndianRupee, Activity, Target } from "lucide-react";

interface StockMetricsProps {
  data: {
    historical_prices: Array<{ 
      date: string; 
      price: number; 
      volume: number; 
      high: number; 
      low: number; 
      open: number; 
      close: number 
    }>;
    accuracy_metrics: {
      mse: number;
      r2_score: number;
      mean_error: number;
    };
  };
}

export const StockMetrics = ({ data }: StockMetricsProps) => {
  const latestData = data.historical_prices[data.historical_prices.length - 1];
  
  return (
    <Card className="bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700">
      <CardHeader>
        <CardTitle className="text-slate-800 dark:text-white flex items-center">
          <BarChart3 className="mr-2 h-5 w-5 text-green-500" />
          Key Metrics
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Price Metrics */}
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 p-4 rounded-lg border border-green-200 dark:border-green-700">
            <div className="flex items-center space-x-2 mb-2">
              <Activity className="h-4 w-4 text-green-600" />
              <span className="text-sm font-medium text-green-700 dark:text-green-300">Opening Price</span>
            </div>
            <div className="text-xl font-bold text-green-800 dark:text-green-200">
              ₹{latestData?.open.toFixed(2)}
            </div>
          </div>

          <div className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 p-4 rounded-lg border border-blue-200 dark:border-blue-700">
            <div className="flex items-center space-x-2 mb-2">
              <Activity className="h-4 w-4 text-blue-600" />
              <span className="text-sm font-medium text-blue-700 dark:text-blue-300">Closing Price</span>
            </div>
            <div className="text-xl font-bold text-blue-800 dark:text-blue-200">
              ₹{latestData?.close.toFixed(2)}
            </div>
          </div>

          <div className="bg-gradient-to-br from-red-50 to-red-100 dark:from-red-900/20 dark:to-red-800/20 p-4 rounded-lg border border-red-200 dark:border-red-700">
            <div className="flex items-center space-x-2 mb-2">
              <Activity className="h-4 w-4 text-red-600" />
              <span className="text-sm font-medium text-red-700 dark:text-red-300">High</span>
            </div>
            <div className="text-xl font-bold text-red-800 dark:text-red-200">
              ₹{latestData?.high.toFixed(2)}
            </div>
          </div>

          <div className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 p-4 rounded-lg border border-purple-200 dark:border-purple-700">
            <div className="flex items-center space-x-2 mb-2">
              <Activity className="h-4 w-4 text-purple-600" />
              <span className="text-sm font-medium text-purple-700 dark:text-purple-300">Low</span>
            </div>
            <div className="text-xl font-bold text-purple-800 dark:text-purple-200">
              ₹{latestData?.low.toFixed(2)}
            </div>
          </div>
        </div>

        {/* Volume */}
        <div className="bg-slate-50 dark:bg-slate-700 p-4 rounded-lg">
          <div className="flex items-center space-x-2 mb-2">
            <BarChart3 className="h-4 w-4 text-slate-600 dark:text-slate-400" />
            <span className="text-sm font-medium text-slate-700 dark:text-slate-300">Volume</span>
          </div>
          <div className="text-xl font-bold text-slate-800 dark:text-white">
            {latestData?.volume.toLocaleString('en-IN')}
          </div>
        </div>

        {/* Accuracy Metrics */}
        <div className="border-t border-slate-200 dark:border-slate-700 pt-4">
          <h4 className="text-sm font-medium text-slate-700 dark:text-slate-300 mb-4 flex items-center">
            <Target className="h-4 w-4 mr-2" />
            Prediction Accuracy
          </h4>
          <div className="grid grid-cols-3 gap-3">
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                {(data.accuracy_metrics.r2_score * 100).toFixed(1)}%
              </div>
              <div className="text-xs text-slate-500 dark:text-slate-400">R² Score</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600 dark:text-green-400">
                {data.accuracy_metrics.mse.toFixed(3)}
              </div>
              <div className="text-xs text-slate-500 dark:text-slate-400">MSE</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-purple-600 dark:text-purple-400">
                {data.accuracy_metrics.mean_error.toFixed(2)}%
              </div>
              <div className="text-xs text-slate-500 dark:text-slate-400">Mean Error</div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
