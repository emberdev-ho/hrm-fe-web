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
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Plus,
  Calendar,
  Clock,
  Video,
  MapPin,
  Users,
  Filter,
  ChevronLeft,
  ChevronRight,
  MoreHorizontal,
  Phone,
  User,
  Building,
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

const currentDate = new Date();
const currentMonth = currentDate.toLocaleString("default", {
  month: "long",
  year: "numeric",
});

// Generate calendar days for current month
const getDaysInMonth = (date: Date) => {
  const year = date.getFullYear();
  const month = date.getMonth();
  const firstDay = new Date(year, month, 1);
  const lastDay = new Date(year, month + 1, 0);
  const daysInMonth = lastDay.getDate();
  const startDate = new Date(firstDay);
  startDate.setDate(startDate.getDate() - firstDay.getDay());

  const days = [];
  for (let i = 0; i < 42; i++) {
    const day = new Date(startDate);
    day.setDate(startDate.getDate() + i);
    days.push(day);
  }

  return days;
};

const calendarDays = getDaysInMonth(currentDate);

const upcomingInterviews = [
  {
    id: 1,
    time: "09:00 AM",
    duration: "45 min",
    type: "Technical Interview",
    candidate: "Sarah Chen",
    candidateAvatar:
      "https://images.unsplash.com/photo-1494790108755-2616b612b13c?w=40&h=40&fit=crop&crop=face",
    interviewer: "John Smith",
    interviewerAvatar:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop&crop=face",
    job: "Senior Frontend Developer",
    format: "Video Call",
    status: "Confirmed",
    room: "Zoom Meeting Room",
  },
  {
    id: 2,
    time: "11:30 AM",
    duration: "30 min",
    type: "HR Screening",
    candidate: "Marcus Johnson",
    candidateAvatar:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&h=40&fit=crop&crop=face",
    interviewer: "Emily Davis",
    interviewerAvatar:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=40&h=40&fit=crop&crop=face",
    job: "Product Manager",
    format: "Phone Call",
    status: "Pending",
    room: "Conference Room A",
  },
  {
    id: 3,
    time: "02:00 PM",
    duration: "60 min",
    type: "Final Interview",
    candidate: "David Kim",
    candidateAvatar:
      "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=40&h=40&fit=crop&crop=face",
    interviewer: "Michael Chen",
    interviewerAvatar:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop&crop=face",
    job: "DevOps Engineer",
    format: "In-Person",
    status: "Confirmed",
    room: "Executive Conference Room",
  },
  {
    id: 4,
    time: "04:00 PM",
    duration: "45 min",
    type: "Culture Fit",
    candidate: "Lisa Park",
    candidateAvatar:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=40&h=40&fit=crop&crop=face",
    interviewer: "Sarah Williams",
    interviewerAvatar:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=40&h=40&fit=crop&crop=face",
    job: "UX Designer",
    format: "Video Call",
    status: "Confirmed",
    room: "Teams Meeting",
  },
];

const weeklyStats = [
  { title: "Total Interviews", value: "23", change: "+3" },
  { title: "Confirmed", value: "18", change: "+2" },
  { title: "Pending", value: "3", change: "-1" },
  { title: "No-shows", value: "2", change: "0" },
];

// Sample events for calendar days (just a few for demo)
const calendarEvents = {
  "2025-01-08": [
    { time: "09:00", type: "interview", title: "Sarah Chen - Technical" },
    { time: "14:00", type: "interview", title: "David Kim - Final" },
  ],
  "2025-01-09": [
    { time: "10:00", type: "interview", title: "Marcus Johnson - HR" },
    { time: "15:30", type: "meeting", title: "Team Sync" },
  ],
  "2025-01-10": [
    { time: "11:00", type: "interview", title: "Lisa Park - Culture Fit" },
  ],
};

export function CalendarManagement() {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1>Interview Calendar</h1>
          <p className="text-muted-foreground">
            Schedule and manage all your recruitment activities
          </p>
        </div>
        <div className="flex space-x-2">
          <Select>
            <SelectTrigger className="w-32">
              <SelectValue placeholder="View" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="day">Day</SelectItem>
              <SelectItem value="week">Week</SelectItem>
              <SelectItem value="month">Month</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline">
            <Filter className="mr-2 h-4 w-4" />
            Filter
          </Button>
          <Button>
            <Plus className="mr-2 h-4 w-4" />
            Schedule Interview
          </Button>
        </div>
      </div>

      {/* Weekly Stats */}
      <div className="grid gap-4 md:grid-cols-4">
        {weeklyStats.map((stat, index) => (
          <Card key={index}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                {stat.title}
              </CardTitle>
              <Calendar className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <p className="text-xs text-muted-foreground">
                <span className="text-green-500">{stat.change}</span> from last
                week
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Calendar */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center">
                  <Calendar className="mr-2 h-5 w-5" />
                  {currentMonth}
                </CardTitle>
                <div className="flex space-x-1">
                  <Button variant="outline" size="sm">
                    <ChevronLeft className="h-4 w-4" />
                  </Button>
                  <Button variant="outline" size="sm">
                    <ChevronRight className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-7 gap-1 mb-4">
                {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map(
                  (day) => (
                    <div
                      key={day}
                      className="p-2 text-center text-sm font-medium text-muted-foreground"
                    >
                      {day}
                    </div>
                  )
                )}
              </div>

              <div className="grid grid-cols-7 gap-1">
                {calendarDays.map((day, index) => {
                  const isCurrentMonth =
                    day.getMonth() === currentDate.getMonth();
                  const isToday = day.toDateString() === today.toDateString();
                  const dateKey = day.toISOString().split("T")[0];
                  const events = calendarEvents[dateKey] || [];

                  return (
                    <div
                      key={index}
                      className={`
                        min-h-20 p-1 border rounded-lg cursor-pointer hover:bg-muted/30 transition-colors
                        ${!isCurrentMonth ? "text-muted-foreground bg-muted/10" : ""}
                        ${isToday ? "bg-primary text-primary-foreground" : ""}
                      `}
                    >
                      <div className="text-sm font-medium">{day.getDate()}</div>
                      <div className="space-y-1">
                        {events.slice(0, 2).map((event, i) => (
                          <div
                            key={i}
                            className={`
                              text-xs p-1 rounded truncate
                              ${event.type === "interview" ? "bg-blue-100 text-blue-900 dark:bg-blue-900 dark:text-blue-100" : "bg-gray-100 text-gray-900 dark:bg-gray-800 dark:text-gray-100"}
                              ${isToday ? "bg-white/20 text-white" : ""}
                            `}
                          >
                            {event.time} {event.title}
                          </div>
                        ))}
                        {events.length > 2 && (
                          <div className="text-xs text-muted-foreground">
                            +{events.length - 2} more
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Today's Schedule */}
        <Card>
          <CardHeader>
            <CardTitle>Today's Schedule</CardTitle>
            <CardDescription>
              {new Date().toLocaleDateString("en-US", {
                weekday: "long",
                month: "long",
                day: "numeric",
              })}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {upcomingInterviews.map((interview) => (
              <div
                key={interview.id}
                className="border rounded-lg p-3 space-y-3"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Clock className="h-4 w-4 text-muted-foreground" />
                    <span className="font-medium">{interview.time}</span>
                    <Badge variant="outline" className="text-xs">
                      {interview.duration}
                    </Badge>
                  </div>
                  <Badge
                    variant={
                      interview.status === "Confirmed" ? "default" : "secondary"
                    }
                    className="text-xs"
                  >
                    {interview.status}
                  </Badge>
                </div>

                <div>
                  <div className="font-medium text-sm">{interview.type}</div>
                  <div className="text-xs text-muted-foreground">
                    {interview.job}
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <ImageWithFallback
                      src={interview.candidateAvatar}
                      alt={interview.candidate}
                      className="h-6 w-6 rounded-full"
                    />
                    <div>
                      <div className="text-sm font-medium">
                        {interview.candidate}
                      </div>
                      <div className="text-xs text-muted-foreground">
                        Candidate
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="text-right">
                      <div className="text-sm font-medium">
                        {interview.interviewer}
                      </div>
                      <div className="text-xs text-muted-foreground">
                        Interviewer
                      </div>
                    </div>
                    <ImageWithFallback
                      src={interview.interviewerAvatar}
                      alt={interview.interviewer}
                      className="h-6 w-6 rounded-full"
                    />
                  </div>
                </div>

                <div className="flex items-center justify-between text-xs text-muted-foreground">
                  <div className="flex items-center">
                    {interview.format === "Video Call" ? (
                      <Video className="mr-1 h-3 w-3" />
                    ) : interview.format === "Phone Call" ? (
                      <Phone className="mr-1 h-3 w-3" />
                    ) : (
                      <MapPin className="mr-1 h-3 w-3" />
                    )}
                    {interview.format}
                  </div>
                  <span>{interview.room}</span>
                </div>

                <div className="flex space-x-2">
                  <Button
                    size="sm"
                    variant="outline"
                    className="flex-1 text-xs"
                  >
                    Join
                  </Button>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="outline" size="sm" className="px-2">
                        <MoreHorizontal className="h-3 w-3" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem>Edit Interview</DropdownMenuItem>
                      <DropdownMenuItem>Send Reminder</DropdownMenuItem>
                      <DropdownMenuItem>View Candidate</DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem className="text-destructive">
                        Cancel Interview
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Interview Rooms</CardTitle>
            <CardDescription>Available meeting spaces</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-center justify-between p-2 border rounded">
              <span className="text-sm">Conference Room A</span>
              <Badge variant="secondary">Available</Badge>
            </div>
            <div className="flex items-center justify-between p-2 border rounded">
              <span className="text-sm">Executive Room</span>
              <Badge variant="destructive">Occupied</Badge>
            </div>
            <div className="flex items-center justify-between p-2 border rounded">
              <span className="text-sm">Phone Booth 1</span>
              <Badge variant="secondary">Available</Badge>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Interviewer Availability</CardTitle>
            <CardDescription>Team member schedules</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Avatar className="h-6 w-6">
                  <AvatarImage src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=24&h=24&fit=crop&crop=face" />
                  <AvatarFallback>JS</AvatarFallback>
                </Avatar>
                <span className="text-sm">John Smith</span>
              </div>
              <Badge variant="secondary">Available</Badge>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Avatar className="h-6 w-6">
                  <AvatarImage src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=24&h=24&fit=crop&crop=face" />
                  <AvatarFallback>ED</AvatarFallback>
                </Avatar>
                <span className="text-sm">Emily Davis</span>
              </div>
              <Badge variant="destructive">Busy</Badge>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Avatar className="h-6 w-6">
                  <AvatarImage src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=24&h=24&fit=crop&crop=face" />
                  <AvatarFallback>MC</AvatarFallback>
                </Avatar>
                <span className="text-sm">Michael Chen</span>
              </div>
              <Badge variant="secondary">Available</Badge>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Quick Actions</CardTitle>
            <CardDescription>Common calendar tasks</CardDescription>
          </CardHeader>
          <CardContent className="space-y-2">
            <Button className="w-full justify-start text-sm">
              <Plus className="mr-2 h-4 w-4" />
              Schedule Interview
            </Button>
            <Button variant="outline" className="w-full justify-start text-sm">
              <Users className="mr-2 h-4 w-4" />
              Panel Interview
            </Button>
            <Button variant="outline" className="w-full justify-start text-sm">
              <Calendar className="mr-2 h-4 w-4" />
              Block Time
            </Button>
            <Button variant="outline" className="w-full justify-start text-sm">
              <Clock className="mr-2 h-4 w-4" />
              Set Availability
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
