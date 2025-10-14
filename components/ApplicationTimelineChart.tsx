import { Card, CardContent } from "./ui/card";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts";

export function ApplicationTimelineChart() {
  const data = [
    { week: "Week 1", applications: 2, responses: 0 },
    { week: "Week 2", applications: 5, responses: 1 },
    { week: "Week 3", applications: 3, responses: 2 },
    { week: "Week 4", applications: 4, responses: 1 }
  ];

  return (
    <Card>
      <CardContent className="p-4">
        <h3 className="text-sm mb-3">Application Activity (Last 4 Weeks)</h3>
        <ResponsiveContainer width="100%" height={200}>
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis 
              dataKey="week" 
              tick={{ fontSize: 12 }}
            />
            <YAxis tick={{ fontSize: 12 }} />
            <Tooltip contentStyle={{ fontSize: 12 }} />
            <Legend 
              wrapperStyle={{ fontSize: 12 }}
              iconType="line"
            />
            <Line 
              type="monotone" 
              dataKey="applications" 
              stroke="#f97316" 
              strokeWidth={2}
              dot={{ fill: "#f97316", r: 4 }}
              name="Applications Sent"
            />
            <Line 
              type="monotone" 
              dataKey="responses" 
              stroke="#22c55e" 
              strokeWidth={2}
              dot={{ fill: "#22c55e", r: 4 }}
              name="Responses Received"
            />
          </LineChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
