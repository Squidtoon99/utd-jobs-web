"use client"
import { useState, useRef } from "react";
import { UserProfileCard } from "@/components/UserProfileCard";
import { JobCard } from "@/components/JobCard";
import { PathwaySummary } from "@/components/PathwaySummary";
import { ApplicationTracker } from "@/components/ApplicationTracker";
import { ChatBot } from "@/components/ChatBot";
import { StatsOverview } from "@/components/StatsOverview";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { TrendingUp, Route, ChevronLeft, ChevronRight, Briefcase, LayoutDashboard, BarChart3 } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import Nav from "@/components/nav";

function App() {
  const [activeTab, setActiveTab] = useState("dashboard");
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: "left" | "right") => {
    if (scrollContainerRef.current) {
      const scrollAmount = 400;
      scrollContainerRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth"
      });
    }
  };

  // Mock data - in a real app, this would come from a backend/Supabase
  const topJobs = [
    {
      company: "Texas Instruments",
      title: "Software Engineering Intern",
      location: "Dallas, TX",
      type: "Internship",
      salary: "$30-40/hr",
      posted: "2 days ago",
      matchScore: 95,
      skills: ["Java", "Python", "Data Structures", "Algorithms"]
    },
    {
      company: "American Airlines",
      title: "Full Stack Developer",
      location: "Fort Worth, TX",
      type: "Full-time",
      salary: "$85-110k",
      posted: "1 week ago",
      matchScore: 92,
      skills: ["React", "Node.js", "AWS", "TypeScript"]
    },
    {
      company: "AT&T",
      title: "Data Analyst Intern",
      location: "Dallas, TX",
      type: "Internship",
      salary: "$28-35/hr",
      posted: "3 days ago",
      matchScore: 88,
      skills: ["Python", "SQL", "Tableau", "Excel"]
    },
    {
      company: "Capital One",
      title: "Software Engineer - New Grad",
      location: "Plano, TX",
      type: "Full-time",
      salary: "$95-125k",
      posted: "5 days ago",
      matchScore: 90,
      skills: ["Java", "Spring Boot", "React", "Kubernetes"]
    },
    {
      company: "JPMorgan Chase",
      title: "Technology Analyst",
      location: "Plano, TX",
      type: "Full-time",
      salary: "$90-115k",
      posted: "1 week ago",
      matchScore: 87,
      skills: ["Java", "Python", "SQL", "Agile"]
    }
  ];

  // Pathway flowchart data structure

  return (
    <div className="min-h-screen bg-gray-100/1">
      <Nav />
      
      <div className="container mx-auto px-4 py-8">
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
              {/* Left Sidebar - User Profile */}
              <div className="lg:col-span-1">
                <div className="sticky top-24 space-y-4">
                  <UserProfileCard />
                  <PathwaySummary />
                </div>
              </div>
              
              {/* Main Content */}
              <div className="lg:col-span-3 space-y-6">
                {/* Stats Overview */}
                <StatsOverview />

                {/* Top Jobs Section - Horizontal Scroll */}
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                      <TrendingUp className="w-5 h-5 text-orange-600" />
                      <h2>Top Jobs for You</h2>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button
                        variant="outline"
                        size="icon"
                        onClick={() => scroll("left")}
                        className="h-8 w-8"
                      >
                        <ChevronLeft className="w-4 h-4" />
                      </Button>
                      <Button
                        variant="outline"
                        size="icon"
                        onClick={() => scroll("right")}
                        className="h-8 w-8"
                      >
                        <ChevronRight className="w-4 h-4" />
                      </Button>
                      <a href="#" className="text-sm text-orange-600 hover:underline ml-2">View all</a>
                    </div>
                  </div>
                  <div
                    ref={scrollContainerRef}
                    className="flex gap-4 overflow-x-auto pb-4 snap-x snap-mandatory scrollbar-hide"
                    style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
                  >
                    {topJobs.map((job, index) => (
                      <div key={index} className="flex-none w-[400px] snap-start">
                        <JobCard {...job} />
                      </div>
                    ))}
                  </div>
                </div>
                
                {/* Application Tracker */}
                <div>
                  <div className="flex items-center gap-2 mb-4">
                    <Briefcase className="w-5 h-5 text-orange-600" />
                    <h2>Application Tracker</h2>
                  </div>
                  <ApplicationTracker />
                </div>
              </div>
            </div>
      </div>

      {/* ChatBot */}
      <ChatBot />
    </div>
  );
}

export default App;
