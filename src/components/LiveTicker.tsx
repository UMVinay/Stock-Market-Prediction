
import { useState, useEffect } from "react";
import { TrendingUp, TrendingDown } from "lucide-react";

interface TickerData {
  name: string;
  value: number;
  change: number;
  changePercent: number;
}

export const LiveTicker = () => {
  const [tickerData, setTickerData] = useState<TickerData[]>([
    { name: "NIFTY 50", value: 19945.75, change: 125.30, changePercent: 0.63 },
    { name: "SENSEX", value: 66795.14, change: 418.60, changePercent: 0.63 },
    { name: "BANK NIFTY", value: 45234.20, change: -89.45, changePercent: -0.20 },
    { name: "NIFTY IT", value: 31567.85, change: 289.75, changePercent: 0.93 }
  ]);

  // Simulate live updates
  useEffect(() => {
    const interval = setInterval(() => {
      setTickerData(prev => prev.map(item => ({
        ...item,
        value: item.value + (Math.random() - 0.5) * 10,
        change: item.change + (Math.random() - 0.5) * 5,
        changePercent: item.changePercent + (Math.random() - 0.5) * 0.1
      })));
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-slate-800 dark:bg-slate-900 py-3 overflow-hidden">
      <div className="animate-marquee whitespace-nowrap flex space-x-8">
        {tickerData.map((item, index) => (
          <div key={index} className="flex items-center space-x-2 text-white min-w-max">
            <span className="font-semibold">{item.name}</span>
            <span className="font-mono">₹{item.value.toFixed(2)}</span>
            <div className={`flex items-center space-x-1 ${item.change >= 0 ? 'text-green-400' : 'text-red-400'}`}>
              {item.change >= 0 ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
              <span className="text-sm">
                {item.change >= 0 ? '+' : ''}{item.change.toFixed(2)} ({item.changePercent.toFixed(2)}%)
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
