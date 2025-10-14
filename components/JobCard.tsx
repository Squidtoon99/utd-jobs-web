import { Bookmark, MapPin, DollarSign, Clock } from "lucide-react";
import { Card, CardContent } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";

interface JobCardProps {
  company: string;
  logo?: string;
  title: string;
  location: string;
  type: string;
  salary: string;
  posted: string;
  matchScore: number;
  skills: string[];
}

export function JobCard({ company, logo, title, location, type, salary, posted, matchScore, skills }: JobCardProps) {
  return (
    <Card className="hover:shadow-lg transition-shadow">
      <CardContent className="p-6">
        <div className="flex justify-between items-start mb-4">
          <div className="flex gap-4">
            <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center overflow-hidden">
              {logo ? (
                <img src={logo} alt={company} className="w-full h-full object-cover" />
              ) : (
                <span className="text-gray-600">{company[0]}</span>
              )}
            </div>
            <div>
              <h3 className="mb-1">{title}</h3>
              <p className="text-gray-600 text-sm">{company}</p>
            </div>
          </div>
          <Button variant="ghost" size="icon">
            <Bookmark className="w-4 h-4" />
          </Button>
        </div>
        
        <div className="flex flex-wrap gap-3 mb-4 text-sm text-gray-600">
          <div className="flex items-center gap-1">
            <MapPin className="w-4 h-4" />
            {location}
          </div>
          <div className="flex items-center gap-1">
            <DollarSign className="w-4 h-4" />
            {salary}
          </div>
          <div className="flex items-center gap-1">
            <Clock className="w-4 h-4" />
            {posted}
          </div>
        </div>
        
        <div className="flex flex-wrap gap-2 mb-4">
          {skills.slice(0, 3).map((skill) => (
            <Badge key={skill} variant="secondary">{skill}</Badge>
          ))}
          {skills.length > 3 && (
            <Badge variant="outline">+{skills.length - 3} more</Badge>
          )}
        </div>
        
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="text-sm">
              <span className="text-green-600">{matchScore}% match</span>
              <span className="text-gray-500"> • {type}</span>
            </div>
          </div>
          <Button className="bg-orange-600 hover:bg-orange-700">Apply Now</Button>
        </div>
      </CardContent>
    </Card>
  );
}
