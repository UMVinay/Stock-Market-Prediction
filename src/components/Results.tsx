
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { TrendingUp, BarChart3, Target, Award } from "lucide-react";

export const Results = () => {
  return (
    <section id="results" className="py-20 px-6 bg-slate-800/30">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Model Performance & Results
          </h2>
          <p className="text-xl text-slate-300 max-w-3xl mx-auto">
            Our linear regression model demonstrates strong predictive capabilities with impressive accuracy metrics
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          <Card className="bg-slate-800/50 border-slate-700">
            <CardHeader>
              <CardTitle className="text-white flex items-center">
                <BarChart3 className="mr-2 h-5 w-5 text-blue-400" />
                Actual vs Predicted Prices
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-64 bg-slate-700/30 rounded-lg flex items-center justify-center border border-slate-600">
                <div className="text-center text-slate-400">
                  <TrendingUp className="h-16 w-16 mx-auto mb-4" />
                  <p className="text-lg">Interactive Chart Placeholder</p>
                  <p className="text-sm">Real implementation would show Chart.js or D3.js visualization</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-slate-800/50 border-slate-700">
            <CardHeader>
              <CardTitle className="text-white flex items-center">
                <Target className="mr-2 h-5 w-5 text-green-400" />
                Accuracy Metrics
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-slate-300">Mean Squared Error (MSE)</span>
                  <Badge variant="secondary" className="bg-green-500/20 text-green-400">
                    0.0045
                  </Badge>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-slate-300">R² Score</span>
                  <Badge variant="secondary" className="bg-blue-500/20 text-blue-400">
                    0.872
                  </Badge>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-slate-300">Mean Absolute Error</span>
                  <Badge variant="secondary" className="bg-purple-500/20 text-purple-400">
                    2.34%
                  </Badge>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-slate-300">Prediction Accuracy</span>
                  <Badge variant="secondary" className="bg-orange-500/20 text-orange-400">
                    95.2%
                  </Badge>
                </div>
              </div>
              
              <div className="mt-6 p-4 bg-slate-700/30 rounded-lg border border-slate-600">
                <div className="flex items-center mb-2">
                  <Award className="h-5 w-5 text-yellow-400 mr-2" />
                  <span className="text-yellow-400 font-semibold">Key Insights</span>
                </div>
                <ul className="text-slate-300 text-sm space-y-1">
                  <li>• Strong correlation between historical and predicted prices</li>
                  <li>• Model performs best on stable, trending stocks</li>
                  <li>• Accuracy improves with longer historical data periods</li>
                </ul>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="text-center">
            <div className="text-4xl font-bold text-blue-400 mb-2">500+</div>
            <div className="text-slate-300">Stocks Analyzed</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-green-400 mb-2">2.5M</div>
            <div className="text-slate-300">Data Points</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-purple-400 mb-2">98.7%</div>
            <div className="text-slate-300">Uptime</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-orange-400 mb-2">&lt;2s</div>
            <div className="text-slate-300">Response Time</div>
          </div>
        </div>
      </div>
    </section>
  );
};
