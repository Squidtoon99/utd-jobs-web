import { Card, CardContent } from "./ui/card";
import { Badge } from "./ui/badge";
import { Progress } from "./ui/progress";
import { ArrowRight, CheckCircle2, Circle, Target, Trophy } from "lucide-react";
import { Button } from "./ui/button";

interface PathwayNode {
  id: string;
  type: "course" | "project" | "skill" | "goal";
  title: string;
  status: "completed" | "in-progress" | "locked" | "available";
  progress?: number;
  description?: string;
  duration?: string;
}

interface PathwayFlowchartProps {
  pathway: PathwayNode[][];
}

export function PathwayFlowchart({ pathway }: PathwayFlowchartProps) {
  const getStatusIcon = (status: string) => {
    switch (status) {
      case "completed":
        return <CheckCircle2 className="w-5 h-5 text-green-600" />;
      case "in-progress":
        return <Circle className="w-5 h-5 text-orange-600 fill-orange-200" />;
      case "locked":
        return <Circle className="w-5 h-5 text-gray-300" />;
      default:
        return <Circle className="w-5 h-5 text-blue-600" />;
    }
  };

  const getNodeStyle = (status: string, type: string) => {
    const baseClasses = "relative transition-all hover:shadow-lg";
    
    if (status === "locked") {
      return `${baseClasses} opacity-50 cursor-not-allowed`;
    }
    if (status === "completed") {
      return `${baseClasses} border-2 border-green-200 bg-green-50`;
    }
    if (status === "in-progress") {
      return `${baseClasses} border-2 border-orange-300 bg-orange-50`;
    }
    return `${baseClasses} border-2 border-blue-200 bg-blue-50 cursor-pointer`;
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case "course":
        return "bg-blue-600";
      case "project":
        return "bg-purple-600";
      case "skill":
        return "bg-green-600";
      case "goal":
        return "bg-orange-600";
      default:
        return "bg-gray-600";
    }
  };

  return (
    <div className="relative py-4">
      {/* Legend */}
      <div className="flex flex-wrap gap-3 mb-4 pb-3 border-b text-xs">
        <div className="flex items-center gap-1.5">
          <div className="w-2.5 h-2.5 rounded-full bg-blue-600"></div>
          <span className="text-gray-600">Course</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-2.5 h-2.5 rounded-full bg-purple-600"></div>
          <span className="text-gray-600">Project</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-2.5 h-2.5 rounded-full bg-green-600"></div>
          <span className="text-gray-600">Skill</span>
        </div>
        <div className="flex items-center gap-1.5">
          <CheckCircle2 className="w-3.5 h-3.5 text-green-600" />
          <span className="text-gray-600">Completed</span>
        </div>
        <div className="flex items-center gap-1.5">
          <Circle className="w-3.5 h-3.5 text-orange-600 fill-orange-200" />
          <span className="text-gray-600">In Progress</span>
        </div>
      </div>

      {/* Flowchart */}
      <div className="space-y-4">
        {pathway.map((row, rowIndex) => (
          <div key={rowIndex} className="relative">
            {/* Row Label */}
            <div className="mb-2 flex items-center gap-2">
              <span className="px-2 py-0.5 bg-gray-100 rounded-full text-xs">
                Step {rowIndex + 1}
              </span>
              {rowIndex === pathway.length - 1 && (
                <Badge className="bg-orange-600 text-xs h-5">
                  <Trophy className="w-2.5 h-2.5 mr-1" />
                  Goal
                </Badge>
              )}
            </div>

            {/* Nodes in this row */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
              {row.map((node, nodeIndex) => (
                <Card
                  key={node.id}
                  className={getNodeStyle(node.status, node.type)}
                >
                  <CardContent className="p-3">
                    <div className="flex items-start justify-between mb-1.5">
                      <div className="flex items-center gap-1.5">
                        <div className={`w-1.5 h-1.5 rounded-full ${getTypeColor(node.type)}`}></div>
                        {getStatusIcon(node.status)}
                      </div>
                      <Badge variant="outline" className="text-xs h-4 px-1.5">
                        {node.type}
                      </Badge>
                    </div>

                    <h4 className="mb-1 text-sm leading-tight">{node.title}</h4>
                    
                    {node.description && (
                      <p className="text-xs text-gray-600 mb-2 line-clamp-2">{node.description}</p>
                    )}

                    {node.duration && (
                      <p className="text-xs text-gray-500 mb-2">{node.duration}</p>
                    )}

                    {node.progress !== undefined && (
                      <div className="space-y-0.5">
                        <div className="flex justify-between text-xs">
                          <span className="text-gray-600">Progress</span>
                          <span className="text-orange-600">{node.progress}%</span>
                        </div>
                        <Progress value={node.progress} className="h-1" />
                      </div>
                    )}

                    {node.status === "available" && (
                      <Button size="sm" className="w-full mt-2 h-7 text-xs bg-blue-600 hover:bg-blue-700">
                        Start
                      </Button>
                    )}
                    {node.status === "in-progress" && (
                      <Button size="sm" variant="outline" className="w-full mt-2 h-7 text-xs">
                        Continue
                      </Button>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Arrow to next row */}
            {rowIndex < pathway.length - 1 && (
              <div className="flex justify-center my-2">
                <ArrowRight className="w-4 h-4 text-gray-400 rotate-90" />
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Final Goal Highlight */}
      <div className="mt-4 p-4 bg-gradient-to-r from-orange-50 to-green-50 rounded-lg border-2 border-dashed border-orange-300">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 bg-orange-600 rounded-full flex items-center justify-center flex-shrink-0">
            <Target className="w-5 h-5 text-white" />
          </div>
          <div>
            <p className="text-sm text-gray-700 mb-2">
              Complete this pathway to be fully prepared for Software Engineering and Data Analyst positions at top companies like Texas Instruments, American Airlines, and AT&T.
            </p>
            <div className="flex gap-2">
              <Badge className="bg-orange-600 text-xs h-5">Software Engineer</Badge>
              <Badge className="bg-green-600 text-xs h-5">Data Analyst</Badge>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
