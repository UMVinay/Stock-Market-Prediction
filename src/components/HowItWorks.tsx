
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Database, Settings, Brain, BarChart, Eye } from "lucide-react";

export const HowItWorks = () => {
  const steps = [
    {
      icon: Database,
      title: "Data Collection",
      description: "Gather historical stock data including prices, volumes, and market indicators from reliable financial APIs",
      color: "text-blue-400"
    },
    {
      icon: Settings,
      title: "Data Preprocessing",
      description: "Clean, normalize, and prepare data by handling missing values and creating relevant features",
      color: "text-green-400"
    },
    {
      icon: Brain,
      title: "Model Training",
      description: "Train linear regression models using historical data to identify patterns and relationships",
      color: "text-purple-400"
    },
    {
      icon: BarChart,
      title: "Model Evaluation",
      description: "Assess model performance using metrics like MSE (Mean Squared Error) and R² Score",
      color: "text-orange-400"
    },
    {
      icon: Eye,
      title: "Results Visualization",
      description: "Display predictions through interactive charts comparing actual vs predicted prices",
      color: "text-pink-400"
    }
  ];

  return (
    <section id="how-it-works" className="py-20 px-6 bg-slate-800/30">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            How It Works
          </h2>
          <p className="text-xl text-slate-300 max-w-3xl mx-auto">
            A comprehensive overview of our AI-powered stock prediction methodology
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
          {steps.map((step, index) => (
            <Card key={index} className="bg-slate-800/50 border-slate-700 hover:bg-slate-800/70 transition-all duration-300 hover:scale-105 relative">
              <CardHeader className="text-center">
                <div className="mx-auto mb-4 p-3 bg-slate-700/50 rounded-full w-fit">
                  <step.icon className={`h-8 w-8 ${step.color}`} />
                </div>
                <div className="absolute -top-3 -right-3 bg-gradient-to-r from-blue-500 to-purple-500 text-white text-sm font-bold rounded-full w-8 h-8 flex items-center justify-center">
                  {index + 1}
                </div>
                <CardTitle className="text-white text-lg">{step.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-slate-300 text-sm text-center">{step.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-16 text-center">
          <div className="inline-flex items-center space-x-4 bg-slate-800/50 border border-slate-700 rounded-2xl px-8 py-4">
            <span className="text-slate-300">Process Flow:</span>
            <div className="flex items-center space-x-2">
              {steps.map((_, index) => (
                <div key={index} className="flex items-center">
                  <div className="w-3 h-3 bg-blue-400 rounded-full"></div>
                  {index < steps.length - 1 && <div className="w-8 h-0.5 bg-slate-600"></div>}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
