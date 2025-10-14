import { Card, CardContent } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Clock, CheckCircle2, XCircle, AlertCircle, MoreVertical } from "lucide-react";

interface Application {
  id: string;
  company: string;
  position: string;
  status: "applied" | "interview" | "offer" | "rejected";
  appliedDate: string;
  nextStep?: string;
}

export function ApplicationTracker() {
  const applications: Application[] = [
    {
      id: "1",
      company: "Texas Instruments",
      position: "Software Engineering Intern",
      status: "interview",
      appliedDate: "Oct 10, 2025",
      nextStep: "Technical Interview - Oct 20"
    },
    {
      id: "2",
      company: "American Airlines",
      position: "Full Stack Developer",
      status: "applied",
      appliedDate: "Oct 12, 2025"
    },
    {
      id: "3",
      company: "Capital One",
      position: "Software Engineer - New Grad",
      status: "offer",
      appliedDate: "Oct 5, 2025",
      nextStep: "Respond by Oct 25"
    },
    {
      id: "4",
      company: "JPMorgan Chase",
      position: "Technology Analyst",
      status: "applied",
      appliedDate: "Oct 13, 2025"
    }
  ];

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "interview":
        return <Clock className="w-4 h-4 text-orange-600" />;
      case "offer":
        return <CheckCircle2 className="w-4 h-4 text-green-600" />;
      case "rejected":
        return <XCircle className="w-4 h-4 text-red-600" />;
      default:
        return <AlertCircle className="w-4 h-4 text-blue-600" />;
    }
  };

  const getStatusBadge = (status: string) => {
    const styles = {
      applied: "bg-blue-100 text-blue-700",
      interview: "bg-orange-100 text-orange-700",
      offer: "bg-green-100 text-green-700",
      rejected: "bg-red-100 text-red-700"
    };
    return (
      <Badge className={`${styles[status as keyof typeof styles]} text-xs h-5`}>
        {status.charAt(0).toUpperCase() + status.slice(1)}
      </Badge>
    );
  };

  const stats = {
    total: applications.length,
    interview: applications.filter(a => a.status === "interview").length,
    offer: applications.filter(a => a.status === "offer").length
  };

  return (
    <div>
      <div className="grid grid-cols-3 gap-3 mb-4">
        <Card>
          <CardContent className="p-3 text-center">
            <div className="text-2xl mb-1">{stats.total}</div>
            <div className="text-xs text-gray-600">Total Applied</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-3 text-center">
            <div className="text-2xl text-orange-600 mb-1">{stats.interview}</div>
            <div className="text-xs text-gray-600">Interviews</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-3 text-center">
            <div className="text-2xl text-green-600 mb-1">{stats.offer}</div>
            <div className="text-xs text-gray-600">Offers</div>
          </CardContent>
        </Card>
      </div>

      <div className="space-y-3">
        {applications.map((app) => (
          <Card key={app.id} className="hover:shadow-md transition-shadow">
            <CardContent className="p-4">
              <div className="flex items-start justify-between mb-2">
                <div className="flex items-start gap-3 flex-1">
                  {getStatusIcon(app.status)}
                  <div className="flex-1 min-w-0">
                    <h4 className="text-sm mb-1 truncate">{app.position}</h4>
                    <p className="text-xs text-gray-600">{app.company}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  {getStatusBadge(app.status)}
                  <Button variant="ghost" size="icon" className="h-6 w-6">
                    <MoreVertical className="w-3 h-3" />
                  </Button>
                </div>
              </div>
              
              <div className="flex items-center justify-between text-xs text-gray-500 pt-2 border-t">
                <span>Applied {app.appliedDate}</span>
                {app.nextStep && (
                  <span className="text-orange-600">{app.nextStep}</span>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
