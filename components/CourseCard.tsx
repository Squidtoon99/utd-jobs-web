import { Clock, Award, TrendingUp } from "lucide-react";
import { Card, CardContent } from "./ui/card";
import { Badge } from "./ui/badge";
import { Progress } from "./ui/progress";

interface CourseCardProps {
  title: string;
  provider: string;
  duration: string;
  level: string;
  relevance: number;
  image: string;
  progress?: number;
}

export function CourseCard({ title, provider, duration, level, relevance, image, progress }: CourseCardProps) {
  return (
    <Card className="hover:shadow-lg transition-shadow overflow-hidden">
      <div className="h-32 bg-gradient-to-br from-orange-500 to-green-600 relative overflow-hidden">
        <img src={image} alt={title} className="w-full h-full object-cover opacity-80" />
        <Badge className="absolute top-2 right-2 bg-white text-orange-600 hover:bg-white">
          <TrendingUp className="w-3 h-3 mr-1" />
          {relevance}% relevant
        </Badge>
      </div>
      <CardContent className="p-4">
        <h4 className="mb-2">{title}</h4>
        <p className="text-sm text-gray-600 mb-3">{provider}</p>
        
        <div className="flex items-center gap-4 text-sm text-gray-600 mb-3">
          <div className="flex items-center gap-1">
            <Clock className="w-4 h-4" />
            {duration}
          </div>
          <div className="flex items-center gap-1">
            <Award className="w-4 h-4" />
            {level}
          </div>
        </div>
        
        {progress !== undefined && (
          <div>
            <div className="flex justify-between text-sm mb-1">
              <span className="text-gray-600">Progress</span>
              <span className="text-orange-600">{progress}%</span>
            </div>
            <Progress value={progress} className="h-2" />
          </div>
        )}
      </CardContent>
    </Card>
  );
}
