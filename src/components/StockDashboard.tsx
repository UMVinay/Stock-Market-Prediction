
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { TrendingUp, CalendarIcon, Sun, Moon, Play, IndianRupee, Activity, Building2, Clock } from "lucide-react";
import { format } from "date-fns";
import { cn } from "@/lib/utils";
import { useQuery } from "@tanstack/react-query";
import { toast } from "sonner";
import { StockChart } from "./StockChart";
import { LiveTicker } from "./LiveTicker";
import { CompanyOverview } from "./CompanyOverview";
import { StockMetrics } from "./StockMetrics";
import { mockFetchIndianStockPrediction } from "@/utils/mockIndianStockAPI";

interface StockData {
  symbol: string;
  company_name: string;
  historical_prices: Array<{ date: string; price: number; volume: number; high: number; low: number; open: number; close: number }>;
  predictions: Array<{ date: string; predicted_price: number }>;
  accuracy_metrics: {
    mse: number;
    r2_score: number;
    mean_error: number;
  };
  company_info: {
    industry: string;
    market_cap: string;
    description: string;
    current_price: number;
  };
}

export const StockDashboard = () => {
  const [selectedStock, setSelectedStock] = useState("");
  const [startDate, setStartDate] = useState<Date>();
  const [endDate, setEndDate] = useState<Date>();
  const [darkMode, setDarkMode] = useState(false);
  const [shouldFetch, setShouldFetch] = useState(false);

  const indianStocks = [
    { symbol: "RELIANCE.NS", name: "Reliance Industries Ltd" },
    { symbol: "TCS.NS", name: "Tata Consultancy Services" },
    { symbol: "INFY.NS", name: "Infosys Ltd" },
    { symbol: "HDFCBANK.NS", name: "HDFC Bank Ltd" },
    { symbol: "ICICIBANK.NS", name: "ICICI Bank Ltd" },
    { symbol: "SBIN.NS", name: "State Bank of India" },
    { symbol: "BHARTIARTL.NS", name: "Bharti Airtel Ltd" },
    { symbol: "ITC.NS", name: "ITC Ltd" },
    { symbol: "KOTAKBANK.NS", name: "Kotak Mahindra Bank" },
    { symbol: "LT.NS", name: "Larsen & Toubro Ltd" },
    { symbol: "HCLTECH.NS", name: "HCL Technologies Ltd" },
    { symbol: "AXISBANK.NS", name: "Axis Bank Ltd" },
    { symbol: "WIPRO.NS", name: "Wipro Ltd" },
    { symbol: "MARUTI.NS", name: "Maruti Suzuki India Ltd" },
    { symbol: "SUNPHARMA.NS", name: "Sun Pharmaceutical Industries" },
    { symbol: "NTPC.NS", name: "NTPC Ltd" },
    { symbol: "POWERGRID.NS", name: "Power Grid Corporation" },
    { symbol: "NESTLEIND.NS", name: "Nestle India Ltd" },
    { symbol: "ULTRACEMCO.NS", name: "UltraTech Cement Ltd" },
    { symbol: "JSWSTEEL.NS", name: "JSW Steel Ltd" }
  ];

  const { data: stockData, isLoading, error } = useQuery({
    queryKey: ['indian-stock-prediction', selectedStock, startDate, endDate],
    queryFn: () => mockFetchIndianStockPrediction(selectedStock, startDate, endDate),
    enabled: Boolean(shouldFetch && selectedStock.length > 0 && startDate && endDate),
  });

  const handlePredict = () => {
    if (!selectedStock || !startDate || !endDate) {
      toast.error("Please select a stock and date range");
      return;
    }
    
    if (endDate < startDate) {
      toast.error("End date must be after start date");
      return;
    }
    
    setShouldFetch(true);
    toast.info(`Analyzing ${selectedStock} from ${format(startDate, "dd/MM/yyyy")} to ${format(endDate, "dd/MM/yyyy")}...`);
  };

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
    document.documentElement.classList.toggle('dark');
  };

  return (
    <div className={`min-h-screen transition-colors duration-300 pt-20 ${darkMode ? 'dark bg-slate-900' : 'bg-slate-50'}`}>
      {/* Live Ticker */}
      <LiveTicker />

      {/* Main Dashboard */}
      <div id="dashboard" className="container mx-auto px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Control Panel */}
          <div className="lg:col-span-1">
            <Card className="bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700">
              <CardHeader>
                <CardTitle className="text-slate-800 dark:text-white flex items-center justify-between">
                  <div className="flex items-center">
                    <IndianRupee className="mr-2 h-5 w-5 text-orange-500" />
                    Stock Analysis
                  </div>
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={toggleDarkMode}
                    className="border-slate-300 dark:border-slate-600"
                  >
                    {darkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
                  </Button>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Stock Selection */}
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-700 dark:text-slate-300">
                    Select Indian Stock
                  </label>
                  <Select value={selectedStock} onValueChange={setSelectedStock}>
                    <SelectTrigger className="bg-slate-50 dark:bg-slate-700 border-slate-300 dark:border-slate-600">
                      <SelectValue placeholder="Choose NSE/BSE Stock" />
                    </SelectTrigger>
                    <SelectContent className="bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 max-h-60">
                      {indianStocks.map((stock) => (
                        <SelectItem key={stock.symbol} value={stock.symbol} className="hover:bg-slate-50 dark:hover:bg-slate-700">
                          <div className="flex flex-col">
                            <span className="font-medium">{stock.symbol.replace('.NS', '')}</span>
                            <span className="text-xs text-slate-500 dark:text-slate-400">{stock.name}</span>
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Date Range Selection */}
                <div className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-700 dark:text-slate-300">
                      Start Date
                    </label>
                    <Popover>
                      <PopoverTrigger asChild>
                        <Button
                          variant="outline"
                          className={cn(
                            "w-full justify-start text-left font-normal bg-slate-50 dark:bg-slate-700 border-slate-300 dark:border-slate-600",
                            !startDate && "text-slate-500 dark:text-slate-400"
                          )}
                        >
                          <CalendarIcon className="mr-2 h-4 w-4" />
                          {startDate ? format(startDate, "dd/MM/yyyy") : "Pick start date"}
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0 bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700">
                        <Calendar
                          mode="single"
                          selected={startDate}
                          onSelect={setStartDate}
                          initialFocus
                          className="pointer-events-auto"
                        />
                      </PopoverContent>
                    </Popover>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-700 dark:text-slate-300">
                      End Date
                    </label>
                    <Popover>
                      <PopoverTrigger asChild>
                        <Button
                          variant="outline"
                          className={cn(
                            "w-full justify-start text-left font-normal bg-slate-50 dark:bg-slate-700 border-slate-300 dark:border-slate-600",
                            !endDate && "text-slate-500 dark:text-slate-400"
                          )}
                        >
                          <CalendarIcon className="mr-2 h-4 w-4" />
                          {endDate ? format(endDate, "dd/MM/yyyy") : "Pick end date"}
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0 bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700">
                        <Calendar
                          mode="single"
                          selected={endDate}
                          onSelect={setEndDate}
                          initialFocus
                          className="pointer-events-auto"
                        />
                      </PopoverContent>
                    </Popover>
                  </div>
                </div>

                {/* Predict Button */}
                <Button 
                  onClick={handlePredict}
                  disabled={!selectedStock || !startDate || !endDate || isLoading}
                  className="w-full bg-gradient-to-r from-orange-500 to-green-500 hover:from-orange-600 hover:to-green-600 text-white font-semibold py-6 text-lg"
                >
                  {isLoading ? (
                    <>
                      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                      Analyzing...
                    </>
                  ) : (
                    <>
                      <Play className="mr-2 h-5 w-5" />
                      Predict Prices
                    </>
                  )}
                </Button>

                {error && (
                  <div className="bg-red-500/10 border border-red-500/20 rounded-lg p-4">
                    <div className="flex items-center text-red-400">
                      <span className="text-sm">Failed to fetch prediction. Please try again.</span>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3 space-y-8">
            {/* Chart Section */}
            <Card id="metrics" className="bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700">
              <CardHeader>
                <CardTitle className="text-slate-800 dark:text-white">
                  {stockData ? `${stockData.symbol.replace('.NS', '')} - 7 Day Forecast` : 'Stock Price Prediction Chart'}
                </CardTitle>
              </CardHeader>
              <CardContent>
                {stockData ? (
                  <StockChart data={stockData} />
                ) : (
                  <div className="h-80 flex items-center justify-center border-2 border-dashed border-slate-300 dark:border-slate-600 rounded-lg">
                    <div className="text-center text-slate-500 dark:text-slate-400">
                      <TrendingUp className="h-16 w-16 mx-auto mb-4 opacity-50" />
                      <p className="text-lg">Select a stock and date range to see predictions</p>
                      <p className="text-sm">Real-time NSE/BSE data analysis</p>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Metrics and Company Overview */}
            {stockData && (
              <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
                <StockMetrics data={stockData} />
                <CompanyOverview data={stockData} />
              </div>
            )}
          </div>
        </div>

        {/* Performance Section */}
        <div id="performance" className="mt-16">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-slate-800 dark:text-white mb-4">
              System Performance
            </h2>
            <p className="text-slate-600 dark:text-slate-300 max-w-2xl mx-auto">
              Real-time analytics and system health metrics for Indian stock market predictions
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 border-green-200 dark:border-green-700">
              <CardContent className="p-6 text-center">
                <div className="flex items-center justify-center mb-4">
                  <Building2 className="h-8 w-8 text-green-600" />
                </div>
                <div className="text-3xl font-bold text-green-800 dark:text-green-200 mb-2">
                  {indianStocks.length}
                </div>
                <div className="text-green-700 dark:text-green-300 font-medium">Available Stocks</div>
                <div className="text-sm text-green-600 dark:text-green-400 mt-1">NSE/BSE Listed</div>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 border-blue-200 dark:border-blue-700">
              <CardContent className="p-6 text-center">
                <div className="flex items-center justify-center mb-4">
                  <Activity className="h-8 w-8 text-blue-600" />
                </div>
                <div className="text-3xl font-bold text-blue-800 dark:text-blue-200 mb-2">
                  99.9%
                </div>
                <div className="text-blue-700 dark:text-blue-300 font-medium">System Uptime</div>
                <div className="text-sm text-blue-600 dark:text-blue-400 mt-1">Last 30 Days</div>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-orange-50 to-orange-100 dark:from-orange-900/20 dark:to-orange-800/20 border-orange-200 dark:border-orange-700">
              <CardContent className="p-6 text-center">
                <div className="flex items-center justify-center mb-4">
                  <Clock className="h-8 w-8 text-orange-600" />
                </div>
                <div className="text-3xl font-bold text-orange-800 dark:text-orange-200 mb-2">
                  {new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })}
                </div>
                <div className="text-orange-700 dark:text-orange-300 font-medium">Last Updated</div>
                <div className="text-sm text-orange-600 dark:text-orange-400 mt-1">Market Hours: 9:15 AM - 3:30 PM</div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};
