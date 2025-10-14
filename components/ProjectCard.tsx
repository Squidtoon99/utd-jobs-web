import { Github, ExternalLink, Users } from "lucide-react";
import { Card, CardContent } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";

interface ProjectCardProps {
  title: string;
  description: string;
  difficulty: string;
  technologies: string[];
  estimatedTime: string;
  applicants?: number;
}

export function ProjectCard({ title, description, difficulty, technologies, estimatedTime, applicants }: ProjectCardProps) {
  const difficultyColors = {
    Beginner: "bg-green-100 text-green-700",
    Intermediate: "bg-orange-100 text-orange-700",
    Advanced: "bg-red-100 text-red-700"
  };

  return (
    <Card className="hover:shadow-lg transition-shadow">
      <CardContent className="p-5">
        <div className="flex items-start justify-between mb-3">
          <div className="flex-1">
            <h4 className="mb-2">{title}</h4>
            <p className="text-sm text-gray-600 mb-3">{description}</p>
          </div>
          <Badge className={difficultyColors[difficulty as keyof typeof difficultyColors]}>
            {difficulty}
          </Badge>
        </div>
        
        <div className="flex flex-wrap gap-2 mb-3">
          {technologies.map((tech) => (
            <Badge key={tech} variant="outline" className="text-xs">{tech}</Badge>
          ))}
        </div>
        
        <div className="flex items-center justify-between pt-3 border-t">
          <div className="text-sm text-gray-600">
            <span>{estimatedTime}</span>
            {applicants && (
              <span className="ml-3 inline-flex items-center gap-1">
                <Users className="w-3 h-3" />
                {applicants} working on this
              </span>
            )}
          </div>
          <div className="flex gap-2">
            <Button variant="ghost" size="sm">
              <Github className="w-4 h-4" />
            </Button>
            <Button variant="default" size="sm" className="bg-green-600 hover:bg-green-700">
              Start Project
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
