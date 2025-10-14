import { Card, CardContent } from "./ui/card";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from "recharts";

export function SkillsProgressChart() {
  const data = [
    { skill: "Python", proficiency: 85, color: "#f97316" },
    { skill: "Java", proficiency: 90, color: "#f97316" },
    { skill: "React", proficiency: 75, color: "#22c55e" },
    { skill: "Node.js", proficiency: 70, color: "#22c55e" },
    { skill: "SQL", proficiency: 80, color: "#3b82f6" },
    { skill: "AWS", proficiency: 60, color: "#3b82f6" }
  ];

  return (
    <Card>
      <CardContent className="p-4">
        <h3 className="text-sm mb-3">Your Skills Proficiency</h3>
        <ResponsiveContainer width="100%" height={250}>
          <BarChart data={data} layout="horizontal">
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis type="number" domain={[0, 100]} tick={{ fontSize: 12 }} />
            <YAxis type="category" dataKey="skill" tick={{ fontSize: 12 }} width={60} />
            <Tooltip 
              formatter={(value: any) => [`${value}%`, "Proficiency"]}
              contentStyle={{ fontSize: 12 }}
            />
            <Bar dataKey="proficiency" radius={[0, 8, 8, 0]}>
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
