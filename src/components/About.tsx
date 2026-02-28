
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Target, Lightbulb, TrendingUp, Users } from "lucide-react";

export const About = () => {
  return (
    <section id="about" className="py-20 px-6">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            About Our Project
          </h2>
          <p className="text-xl text-slate-300 max-w-3xl mx-auto">
            Exploring the power of machine learning in financial forecasting through innovative research and development
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="bg-slate-800/50 border-slate-700 hover:bg-slate-800/70 transition-all duration-300 hover:scale-105">
            <CardHeader>
              <Lightbulb className="h-8 w-8 text-yellow-400 mb-2" />
              <CardTitle className="text-white">Introduction</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-slate-300">
                Stock price prediction is crucial for investors and financial institutions. Our AI-powered approach uses linear regression to analyze historical patterns and forecast future trends.
              </p>
            </CardContent>
          </Card>

          <Card className="bg-slate-800/50 border-slate-700 hover:bg-slate-800/70 transition-all duration-300 hover:scale-105">
            <CardHeader>
              <Target className="h-8 w-8 text-red-400 mb-2" />
              <CardTitle className="text-white">Problem Statement</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-slate-300">
                Traditional stock analysis methods are often subjective and time-consuming. We aim to create an automated, data-driven solution for more accurate predictions.
              </p>
            </CardContent>
          </Card>

          <Card className="bg-slate-800/50 border-slate-700 hover:bg-slate-800/70 transition-all duration-300 hover:scale-105">
            <CardHeader>
              <TrendingUp className="h-8 w-8 text-green-400 mb-2" />
              <CardTitle className="text-white">Objectives</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-slate-300">
                Develop a robust linear regression model, create an intuitive user interface, and demonstrate the effectiveness of machine learning in financial forecasting.
              </p>
            </CardContent>
          </Card>

          <Card className="bg-slate-800/50 border-slate-700 hover:bg-slate-800/70 transition-all duration-300 hover:scale-105">
            <CardHeader>
              <Users className="h-8 w-8 text-blue-400 mb-2" />
              <CardTitle className="text-white">Why It Matters</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-slate-300">
                Empowers investors with data-driven insights, reduces risk through better predictions, and democratizes access to advanced financial analysis tools.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};
