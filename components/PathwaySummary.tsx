import { Card, CardContent } from "./ui/card";
import { Progress } from "./ui/progress";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { ArrowRight, CheckCircle2, Circle } from "lucide-react";

export function PathwaySummary() {
  return (
    <Card>
      <CardContent className="p-4">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-sm">Learning Pathway Progress</h3>
          <Badge variant="outline" className="text-xs">4 steps</Badge>
        </div>
        
        <div className="space-y-2 mb-3">
          <div className="flex items-center justify-between text-xs">
            <span className="text-gray-600">Overall Progress</span>
            <span className="text-orange-600">35%</span>
          </div>
          <Progress value={35} className="h-2" />
        </div>

        <div className="space-y-2 mb-4">
          <div className="flex items-center gap-2 text-xs">
            <CheckCircle2 className="w-3.5 h-3.5 text-green-600 flex-shrink-0" />
            <span className="text-gray-600">2 courses in progress</span>
          </div>
          <div className="flex items-center gap-2 text-xs">
            <Circle className="w-3.5 h-3.5 text-blue-600 flex-shrink-0" />
            <span className="text-gray-600">3 skills available</span>
          </div>
          <div className="flex items-center gap-2 text-xs">
            <Circle className="w-3.5 h-3.5 text-gray-300 flex-shrink-0" />
            <span className="text-gray-400">2 projects locked</span>
          </div>
        </div>

        <Button className="w-full h-8 text-xs bg-green-600 hover:bg-green-700">
          View Full Pathway
          <ArrowRight className="w-3 h-3 ml-1" />
        </Button>
      </CardContent>
    </Card>
  );
}
