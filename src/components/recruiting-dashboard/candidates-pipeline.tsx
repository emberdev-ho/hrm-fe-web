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
import {
  Plus,
  Search,
  Filter,
  Star,
  MapPin,
  Briefcase,
  Calendar,
  Phone,
  Mail,
  Linkedin,
  Download,
  MessageSquare,
} from "lucide-react";
import { ImageWithFallback } from "@/components/figma/ImageWithFallback";

const pipelineStages = [
  { name: "New", count: 45, color: "bg-blue-500" },
  { name: "Screening", count: 23, color: "bg-yellow-500" },
  { name: "Interview", count: 18, color: "bg-purple-500" },
  { name: "Final Round", count: 8, color: "bg-green-500" },
  { name: "Offer", count: 5, color: "bg-orange-500" },
];

const candidates = [
  {
    id: 1,
    name: "Sarah Chen",
    role: "Senior Frontend Developer",
    experience: "5 years",
    location: "San Francisco, CA",
    email: "sarah.chen@email.com",
    phone: "+1 (555) 123-4567",
    linkedin: "linkedin.com/in/sarahchen",
    avatar:
      "https://images.unsplash.com/photo-1494790108755-2616b612b13c?w=80&h=80&fit=crop&crop=face",
    aiScore: 94,
    matchingJobs: ["Senior Frontend Developer", "React Developer"],
    stage: "Interview",
    skills: ["React", "TypeScript", "Node.js", "GraphQL"],
    lastActivity: "Interviewed 2 days ago",
    notes: "Strong technical skills, great cultural fit",
  },
  {
    id: 2,
    name: "Marcus Johnson",
    role: "Product Manager",
    experience: "7 years",
    location: "New York, NY",
    email: "marcus.johnson@email.com",
    phone: "+1 (555) 234-5678",
    linkedin: "linkedin.com/in/marcusj",
    avatar:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop&crop=face",
    aiScore: 91,
    matchingJobs: ["Product Manager", "Senior PM"],
    stage: "Final Round",
    skills: ["Product Strategy", "Agile", "Analytics", "Leadership"],
    lastActivity: "Reference check in progress",
    notes: "Excellent leadership experience at scale",
  },
  {
    id: 3,
    name: "Emily Rodriguez",
    role: "Data Scientist",
    experience: "4 years",
    location: "Austin, TX",
    email: "emily.rodriguez@email.com",
    phone: "+1 (555) 345-6789",
    linkedin: "linkedin.com/in/emilyrodriguez",
    avatar:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=80&h=80&fit=crop&crop=face",
    aiScore: 89,
    matchingJobs: ["Data Scientist", "ML Engineer"],
    stage: "Screening",
    skills: ["Python", "Machine Learning", "SQL", "TensorFlow"],
    lastActivity: "Phone screen scheduled",
    notes: "PhD in Statistics, published researcher",
  },
  {
    id: 4,
    name: "David Kim",
    role: "DevOps Engineer",
    experience: "6 years",
    location: "Seattle, WA",
    email: "david.kim@email.com",
    phone: "+1 (555) 456-7890",
    linkedin: "linkedin.com/in/davidkim",
    avatar:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=80&h=80&fit=crop&crop=face",
    aiScore: 87,
    matchingJobs: ["DevOps Engineer", "SRE"],
    stage: "New",
    skills: ["AWS", "Kubernetes", "Terraform", "Python"],
    lastActivity: "Application received",
    notes: "Strong cloud infrastructure background",
  },
];

export function CandidatesPipeline() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1>Candidates Pipeline</h1>
          <p className="text-muted-foreground">
            Manage candidates through your recruitment process
          </p>
        </div>
        <div className="flex space-x-2">
          <Button variant="outline">
            <Download className="mr-2 h-4 w-4" />
            Export
          </Button>
          <Button>
            <Plus className="mr-2 h-4 w-4" />
            Add Candidate
          </Button>
        </div>
      </div>

      {/* Pipeline Overview */}
      <Card>
        <CardHeader>
          <CardTitle>Pipeline Overview</CardTitle>
          <CardDescription>
            Candidates by stage in your recruitment process
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-5 gap-4">
            {pipelineStages.map((stage, index) => (
              <div key={stage.name} className="text-center">
                <div className={`h-3 rounded-full ${stage.color} mb-2`} />
                <div className="text-2xl font-bold">{stage.count}</div>
                <div className="text-sm text-muted-foreground">
                  {stage.name}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Filters and Search */}
      <div className="flex items-center space-x-4">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search candidates by name, skills, or role..."
            className="pl-10"
          />
        </div>
        <Button variant="outline">
          <Filter className="mr-2 h-4 w-4" />
          Filters
        </Button>
        <Button variant="outline">
          <Star className="mr-2 h-4 w-4" />
          Favorites
        </Button>
      </div>

      {/* Candidates Grid */}
      <div className="grid gap-4 md:grid-cols-2">
        {candidates.map((candidate) => (
          <Card key={candidate.id} className="overflow-hidden">
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between">
                <div className="flex items-center space-x-3">
                  <ImageWithFallback
                    src={candidate.avatar}
                    alt={candidate.name}
                    className="h-12 w-12 rounded-full"
                  />
                  <div>
                    <CardTitle className="text-lg">{candidate.name}</CardTitle>
                    <p className="text-muted-foreground">{candidate.role}</p>
                    <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                      <Briefcase className="h-3 w-3" />
                      <span>{candidate.experience}</span>
                      <MapPin className="h-3 w-3" />
                      <span>{candidate.location}</span>
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-sm text-muted-foreground">AI Score</div>
                  <div className="text-xl font-bold text-primary">
                    {candidate.aiScore}%
                  </div>
                  <Progress value={candidate.aiScore} className="w-16 mt-1" />
                </div>
              </div>
            </CardHeader>

            <CardContent className="space-y-4">
              {/* Stage Badge */}
              <div className="flex items-center justify-between">
                <Badge variant="outline">{candidate.stage}</Badge>
                <div className="text-sm text-muted-foreground">
                  {candidate.lastActivity}
                </div>
              </div>

              {/* Skills */}
              <div>
                <div className="text-sm font-medium mb-2">Skills</div>
                <div className="flex flex-wrap gap-1">
                  {candidate.skills.map((skill) => (
                    <Badge key={skill} variant="secondary" className="text-xs">
                      {skill}
                    </Badge>
                  ))}
                </div>
              </div>

              {/* Matching Jobs */}
              <div>
                <div className="text-sm font-medium mb-2">Matching Jobs</div>
                <div className="space-y-1">
                  {candidate.matchingJobs.map((job) => (
                    <div key={job} className="text-sm text-muted-foreground">
                      • {job}
                    </div>
                  ))}
                </div>
              </div>

              {/* Notes */}
              <div className="bg-muted/30 p-3 rounded-md">
                <div className="text-sm font-medium mb-1">Notes</div>
                <p className="text-sm text-muted-foreground">
                  {candidate.notes}
                </p>
              </div>

              {/* Contact Info */}
              <div className="grid grid-cols-3 gap-2">
                <Button variant="outline" size="sm">
                  <Mail className="h-3 w-3 mr-1" />
                  Email
                </Button>
                <Button variant="outline" size="sm">
                  <Phone className="h-3 w-3 mr-1" />
                  Call
                </Button>
                <Button variant="outline" size="sm">
                  <Linkedin className="h-3 w-3 mr-1" />
                  LinkedIn
                </Button>
              </div>

              {/* Actions */}
              <div className="flex space-x-2 pt-2">
                <Button size="sm" className="flex-1">
                  <Calendar className="mr-2 h-3 w-3" />
                  Schedule Interview
                </Button>
                <Button variant="outline" size="sm">
                  <MessageSquare className="h-3 w-3" />
                </Button>
                <Button variant="outline" size="sm">
                  <Star className="h-3 w-3" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Load More */}
      <div className="text-center">
        <Button variant="outline">Load More Candidates</Button>
      </div>
    </div>
  );
}
