
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Brain, Smartphone, Clock, MessageSquare, Zap, Globe } from "lucide-react";

export const FutureScope = () => {
  const futureFeatures = [
    {
      icon: Brain,
      title: "LSTM Neural Networks",
      description: "Implement advanced deep learning models for more sophisticated pattern recognition",
      status: "Planned",
      color: "text-blue-400",
      bgColor: "bg-blue-500/10"
    },
    {
      icon: Clock,
      title: "Real-time Predictions",
      description: "Live market data integration with instant prediction updates",
      status: "In Development",
      color: "text-green-400",
      bgColor: "bg-green-500/10"
    },
    {
      icon: MessageSquare,
      title: "Sentiment Analysis",
      description: "Incorporate news and social media sentiment into prediction models",
      status: "Research Phase",
      color: "text-purple-400",
      bgColor: "bg-purple-500/10"
    },
    {
      icon: Smartphone,
      title: "Mobile Dashboard",
      description: "Native mobile app for on-the-go stock predictions and alerts",
      status: "Concept",
      color: "text-orange-400",
      bgColor: "bg-orange-500/10"
    },
    {
      icon: Zap,
      title: "ARIMA Integration",
      description: "Combine linear regression with ARIMA models for enhanced accuracy",
      status: "Testing",
      color: "text-yellow-400",
      bgColor: "bg-yellow-500/10"
    },
    {
      icon: Globe,
      title: "Global Markets",
      description: "Expand support to international stock exchanges and currencies",
      status: "Future",
      color: "text-pink-400",
      bgColor: "bg-pink-500/10"
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "In Development": return "bg-green-500/20 text-green-400";
      case "Testing": return "bg-yellow-500/20 text-yellow-400";
      case "Planned": return "bg-blue-500/20 text-blue-400";
      case "Research Phase": return "bg-purple-500/20 text-purple-400";
      default: return "bg-slate-500/20 text-slate-400";
    }
  };

  return (
    <section className="py-20 px-6 bg-gradient-to-b from-slate-800/30 to-slate-900">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Future Scope & Roadmap
          </h2>
          <p className="text-xl text-slate-300 max-w-3xl mx-auto">
            Exciting developments planned to enhance our stock prediction platform with cutting-edge AI technologies
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {futureFeatures.map((feature, index) => (
            <Card key={index} className={`bg-slate-800/50 border-slate-700 hover:bg-slate-800/70 transition-all duration-300 hover:scale-105 ${feature.bgColor}`}>
              <CardHeader>
                <div className="flex items-center justify-between mb-2">
                  <feature.icon className={`h-8 w-8 ${feature.color}`} />
                  <Badge className={getStatusColor(feature.status)}>
                    {feature.status}
                  </Badge>
                </div>
                <CardTitle className="text-white">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-slate-300">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center">
          <div className="inline-block bg-slate-800/50 border border-slate-700 rounded-2xl p-8 max-w-2xl">
            <h3 className="text-2xl font-bold text-white mb-4">
              Join Our Journey
            </h3>
            <p className="text-slate-300 mb-6">
              This project represents the collaborative effort of students at GM University's Faculty of Engineering and Technology. 
              We're committed to advancing the field of AI-powered financial analysis through continued research and development.
            </p>
            <div className="flex flex-wrap justify-center gap-2">
              <Badge variant="outline" className="border-blue-500/50 text-blue-400">Machine Learning</Badge>
              <Badge variant="outline" className="border-green-500/50 text-green-400">Financial Technology</Badge>
              <Badge variant="outline" className="border-purple-500/50 text-purple-400">Data Science</Badge>
              <Badge variant="outline" className="border-orange-500/50 text-orange-400">Academic Research</Badge>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
