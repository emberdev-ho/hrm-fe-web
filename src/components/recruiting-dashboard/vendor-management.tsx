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
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Plus,
  Search,
  Filter,
  Star,
  TrendingUp,
  TrendingDown,
  Users,
  DollarSign,
  Clock,
  Award,
  Building2,
  Phone,
  Mail,
  MapPin,
  MoreHorizontal,
  CheckCircle,
  AlertCircle,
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

const vendorMetrics = [
  {
    title: "Active Vendors",
    value: "12",
    change: "+2",
    trend: "up",
    icon: Building2,
    description: "from last month",
  },
  {
    title: "Total Placements",
    value: "147",
    change: "+23%",
    trend: "up",
    icon: Users,
    description: "this quarter",
  },
  {
    title: "Avg. Fee Rate",
    value: "18.5%",
    change: "-0.5%",
    trend: "down",
    icon: DollarSign,
    description: "of salary",
  },
  {
    title: "Avg. Time to Fill",
    value: "16 days",
    change: "-4 days",
    trend: "up",
    icon: Clock,
    description: "improvement",
  },
];

const vendors = [
  {
    id: 1,
    name: "TechRecruit Agency",
    logo: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=80&h=80&fit=crop",
    contact: "Sarah Williams",
    email: "sarah@techrecruit.com",
    phone: "+1 (555) 123-4567",
    location: "San Francisco, CA",
    specialties: ["Frontend", "Backend", "DevOps"],
    status: "Active",
    rating: 4.8,
    placements: 23,
    successRate: 85,
    avgTimeToFill: 14,
    feeRate: 18,
    lastPlacement: "2 days ago",
    tier: "Premium",
  },
  {
    id: 2,
    name: "Global Tech Solutions",
    logo: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=80&h=80&fit=crop",
    contact: "Michael Chen",
    email: "m.chen@globaltech.com",
    phone: "+1 (555) 234-5678",
    location: "New York, NY",
    specialties: ["Product", "Design", "Data Science"],
    status: "Active",
    rating: 4.6,
    placements: 18,
    successRate: 78,
    avgTimeToFill: 18,
    feeRate: 20,
    lastPlacement: "1 week ago",
    tier: "Standard",
  },
  {
    id: 3,
    name: "Startup Talent Hub",
    logo: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=80&h=80&fit=crop",
    contact: "Emily Rodriguez",
    email: "emily@startuptalent.com",
    phone: "+1 (555) 345-6789",
    location: "Austin, TX",
    specialties: ["Startup", "Sales", "Marketing"],
    status: "Active",
    rating: 4.4,
    placements: 31,
    successRate: 72,
    avgTimeToFill: 22,
    feeRate: 15,
    lastPlacement: "3 days ago",
    tier: "Standard",
  },
  {
    id: 4,
    name: "Executive Search Pro",
    logo: "https://images.unsplash.com/photo-1554774853-719586f82d77?w=80&h=80&fit=crop",
    contact: "David Kumar",
    email: "david@execsearch.com",
    phone: "+1 (555) 456-7890",
    location: "Chicago, IL",
    specialties: ["Executive", "C-Level", "Leadership"],
    status: "On Hold",
    rating: 4.9,
    placements: 8,
    successRate: 95,
    avgTimeToFill: 35,
    feeRate: 25,
    lastPlacement: "2 weeks ago",
    tier: "Premium",
  },
  {
    id: 5,
    name: "Remote First Recruiting",
    logo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop",
    contact: "Jessica Park",
    email: "jessica@remotefirst.com",
    phone: "+1 (555) 567-8901",
    location: "Remote",
    specialties: ["Remote", "International", "Freelance"],
    status: "Active",
    rating: 4.2,
    placements: 45,
    successRate: 68,
    avgTimeToFill: 12,
    feeRate: 12,
    lastPlacement: "1 day ago",
    tier: "Basic",
  },
];

const topPerformers = [
  {
    name: "TechRecruit Agency",
    metric: "Success Rate",
    value: "85%",
    trend: "up",
  },
  {
    name: "Executive Search Pro",
    metric: "Quality Score",
    value: "4.9",
    trend: "up",
  },
  {
    name: "Remote First Recruiting",
    metric: "Speed",
    value: "12 days",
    trend: "up",
  },
];

export function VendorManagement() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1>Vendor Management</h1>
          <p className="text-muted-foreground">
            Manage your recruitment vendor relationships and performance
          </p>
        </div>
        <div className="flex space-x-2">
          <Button variant="outline">
            <Filter className="mr-2 h-4 w-4" />
            Filter
          </Button>
          <Button>
            <Plus className="mr-2 h-4 w-4" />
            Add Vendor
          </Button>
        </div>
      </div>

      {/* Metrics Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {vendorMetrics.map((metric, index) => {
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

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Top Performers */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Award className="mr-2 h-5 w-5" />
              Top Performers
            </CardTitle>
            <CardDescription>
              Best performing vendors this month
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {topPerformers.map((performer, index) => (
              <div
                key={index}
                className="flex items-center justify-between p-3 border rounded-lg"
              >
                <div>
                  <div className="font-medium">{performer.name}</div>
                  <div className="text-sm text-muted-foreground">
                    {performer.metric}
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-bold text-primary">
                    {performer.value}
                  </div>
                  <TrendingUp className="h-3 w-3 text-green-500 ml-auto" />
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
            <CardDescription>Manage vendor relationships</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <Button className="w-full justify-start">
              <Plus className="mr-2 h-4 w-4" />
              Send Job Request
            </Button>
            <Button variant="outline" className="w-full justify-start">
              <Mail className="mr-2 h-4 w-4" />
              Bulk Email Vendors
            </Button>
            <Button variant="outline" className="w-full justify-start">
              <Star className="mr-2 h-4 w-4" />
              Review Performance
            </Button>
            <Button variant="outline" className="w-full justify-start">
              <Award className="mr-2 h-4 w-4" />
              Generate Reports
            </Button>
          </CardContent>
        </Card>

        {/* Vendor Status */}
        <Card>
          <CardHeader>
            <CardTitle>Vendor Status Overview</CardTitle>
            <CardDescription>Current vendor availability</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="flex items-center">
                  <CheckCircle className="mr-2 h-4 w-4 text-green-500" />
                  Active Vendors
                </span>
                <span className="font-bold">10</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="flex items-center">
                  <AlertCircle className="mr-2 h-4 w-4 text-orange-500" />
                  On Hold
                </span>
                <span className="font-bold">2</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="flex items-center">
                  <Clock className="mr-2 h-4 w-4 text-blue-500" />
                  Pending Review
                </span>
                <span className="font-bold">3</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Vendors Table */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Vendor Directory</CardTitle>
              <CardDescription>
                Complete list of your recruitment vendors
              </CardDescription>
            </div>
            <div className="flex items-center space-x-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input placeholder="Search vendors..." className="pl-10 w-64" />
              </div>
              <Select>
                <SelectTrigger className="w-32">
                  <SelectValue placeholder="Tier" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Tiers</SelectItem>
                  <SelectItem value="premium">Premium</SelectItem>
                  <SelectItem value="standard">Standard</SelectItem>
                  <SelectItem value="basic">Basic</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Vendor</TableHead>
                <TableHead>Contact</TableHead>
                <TableHead>Specialties</TableHead>
                <TableHead>Performance</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Tier</TableHead>
                <TableHead>Last Placement</TableHead>
                <TableHead></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {vendors.map((vendor) => (
                <TableRow key={vendor.id}>
                  <TableCell>
                    <div className="flex items-center space-x-3">
                      <ImageWithFallback
                        src={vendor.logo}
                        alt={vendor.name}
                        className="h-10 w-10 rounded-lg object-cover"
                      />
                      <div>
                        <div className="font-medium">{vendor.name}</div>
                        <div className="flex items-center space-x-1">
                          {Array.from({ length: 5 }).map((_, i) => (
                            <Star
                              key={i}
                              className={`h-3 w-3 ${
                                i < Math.floor(vendor.rating)
                                  ? "text-yellow-400 fill-current"
                                  : "text-gray-300"
                              }`}
                            />
                          ))}
                          <span className="text-sm text-muted-foreground">
                            {vendor.rating}
                          </span>
                        </div>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="space-y-1">
                      <div className="font-medium">{vendor.contact}</div>
                      <div className="flex items-center text-xs text-muted-foreground">
                        <Mail className="mr-1 h-3 w-3" />
                        {vendor.email}
                      </div>
                      <div className="flex items-center text-xs text-muted-foreground">
                        <MapPin className="mr-1 h-3 w-3" />
                        {vendor.location}
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex flex-wrap gap-1">
                      {vendor.specialties.map((specialty) => (
                        <Badge
                          key={specialty}
                          variant="secondary"
                          className="text-xs"
                        >
                          {specialty}
                        </Badge>
                      ))}
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-sm">
                        <span>Success Rate</span>
                        <span className="font-medium">
                          {vendor.successRate}%
                        </span>
                      </div>
                      <Progress value={vendor.successRate} className="h-1" />
                      <div className="text-xs text-muted-foreground">
                        {vendor.placements} placements
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge
                      variant={
                        vendor.status === "Active" ? "default" : "secondary"
                      }
                    >
                      {vendor.status}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Badge
                      variant={
                        vendor.tier === "Premium"
                          ? "default"
                          : vendor.tier === "Standard"
                            ? "secondary"
                            : "outline"
                      }
                    >
                      {vendor.tier}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-muted-foreground">
                    {vendor.lastPlacement}
                  </TableCell>
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" className="h-8 w-8 p-0">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuLabel>Actions</DropdownMenuLabel>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem>View Profile</DropdownMenuItem>
                        <DropdownMenuItem>Send Job Request</DropdownMenuItem>
                        <DropdownMenuItem>View Performance</DropdownMenuItem>
                        <DropdownMenuItem>Contact</DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem>Edit Vendor</DropdownMenuItem>
                        <DropdownMenuItem className="text-destructive">
                          Deactivate
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
