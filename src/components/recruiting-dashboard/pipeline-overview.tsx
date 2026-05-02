import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Progress } from "@/components/ui/progress";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Plus,
  Filter,
  MoreHorizontal,
  Users,
  Clock,
  Star,
  Briefcase,
  Target,
  TrendingUp,
  Calendar,
  ArrowRight,
  Eye,
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ImageWithFallback } from "@/components/figma/ImageWithFallback";

const pipelineStages = [
  {
    id: "sourcing",
    name: "Sourcing",
    color: "bg-blue-500",
    count: 15,
    jobs: [
      {
        id: 1,
        title: "Senior Frontend Developer",
        company: "TechCorp",
        priority: "High",
        daysOpen: 3,
        candidates: 8,
        progress: 25,
      },
      {
        id: 2,
        title: "Product Manager",
        company: "StartupXYZ",
        priority: "Medium",
        daysOpen: 7,
        candidates: 5,
        progress: 15,
      },
      {
        id: 3,
        title: "DevOps Engineer",
        company: "CloudTech",
        priority: "High",
        daysOpen: 2,
        candidates: 2,
        progress: 10,
      },
    ],
  },
  {
    id: "screening",
    name: "Screening",
    color: "bg-yellow-500",
    count: 12,
    jobs: [
      {
        id: 4,
        title: "Data Scientist",
        company: "DataFlow Inc",
        priority: "Medium",
        daysOpen: 12,
        candidates: 15,
        progress: 60,
      },
      {
        id: 5,
        title: "UX Designer",
        company: "DesignFirst",
        priority: "Low",
        daysOpen: 8,
        candidates: 12,
        progress: 45,
      },
    ],
  },
  {
    id: "interviewing",
    name: "Interviewing",
    color: "bg-purple-500",
    count: 8,
    jobs: [
      {
        id: 6,
        title: "Backend Developer",
        company: "ServerCorp",
        priority: "High",
        daysOpen: 18,
        candidates: 6,
        progress: 80,
      },
      {
        id: 7,
        title: "Sales Manager",
        company: "SalesForce Pro",
        priority: "Medium",
        daysOpen: 15,
        candidates: 4,
        progress: 70,
      },
    ],
  },
  {
    id: "final-round",
    name: "Final Round",
    color: "bg-orange-500",
    count: 5,
    jobs: [
      {
        id: 8,
        title: "CTO",
        company: "TechStartup",
        priority: "High",
        daysOpen: 45,
        candidates: 2,
        progress: 95,
      },
      {
        id: 9,
        title: "Marketing Director",
        company: "BrandCorp",
        priority: "Medium",
        daysOpen: 25,
        candidates: 3,
        progress: 90,
      },
    ],
  },
  {
    id: "offer",
    name: "Offer Stage",
    color: "bg-green-500",
    count: 3,
    jobs: [
      {
        id: 10,
        title: "Full Stack Developer",
        company: "WebTech",
        priority: "High",
        daysOpen: 22,
        candidates: 1,
        progress: 98,
      },
    ],
  },
];

const pipelineMetrics = [
  {
    title: "Total Active Jobs",
    value: "43",
    change: "+5",
    description: "from last week",
    icon: Briefcase,
  },
  {
    title: "Candidates in Pipeline",
    value: "186",
    change: "+12%",
    description: "this month",
    icon: Users,
  },
  {
    title: "Average Progression",
    value: "68%",
    change: "+8%",
    description: "completion rate",
    icon: Target,
  },
  {
    title: "Pipeline Velocity",
    value: "2.3 days",
    change: "-0.5 days",
    description: "per stage",
    icon: TrendingUp,
  },
];

const recentActivity = [
  {
    id: 1,
    action: "Candidate moved to Final Round",
    job: "Senior Frontend Developer",
    candidate: "Sarah Chen",
    time: "2 hours ago",
    avatar:
      "https://images.unsplash.com/photo-1494790108755-2616b612b13c?w=32&h=32&fit=crop&crop=face",
  },
  {
    id: 2,
    action: "Interview scheduled",
    job: "Product Manager",
    candidate: "Marcus Johnson",
    time: "4 hours ago",
    avatar:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=32&h=32&fit=crop&crop=face",
  },
  {
    id: 3,
    action: "New candidate added",
    job: "Data Scientist",
    candidate: "Emily Rodriguez",
    time: "6 hours ago",
    avatar:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=32&h=32&fit=crop&crop=face",
  },
];

export function PipelineOverview() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1>Pipeline Overview</h1>
          <p className="text-muted-foreground">
            Visual pipeline management across all positions
          </p>
        </div>
        <div className="flex space-x-2">
          <Select>
            <SelectTrigger className="w-40">
              <SelectValue placeholder="Filter by..." />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Jobs</SelectItem>
              <SelectItem value="high">High Priority</SelectItem>
              <SelectItem value="urgent">Urgent</SelectItem>
              <SelectItem value="department">By Department</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline">
            <Filter className="mr-2 h-4 w-4" />
            Filters
          </Button>
          <Button>
            <Eye className="mr-2 h-4 w-4" />
            Full View
          </Button>
        </div>
      </div>

      {/* Pipeline Metrics */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {pipelineMetrics.map((metric, index) => {
          const Icon = metric.icon;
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
                <p className="text-xs text-muted-foreground">
                  <span className="text-green-500">{metric.change}</span>{" "}
                  {metric.description}
                </p>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Pipeline Board */}
      <Card>
        <CardHeader>
          <CardTitle>Pipeline Board</CardTitle>
          <CardDescription>
            Drag and drop jobs between stages to update their status
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
            {pipelineStages.map((stage) => (
              <div key={stage.id} className="min-w-0">
                <div className="mb-4">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-medium">{stage.name}</h3>
                    <Badge variant="secondary">{stage.count}</Badge>
                  </div>
                  <div className={`h-2 rounded-full ${stage.color}`} />
                </div>

                <div className="space-y-3 max-h-96 overflow-y-auto">
                  {stage.jobs.map((job) => (
                    <Card
                      key={job.id}
                      className="p-4 cursor-move hover:shadow-md transition-shadow"
                    >
                      <div className="space-y-3">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <h4 className="font-medium text-sm">{job.title}</h4>
                            <p className="text-xs text-muted-foreground">
                              {job.company}
                            </p>
                          </div>
                          <div className="flex items-center space-x-1">
                            <Badge
                              variant={
                                job.priority === "High"
                                  ? "destructive"
                                  : job.priority === "Medium"
                                    ? "default"
                                    : "secondary"
                              }
                              className="text-xs"
                            >
                              {job.priority}
                            </Badge>
                            <DropdownMenu>
                              <DropdownMenuTrigger asChild>
                                <Button variant="ghost" className="h-6 w-6 p-0">
                                  <MoreHorizontal className="h-3 w-3" />
                                </Button>
                              </DropdownMenuTrigger>
                              <DropdownMenuContent align="end">
                                <DropdownMenuItem>
                                  View Details
                                </DropdownMenuItem>
                                <DropdownMenuItem>
                                  View Candidates
                                </DropdownMenuItem>
                                <DropdownMenuItem>Move Stage</DropdownMenuItem>
                                <DropdownMenuSeparator />
                                <DropdownMenuItem>Edit Job</DropdownMenuItem>
                              </DropdownMenuContent>
                            </DropdownMenu>
                          </div>
                        </div>

                        <div className="flex items-center justify-between text-xs text-muted-foreground">
                          <span className="flex items-center">
                            <Users className="mr-1 h-3 w-3" />
                            {job.candidates} candidates
                          </span>
                          <span className="flex items-center">
                            <Clock className="mr-1 h-3 w-3" />
                            {job.daysOpen} days
                          </span>
                        </div>

                        <div className="space-y-1">
                          <div className="flex justify-between text-xs">
                            <span>Progress</span>
                            <span>{job.progress}%</span>
                          </div>
                          <Progress value={job.progress} className="h-1" />
                        </div>

                        <div className="flex space-x-2">
                          <Button
                            size="sm"
                            variant="outline"
                            className="flex-1 text-xs"
                          >
                            <Users className="mr-1 h-3 w-3" />
                            View
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            className="flex-1 text-xs"
                          >
                            <ArrowRight className="mr-1 h-3 w-3" />
                            Move
                          </Button>
                        </div>
                      </div>
                    </Card>
                  ))}

                  {stage.jobs.length === 0 && (
                    <div className="text-center py-8 text-muted-foreground border-2 border-dashed rounded-lg">
                      <p className="text-sm">No jobs in this stage</p>
                    </div>
                  )}

                  <Button variant="ghost" className="w-full text-xs" size="sm">
                    <Plus className="mr-1 h-3 w-3" />
                    Add Job
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Recent Activity */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Pipeline Activity</CardTitle>
            <CardDescription>
              Latest updates across all job pipelines
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentActivity.map((activity) => (
                <div
                  key={activity.id}
                  className="flex items-center space-x-3 p-3 border rounded-lg"
                >
                  <ImageWithFallback
                    src={activity.avatar}
                    alt={activity.candidate}
                    className="h-8 w-8 rounded-full"
                  />
                  <div className="flex-1">
                    <p className="text-sm font-medium">{activity.action}</p>
                    <p className="text-xs text-muted-foreground">
                      {activity.candidate} • {activity.job}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {activity.time}
                    </p>
                  </div>
                  <Button variant="ghost" size="sm">
                    <ArrowRight className="h-3 w-3" />
                  </Button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Pipeline Health */}
        <Card>
          <CardHeader>
            <CardTitle>Pipeline Health</CardTitle>
            <CardDescription>
              Overall pipeline performance metrics
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-3 bg-green-50 dark:bg-green-950/30 border border-green-200 dark:border-green-800 rounded-lg">
                <div>
                  <div className="font-medium text-green-900 dark:text-green-100">
                    Healthy Flow
                  </div>
                  <div className="text-sm text-green-700 dark:text-green-300">
                    Good candidate progression rate
                  </div>
                </div>
                <div className="text-2xl font-bold text-green-600">87%</div>
              </div>

              <div className="flex items-center justify-between p-3 bg-orange-50 dark:bg-orange-950/30 border border-orange-200 dark:border-orange-800 rounded-lg">
                <div>
                  <div className="font-medium text-orange-900 dark:text-orange-100">
                    Attention Needed
                  </div>
                  <div className="text-sm text-orange-700 dark:text-orange-300">
                    3 jobs stuck in screening
                  </div>
                </div>
                <Button size="sm" variant="outline">
                  Review
                </Button>
              </div>

              <div className="flex items-center justify-between p-3 bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-800 rounded-lg">
                <div>
                  <div className="font-medium text-blue-900 dark:text-blue-100">
                    Quick Wins
                  </div>
                  <div className="text-sm text-blue-700 dark:text-blue-300">
                    5 candidates ready for next stage
                  </div>
                </div>
                <Button size="sm">
                  <Calendar className="mr-1 h-3 w-3" />
                  Schedule
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
