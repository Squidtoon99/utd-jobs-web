import { Card, CardContent } from "./ui/card";
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from "recharts";

export function ApplicationStatusChart() {
  const data = [
    { name: "Applied", value: 2, color: "#3b82f6" },
    { name: "Interview", value: 1, color: "#f97316" },
    { name: "Offer", value: 1, color: "#22c55e" }
  ];

  return (
    <Card>
      <CardContent className="p-4">
        <h3 className="text-sm mb-3">Application Status Breakdown</h3>
        <ResponsiveContainer width="100%" height={200}>
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={50}
              outerRadius={70}
              paddingAngle={5}
              dataKey="value"
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip />
            <Legend 
              verticalAlign="bottom" 
              height={36}
              formatter={(value, entry: any) => (
                <span className="text-xs">{value} ({entry.payload.value})</span>
              )}
            />
          </PieChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
