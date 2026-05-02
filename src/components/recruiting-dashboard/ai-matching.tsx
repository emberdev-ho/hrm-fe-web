import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Zap,
  Brain,
  Target,
  TrendingUp,
  Users,
  Search,
  RefreshCw,
  Filter,
  Sparkles,
  CheckCircle,
  AlertCircle,
  Clock,
} from "lucide-react";
import { ImageWithFallback } from "@/components/figma/ImageWithFallback";

const aiInsights = [
  {
    type: "success",
    title: "High Match Found",
    description:
      "Found 3 candidates with 90%+ match for Senior Frontend Developer role",
    action: "Review Matches",
  },
  {
    type: "warning",
    title: "Skill Gap Detected",
    description:
      "React.js skills are 40% more in demand than available candidates",
    action: "Expand Search",
  },
  {
    type: "info",
    title: "Market Insights",
    description:
      "Average salary for this role increased by 12% in your location",
    action: "View Details",
  },
];

const matchedCandidates = [
  {
    id: 1,
    name: "Alex Thompson",
    role: "Senior Frontend Developer",
    location: "San Francisco, CA",
    avatar:
      "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=80&h=80&fit=crop&crop=face",
    aiScore: 96,
    skillMatch: 94,
    experienceMatch: 98,
    locationMatch: 100,
    reasons: [
      "5+ years React.js experience",
      "Led frontend team of 8 developers",
      "Expert in TypeScript and GraphQL",
      "Located in target geography",
    ],
    skills: ["React", "TypeScript", "GraphQL", "Node.js", "AWS"],
    availability: "Available immediately",
    expectedSalary: "$140k - $160k",
  },
  {
    id: 2,
    name: "Priya Patel",
    role: "Frontend Developer",
    location: "Remote",
    avatar:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=80&h=80&fit=crop&crop=face",
    aiScore: 92,
    skillMatch: 96,
    experienceMatch: 85,
    locationMatch: 95,
    reasons: [
      "Expert in React ecosystem",
      "Strong UI/UX design background",
      "Open to remote work",
      "Previous startup experience",
    ],
    skills: ["React", "Vue.js", "Figma", "CSS", "JavaScript"],
    availability: "2 weeks notice",
    expectedSalary: "$120k - $140k",
  },
  {
    id: 3,
    name: "Michael Chen",
    role: "Full Stack Developer",
    location: "New York, NY",
    avatar:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=80&h=80&fit=crop&crop=face",
    aiScore: 89,
    skillMatch: 88,
    experienceMatch: 92,
    locationMatch: 87,
    reasons: [
      "Full-stack expertise",
      "4 years React experience",
      "Strong backend skills",
      "Team leadership experience",
    ],
    skills: ["React", "Python", "PostgreSQL", "Docker", "Kubernetes"],
    availability: "1 month notice",
    expectedSalary: "$130k - $150k",
  },
];

const jobToMatch = {
  title: "Senior Frontend Developer",
  company: "TechCorp Inc.",
  requirements: [
    "5+ years of React.js experience",
    "TypeScript expertise",
    "Team leadership experience",
    "Bachelor's degree in CS or related field",
  ],
  preferences: [
    "GraphQL experience",
    "AWS cloud experience",
    "Agile/Scrum methodology",
    "Startup environment experience",
  ],
};

export function AIMatching() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="flex items-center">
            <Brain className="mr-2 h-6 w-6" />
            AI Matching Engine
          </h1>
          <p className="text-muted-foreground">
            Intelligent candidate matching powered by advanced AI algorithms
          </p>
        </div>
        <div className="flex space-x-2">
          <Button variant="outline">
            <RefreshCw className="mr-2 h-4 w-4" />
            Refresh Matches
          </Button>
          <Button>
            <Zap className="mr-2 h-4 w-4" />
            Run AI Analysis
          </Button>
        </div>
      </div>

      {/* AI Insights */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Sparkles className="mr-2 h-5 w-5" />
            AI Insights
          </CardTitle>
          <CardDescription>
            Real-time insights from your recruitment data
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-3">
            {aiInsights.map((insight, index) => {
              const Icon =
                insight.type === "success"
                  ? CheckCircle
                  : insight.type === "warning"
                    ? AlertCircle
                    : Clock;
              const colorClass =
                insight.type === "success"
                  ? "text-green-600"
                  : insight.type === "warning"
                    ? "text-orange-600"
                    : "text-blue-600";

              return (
                <div key={index} className="p-4 border rounded-lg">
                  <div className="flex items-start space-x-3">
                    <Icon className={`h-5 w-5 mt-0.5 ${colorClass}`} />
                    <div className="flex-1">
                      <h4 className="font-medium">{insight.title}</h4>
                      <p className="text-sm text-muted-foreground mt-1">
                        {insight.description}
                      </p>
                      <Button variant="link" className="p-0 h-auto mt-2">
                        {insight.action}
                      </Button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Job Selection */}
        <Card>
          <CardHeader>
            <CardTitle>Select Job to Match</CardTitle>
            <CardDescription>
              Choose a job posting to find matching candidates
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Select>
              <SelectTrigger>
                <SelectValue placeholder="Select a job posting" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="frontend-dev">
                  Senior Frontend Developer
                </SelectItem>
                <SelectItem value="product-manager">Product Manager</SelectItem>
                <SelectItem value="data-scientist">Data Scientist</SelectItem>
                <SelectItem value="devops-engineer">DevOps Engineer</SelectItem>
              </SelectContent>
            </Select>

            <div className="bg-muted/30 p-4 rounded-lg">
              <h4 className="font-medium mb-2">{jobToMatch.title}</h4>
              <p className="text-sm text-muted-foreground mb-3">
                {jobToMatch.company}
              </p>

              <div className="space-y-3">
                <div>
                  <div className="text-sm font-medium mb-1">Requirements</div>
                  <ul className="text-xs text-muted-foreground space-y-1">
                    {jobToMatch.requirements.map((req, index) => (
                      <li key={index}>• {req}</li>
                    ))}
                  </ul>
                </div>

                <div>
                  <div className="text-sm font-medium mb-1">Preferences</div>
                  <ul className="text-xs text-muted-foreground space-y-1">
                    {jobToMatch.preferences.map((pref, index) => (
                      <li key={index}>• {pref}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">
                AI Matching Criteria
              </label>
              <Textarea
                placeholder="Additional criteria for AI matching..."
                className="resize-none"
                rows={3}
              />
            </div>

            <Button className="w-full">
              <Target className="mr-2 h-4 w-4" />
              Find Matches
            </Button>
          </CardContent>
        </Card>

        {/* AI Matched Candidates */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span>AI Matched Candidates</span>
                <Badge variant="outline">
                  {matchedCandidates.length} matches found
                </Badge>
              </CardTitle>
              <CardDescription>
                Top candidates ranked by AI compatibility score
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {matchedCandidates.map((candidate) => (
                <div key={candidate.id} className="border rounded-lg p-4">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center space-x-3">
                      <ImageWithFallback
                        src={candidate.avatar}
                        alt={candidate.name}
                        className="h-12 w-12 rounded-full"
                      />
                      <div>
                        <h4 className="font-medium">{candidate.name}</h4>
                        <p className="text-sm text-muted-foreground">
                          {candidate.role}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {candidate.location}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold text-primary">
                        {candidate.aiScore}%
                      </div>
                      <div className="text-xs text-muted-foreground">
                        AI Match Score
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-4 mb-4">
                    <div>
                      <div className="text-xs text-muted-foreground">
                        Skills Match
                      </div>
                      <div className="flex items-center space-x-2">
                        <Progress
                          value={candidate.skillMatch}
                          className="flex-1"
                        />
                        <span className="text-sm font-medium">
                          {candidate.skillMatch}%
                        </span>
                      </div>
                    </div>
                    <div>
                      <div className="text-xs text-muted-foreground">
                        Experience
                      </div>
                      <div className="flex items-center space-x-2">
                        <Progress
                          value={candidate.experienceMatch}
                          className="flex-1"
                        />
                        <span className="text-sm font-medium">
                          {candidate.experienceMatch}%
                        </span>
                      </div>
                    </div>
                    <div>
                      <div className="text-xs text-muted-foreground">
                        Location
                      </div>
                      <div className="flex items-center space-x-2">
                        <Progress
                          value={candidate.locationMatch}
                          className="flex-1"
                        />
                        <span className="text-sm font-medium">
                          {candidate.locationMatch}%
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div>
                      <div className="text-sm font-medium mb-2">
                        Why this candidate matches:
                      </div>
                      <ul className="text-sm text-muted-foreground space-y-1">
                        {candidate.reasons.map((reason, index) => (
                          <li key={index} className="flex items-center">
                            <CheckCircle className="h-3 w-3 text-green-500 mr-2 flex-shrink-0" />
                            {reason}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="flex flex-wrap gap-1">
                      {candidate.skills.map((skill) => (
                        <Badge
                          key={skill}
                          variant="secondary"
                          className="text-xs"
                        >
                          {skill}
                        </Badge>
                      ))}
                    </div>

                    <div className="flex items-center justify-between text-sm text-muted-foreground">
                      <span>{candidate.availability}</span>
                      <span>{candidate.expectedSalary}</span>
                    </div>

                    <div className="flex space-x-2">
                      <Button size="sm" className="flex-1">
                        View Profile
                      </Button>
                      <Button size="sm" variant="outline">
                        Contact
                      </Button>
                      <Button size="sm" variant="outline">
                        Add to Pipeline
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
