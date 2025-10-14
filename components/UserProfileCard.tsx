import { Card, CardContent } from "./ui/card";
import { Avatar, AvatarFallback } from "./ui/avatar";
import { Badge } from "./ui/badge";
import { Progress } from "./ui/progress";
import { Award, Target, Briefcase } from "lucide-react";

export function UserProfileCard() {
  return (
    <Card>
      <CardContent className="p-6">
        <div className="text-center mb-6">
          <Avatar className="w-20 h-20 mx-auto mb-3">
            <AvatarFallback className="bg-gradient-to-br from-orange-500 to-green-600 text-white text-xl">
              AS
            </AvatarFallback>
          </Avatar>
          <h3 className="mb-1">Alex Smith</h3>
          <p className="text-sm text-gray-600">Computer Science, Class of 2026</p>
          <p className="text-sm text-orange-600">University of Texas at Dallas</p>
        </div>
        
        <div className="space-y-4">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Target className="w-4 h-4 text-orange-600" />
              <span className="text-sm">Profile Completion</span>
            </div>
            <Progress value={75} className="h-2" />
            <p className="text-xs text-gray-500 mt-1">75% complete</p>
          </div>
          
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Briefcase className="w-4 h-4 text-green-600" />
              <span className="text-sm">Target Roles</span>
            </div>
            <div className="flex flex-wrap gap-2">
              <Badge variant="secondary">Software Engineer</Badge>
              <Badge variant="secondary">Data Analyst</Badge>
            </div>
          </div>
          
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Award className="w-4 h-4 text-orange-600" />
              <span className="text-sm">Top Skills</span>
            </div>
            <div className="flex flex-wrap gap-2">
              <Badge className="bg-orange-100 text-orange-700">Python</Badge>
              <Badge className="bg-orange-100 text-orange-700">Java</Badge>
              <Badge className="bg-orange-100 text-orange-700">React</Badge>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
