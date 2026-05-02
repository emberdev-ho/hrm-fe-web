import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  Area,
  AreaChart,
} from "recharts";
import {
  TrendingUp,
  TrendingDown,
  Users,
  Clock,
  Target,
  DollarSign,
  Calendar,
  Download,
} from "lucide-react";

const timeToHireData = [
  { id: 1, month: "Jan", days: 22 },
  { id: 2, month: "Feb", days: 19 },
  { id: 3, month: "Mar", days: 25 },
  { id: 4, month: "Apr", days: 18 },
  { id: 5, month: "May", days: 16 },
  { id: 6, month: "Jun", days: 20 },
];

const hiringFunnelData = [
  { id: 1, stage: "Applications", count: 1247, percentage: 100 },
  { id: 2, stage: "Screening", count: 456, percentage: 37 },
  { id: 3, stage: "Interview", count: 234, percentage: 19 },
  { id: 4, stage: "Final Round", count: 89, percentage: 7 },
  { id: 5, stage: "Offers", count: 34, percentage: 3 },
  { id: 6, stage: "Hired", count: 28, percentage: 2 },
];

const sourceEffectivenessData = [
  { id: 1, name: "LinkedIn", candidates: 456, hired: 12, rate: 26 },
  { id: 2, name: "Job Boards", candidates: 234, hired: 8, rate: 34 },
  { id: 3, name: "Referrals", candidates: 123, hired: 6, rate: 49 },
  { id: 4, name: "Direct", candidates: 89, hired: 2, rate: 22 },
];

const departmentHiringData = [
  { id: 1, name: "Engineering", value: 45, color: "#8884d8" },
  { id: 2, name: "Sales", value: 28, color: "#82ca9d" },
  { id: 3, name: "Marketing", value: 15, color: "#ffc658" },
  { id: 4, name: "Operations", value: 12, color: "#ff7300" },
];

const salaryTrendsData = [
  { id: 1, role: "Frontend Developer", q1: 120, q2: 125, q3: 130, q4: 135 },
  { id: 2, role: "Backend Developer", q1: 125, q2: 130, q3: 135, q4: 140 },
  { id: 3, role: "Product Manager", q1: 140, q2: 145, q3: 150, q4: 155 },
  { id: 4, role: "Data Scientist", q1: 135, q2: 140, q3: 145, q4: 150 },
];

export function AnalyticsDashboard() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1>Analytics Dashboard</h1>
          <p className="text-muted-foreground">
            Comprehensive insights into your recruitment performance
          </p>
        </div>
        <div className="flex space-x-2">
          <Select>
            <SelectTrigger className="w-32">
              <SelectValue placeholder="Period" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="7d">Last 7 days</SelectItem>
              <SelectItem value="30d">Last 30 days</SelectItem>
              <SelectItem value="90d">Last 90 days</SelectItem>
              <SelectItem value="1y">Last year</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline">
            <Download className="mr-2 h-4 w-4" />
            Export Report
          </Button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Hires</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">28</div>
            <div className="flex items-center text-xs text-green-500">
              <TrendingUp className="mr-1 h-3 w-3" />
              +15% from last month
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Avg. Time to Hire
            </CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">20 days</div>
            <div className="flex items-center text-xs text-green-500">
              <TrendingDown className="mr-1 h-3 w-3" />
              -3 days from avg
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Fill Rate</CardTitle>
            <Target className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">82%</div>
            <div className="flex items-center text-xs text-green-500">
              <TrendingUp className="mr-1 h-3 w-3" />
              +7% improvement
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Cost per Hire</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">$3,200</div>
            <div className="flex items-center text-xs text-green-500">
              <TrendingDown className="mr-1 h-3 w-3" />
              -12% reduction
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Time to Hire Trend */}
        <Card>
          <CardHeader>
            <CardTitle>Time to Hire Trend</CardTitle>
            <CardDescription>
              Average time to hire over the past 6 months
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={timeToHireData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Line
                  type="monotone"
                  dataKey="days"
                  stroke="hsl(var(--primary))"
                  strokeWidth={2}
                  dot={{ fill: "hsl(var(--primary))" }}
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Hiring by Department */}
        <Card>
          <CardHeader>
            <CardTitle>Hiring by Department</CardTitle>
            <CardDescription>
              Distribution of hires across departments
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={departmentHiringData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) =>
                    `${name} ${(percent * 100).toFixed(0)}%`
                  }
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {departmentHiringData.map((entry) => (
                    <Cell key={`cell-${entry.id}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Hiring Funnel */}
      <Card>
        <CardHeader>
          <CardTitle>Hiring Funnel Analysis</CardTitle>
          <CardDescription>
            Candidate progression through recruitment stages
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={hiringFunnelData} layout="horizontal">
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis type="number" />
              <YAxis dataKey="stage" type="category" width={100} />
              <Tooltip />
              <Bar dataKey="count" fill="hsl(var(--primary))" />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Source Effectiveness */}
        <Card>
          <CardHeader>
            <CardTitle>Source Effectiveness</CardTitle>
            <CardDescription>
              Performance of different candidate sources
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {sourceEffectivenessData.map((source) => (
                <div
                  key={source.name}
                  className="flex items-center justify-between p-3 border rounded-lg"
                >
                  <div>
                    <div className="font-medium">{source.name}</div>
                    <div className="text-sm text-muted-foreground">
                      {source.candidates} candidates • {source.hired} hired
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-lg font-bold">{source.rate}%</div>
                    <div className="text-xs text-muted-foreground">
                      conversion rate
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Salary Trends */}
        <Card>
          <CardHeader>
            <CardTitle>Salary Trends</CardTitle>
            <CardDescription>
              Average salary trends by role (in thousands)
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={salaryTrendsData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="role" />
                <YAxis />
                <Tooltip />
                <Area
                  type="monotone"
                  dataKey="q4"
                  stackId="1"
                  stroke="hsl(var(--primary))"
                  fill="hsl(var(--primary))"
                  fillOpacity={0.6}
                />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Performance Summary */}
      <Card>
        <CardHeader>
          <CardTitle>Monthly Performance Summary</CardTitle>
          <CardDescription>
            Key recruitment metrics for this month
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-3">
            <div className="text-center p-4 border rounded-lg">
              <div className="text-2xl font-bold text-green-600">28</div>
              <div className="text-sm text-muted-foreground">
                Successful Placements
              </div>
              <Badge variant="secondary" className="mt-2">
                +15% vs last month
              </Badge>
            </div>
            <div className="text-center p-4 border rounded-lg">
              <div className="text-2xl font-bold text-blue-600">1,247</div>
              <div className="text-sm text-muted-foreground">
                Total Applications
              </div>
              <Badge variant="secondary" className="mt-2">
                +8% vs last month
              </Badge>
            </div>
            <div className="text-center p-4 border rounded-lg">
              <div className="text-2xl font-bold text-purple-600">94%</div>
              <div className="text-sm text-muted-foreground">
                Client Satisfaction
              </div>
              <Badge variant="secondary" className="mt-2">
                +2% vs last month
              </Badge>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
