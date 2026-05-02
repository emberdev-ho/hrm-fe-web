import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Users,
  Briefcase,
  Target,
  Clock,
  TrendingUp,
  TrendingDown,
  Plus,
  ArrowRight,
} from "lucide-react";
import { ImageWithFallback } from "@/components/figma/ImageWithFallback";

const metrics = [
  {
    title: "Active Jobs",
    value: "42",
    change: "+12%",
    trend: "up",
    icon: Briefcase,
    description: "from last month",
  },
  {
    title: "Candidates in Pipeline",
    value: "1,247",
    change: "+8%",
    trend: "up",
    icon: Users,
    description: "total active candidates",
  },
  {
    title: "Avg. Time to Hire",
    value: "18 days",
    change: "-3 days",
    trend: "up",
    icon: Clock,
    description: "industry avg: 23 days",
  },
  {
    title: "Fill Rate",
    value: "78%",
    change: "+5%",
    trend: "up",
    icon: Target,
    description: "this quarter",
  },
];

const recentJobs = [
  {
    id: 1,
    title: "Senior Frontend Developer",
    company: "TechCorp",
    candidates: 23,
    status: "Active",
    priority: "High",
    daysOpen: 5,
  },
  {
    id: 2,
    title: "Product Manager",
    company: "StartupXYZ",
    candidates: 41,
    status: "Active",
    priority: "Medium",
    daysOpen: 12,
  },
  {
    id: 3,
    title: "Data Scientist",
    company: "DataFlow Inc",
    candidates: 18,
    status: "On Hold",
    priority: "Low",
    daysOpen: 8,
  },
];

const topCandidates = [
  {
    id: 1,
    name: "Sarah Chen",
    role: "Frontend Developer",
    aiScore: 94,
    location: "San Francisco, CA",
    avatar:
      "https://images.unsplash.com/photo-1494790108755-2616b612b13c?w=40&h=40&fit=crop&crop=face",
  },
  {
    id: 2,
    name: "Marcus Johnson",
    role: "Product Manager",
    aiScore: 91,
    location: "New York, NY",
    avatar:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&h=40&fit=crop&crop=face",
  },
  {
    id: 3,
    name: "Emily Rodriguez",
    role: "Data Scientist",
    aiScore: 89,
    location: "Austin, TX",
    avatar:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=40&h=40&fit=crop&crop=face",
  },
];

export function DashboardOverview() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1>Dashboard Overview</h1>
          <p className="text-muted-foreground">
            Your recruitment performance at a glance
          </p>
        </div>
        <div className="flex space-x-2">
          <Button>
            <Plus className="mr-2 h-4 w-4" />
            Add Job
          </Button>
          <Button variant="outline">
            <Plus className="mr-2 h-4 w-4" />
            Add Candidate
          </Button>
        </div>
      </div>

      {/* Metrics Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {metrics.map((metric, index) => {
          const Icon = metric.icon;
          const TrendIcon = metric.trend === "up" ? TrendingUp : TrendingDown;
          return (
            <Card key={index}>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                  {metric.title}
                </CardTitle>
                <Icon className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{metric.value}</div>
                <div className="flex items-center text-xs text-muted-foreground">
                  <TrendIcon
                    className={`mr-1 h-3 w-3 ${metric.trend === "up" ? "text-green-500" : "text-red-500"}`}
                  />
                  <span
                    className={
                      metric.trend === "up" ? "text-green-500" : "text-red-500"
                    }
                  >
                    {metric.change}
                  </span>
                  <span className="ml-1">{metric.description}</span>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Recent Jobs */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Jobs</CardTitle>
            <CardDescription>
              Latest job postings and their status
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentJobs.map((job) => (
                <div
                  key={job.id}
                  className="flex items-center justify-between p-4 border rounded-lg"
                >
                  <div className="space-y-1">
                    <div className="flex items-center space-x-2">
                      <h4 className="font-medium">{job.title}</h4>
                      <Badge
                        variant={
                          job.priority === "High"
                            ? "destructive"
                            : job.priority === "Medium"
                              ? "default"
                              : "secondary"
                        }
                      >
                        {job.priority}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {job.company}
                    </p>
                    <div className="flex items-center space-x-4 text-xs text-muted-foreground">
                      <span>{job.candidates} candidates</span>
                      <span>{job.daysOpen} days open</span>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Badge
                      variant={
                        job.status === "Active" ? "default" : "secondary"
                      }
                    >
                      {job.status}
                    </Badge>
                    <Button variant="ghost" size="sm">
                      <ArrowRight className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Top AI-Matched Candidates */}
        <Card>
          <CardHeader>
            <CardTitle>Top AI-Matched Candidates</CardTitle>
            <CardDescription>
              Highest scoring candidates from AI analysis
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {topCandidates.map((candidate) => (
                <div
                  key={candidate.id}
                  className="flex items-center justify-between p-4 border rounded-lg"
                >
                  <div className="flex items-center space-x-3">
                    <ImageWithFallback
                      src={candidate.avatar}
                      alt={candidate.name}
                      className="h-10 w-10 rounded-full"
                    />
                    <div className="space-y-1">
                      <h4 className="font-medium">{candidate.name}</h4>
                      <p className="text-sm text-muted-foreground">
                        {candidate.role}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {candidate.location}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="text-right">
                      <div className="text-sm font-medium">AI Score</div>
                      <div className="text-lg font-bold text-primary">
                        {candidate.aiScore}%
                      </div>
                    </div>
                    <Progress value={candidate.aiScore} className="w-16" />
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* AI Insights */}
      <Card>
        <CardHeader>
          <CardTitle>AI Insights & Recommendations</CardTitle>
          <CardDescription>
            Intelligent insights to optimize your recruitment process
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-3">
            <div className="p-4 border rounded-lg bg-blue-50 dark:bg-blue-950/30">
              <h4 className="font-medium text-blue-900 dark:text-blue-100">
                Skill Gap Analysis
              </h4>
              <p className="text-sm text-blue-700 dark:text-blue-300 mt-1">
                React.js skills are in high demand. Consider expanding your
                search criteria.
              </p>
            </div>
            <div className="p-4 border rounded-lg bg-green-50 dark:bg-green-950/30">
              <h4 className="font-medium text-green-900 dark:text-green-100">
                Vendor Performance
              </h4>
              <p className="text-sm text-green-700 dark:text-green-300 mt-1">
                TechRecruit Agency has 95% placement success rate this month.
              </p>
            </div>
            <div className="p-4 border rounded-lg bg-orange-50 dark:bg-orange-950/30">
              <h4 className="font-medium text-orange-900 dark:text-orange-100">
                Pipeline Alert
              </h4>
              <p className="text-sm text-orange-700 dark:text-orange-300 mt-1">
                3 candidates need follow-up interviews scheduled this week.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
