import { Card, CardContent } from "./ui/card";
import { TrendingUp, TrendingDown, Target, Zap } from "lucide-react";

export function StatsOverview() {
  const stats = [
    {
      label: "Profile Views",
      value: "127",
      change: "+12%",
      isPositive: true,
      icon: TrendingUp,
      color: "text-blue-600",
      bgColor: "bg-blue-100"
    },
    {
      label: "Avg Match Score",
      value: "89%",
      change: "+5%",
      isPositive: true,
      icon: Target,
      color: "text-orange-600",
      bgColor: "bg-orange-100"
    },
    {
      label: "Interview Rate",
      value: "25%",
      change: "0%",
      isPositive: true,
      icon: Zap,
      color: "text-green-600",
      bgColor: "bg-green-100"
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
      {stats.map((stat, index) => {
        const Icon = stat.icon;
        return (
          <Card key={index}>
            <CardContent className="p-4">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-xs text-gray-600 mb-1">{stat.label}</p>
                  <p className="text-2xl mb-1">{stat.value}</p>
                  <div className="flex items-center gap-1">
                    {stat.isPositive ? (
                      <TrendingUp className="w-3 h-3 text-green-600" />
                    ) : (
                      <TrendingDown className="w-3 h-3 text-red-600" />
                    )}
                    <span className={`text-xs ${stat.isPositive ? "text-green-600" : "text-red-600"}`}>
                      {stat.change}
                    </span>
                    <span className="text-xs text-gray-500">vs last week</span>
                  </div>
                </div>
                <div className={`w-10 h-10 rounded-lg ${stat.bgColor} flex items-center justify-center`}>
                  <Icon className={`w-5 h-5 ${stat.color}`} />
                </div>
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
