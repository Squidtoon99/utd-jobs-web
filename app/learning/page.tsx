import { PathwayFlowchart } from "@/components/PathwayFlowchart";
import { UserProfileCard } from "@/components/UserProfileCard";
import { TabsContent } from "@radix-ui/react-tabs";
import { Route } from "lucide-react";

const learningPathway = [
    // Step 1: Foundation courses
    [
      {
        id: "course-1",
        type: "course" as const,
        title: "Advanced Data Structures & Algorithms",
        status: "in-progress" as const,
        progress: 65,
        description: "Master essential CS fundamentals",
        duration: "12 weeks • UTD CS Department"
      },
      {
        id: "course-2",
        type: "course" as const,
        title: "Full Stack Web Development",
        status: "in-progress" as const,
        progress: 30,
        description: "Learn React, Node.js, and databases",
        duration: "8 weeks • Coursera"
      }
    ],
    // Step 2: Skills & Tools
    [
      {
        id: "skill-1",
        type: "skill" as const,
        title: "Cloud Computing with AWS",
        status: "available" as const,
        description: "Deploy and manage cloud applications",
        duration: "6 weeks • AWS Training"
      },
      {
        id: "skill-2",
        type: "skill" as const,
        title: "System Design Fundamentals",
        status: "locked" as const,
        description: "Learn to design scalable systems",
        duration: "4 weeks • UTD"
      },
      {
        id: "course-3",
        type: "course" as const,
        title: "Machine Learning Fundamentals",
        status: "available" as const,
        description: "Introduction to ML algorithms",
        duration: "10 weeks • edX"
      }
    ],
    // Step 3: Practical projects
    [
      {
        id: "project-1",
        type: "project" as const,
        title: "E-commerce Platform",
        status: "available" as const,
        description: "Full-stack app with payment integration",
        duration: "3-4 weeks"
      },
      {
        id: "project-2",
        type: "project" as const,
        title: "Real-time Chat Application",
        status: "locked" as const,
        description: "WebSocket-based communication app",
        duration: "2-3 weeks"
      }
    ],
    // Step 4: Final goal
    [
      {
        id: "goal-1",
        type: "goal" as const,
        title: "Ready for Top Tech Roles",
        status: "locked" as const,
        description: "Qualified for Software Engineering and Data Analyst positions at Texas Instruments, American Airlines, AT&T, and more"
      }
    ]
];
  
const Learning = () => {
    return   <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
              {/* Left Sidebar - User Profile */}
              <div className="lg:col-span-1">
                <div className="sticky top-24">
                  <UserProfileCard />
                </div>
              </div>
              
              {/* Main Content - Full Pathway */}
              <div className="lg:col-span-3">
                <div className="bg-white rounded-lg border p-6">
                  <div className="flex items-center gap-2 mb-2">
                    <Route className="w-5 h-5 text-green-600" />
                    <h2>Your Personalized Learning Pathway</h2>
                  </div>
                  <p className="text-sm text-gray-600 mb-4">
                    Follow this curated pathway to achieve your career goals
                  </p>
                  <PathwayFlowchart pathway={learningPathway} />
                </div>
              </div>
            </div>
};

export default Learning;