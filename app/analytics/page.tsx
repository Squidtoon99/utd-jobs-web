import { ApplicationStatusChart } from "@/components/ApplicationStatusChart";
import { ApplicationTimelineChart } from "@/components/ApplicationTimelineChart";
import { JobMatchChart } from "@/components/JobMatchChart";
import { SkillsProgressChart } from "@/components/SkillsProgressChart";
import { TabsContent } from "@/components/ui/tabs";
import { UserProfileCard } from "@/components/UserProfileCard";
import { BarChart3 } from "lucide-react";

const Analytics = () => {
    return <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
              {/* Left Sidebar - User Profile */}
              <div className="lg:col-span-1">
                <div className="sticky top-24">
                  <UserProfileCard />
                </div>
              </div>
              
              {/* Main Content - Charts & Analytics */}
              <div className="lg:col-span-3 space-y-6">
                <div className="flex items-center gap-2 mb-2">
                  <BarChart3 className="w-5 h-5 text-orange-600" />
                  <h2>Your Career Analytics</h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <ApplicationTimelineChart />
                  {/* <ApplicationStatusChart /> */}
                  <JobMatchChart />
                  <SkillsProgressChart />
                </div>
              </div>
            </div>
};

export default Analytics;