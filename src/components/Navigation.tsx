
import { Button } from "@/components/ui/button";
import { TrendingUp, BarChart3, Building2, Activity } from "lucide-react";

export const Navigation = () => {
  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav className="fixed top-0 w-full bg-white/90 dark:bg-slate-900/90 backdrop-blur-md border-b border-slate-200 dark:border-slate-700 z-50">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="bg-gradient-to-r from-orange-500 to-green-500 p-2 rounded-lg">
              <TrendingUp className="h-6 w-6 text-white" />
            </div>
            <div>
              <span className="text-xl font-bold text-slate-800 dark:text-white">StockPredict India</span>
              <p className="text-sm text-slate-600 dark:text-slate-300">Real-time NSE/BSE Predictions</p>
            </div>
          </div>
          <div className="hidden md:flex items-center space-x-6">
            <button 
              onClick={() => scrollToSection('dashboard')}
              className="text-slate-600 dark:text-slate-300 hover:text-slate-800 dark:hover:text-white transition-colors flex items-center space-x-1"
            >
              <BarChart3 className="h-4 w-4" />
              <span>Dashboard</span>
            </button>
            <button 
              onClick={() => scrollToSection('metrics')}
              className="text-slate-600 dark:text-slate-300 hover:text-slate-800 dark:hover:text-white transition-colors flex items-center space-x-1"
            >
              <Activity className="h-4 w-4" />
              <span>Analytics</span>
            </button>
            <button 
              onClick={() => scrollToSection('performance')}
              className="text-slate-600 dark:text-slate-300 hover:text-slate-800 dark:hover:text-white transition-colors flex items-center space-x-1"
            >
              <Building2 className="h-4 w-4" />
              <span>Performance</span>
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};
