import { Card, CardContent } from "./ui/card";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

export function JobMatchChart() {
  const data = [
    { category: "Software Eng", match: 95 },
    { category: "Full Stack", match: 92 },
    { category: "Data Analyst", match: 88 },
    { category: "Backend Dev", match: 85 },
    { category: "Frontend Dev", match: 82 }
  ];

  return (
    <Card>
      <CardContent className="p-4">
        <h3 className="text-sm mb-3">Job Match Scores by Role</h3>
        <ResponsiveContainer width="100%" height={180}>
          <AreaChart data={data}>
            <defs>
              <linearGradient id="colorMatch" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#f97316" stopOpacity={0.8}/>
                <stop offset="95%" stopColor="#f97316" stopOpacity={0.1}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis 
              dataKey="category" 
              tick={{ fontSize: 11 }}
              angle={-15}
              textAnchor="end"
              height={60}
            />
            <YAxis 
              domain={[70, 100]} 
              tick={{ fontSize: 12 }}
            />
            <Tooltip 
              formatter={(value: any) => [`${value}%`, "Match Score"]}
              contentStyle={{ fontSize: 12 }}
            />
            <Area 
              type="monotone" 
              dataKey="match" 
              stroke="#f97316" 
              strokeWidth={2}
              fillOpacity={1} 
              fill="url(#colorMatch)" 
            />
          </AreaChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
