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
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Textarea } from "@/components/ui/textarea";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import {
  Search,
  Send,
  Paperclip,
  Phone,
  Video,
  MoreHorizontal,
  Star,
  Archive,
  Trash2,
  MessageSquare,
  Users,
  Clock,
  CheckCheck,
  Plus,
  Filter,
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

const conversations = [
  {
    id: 1,
    participant: "Sarah Chen",
    avatar:
      "https://images.unsplash.com/photo-1494790108755-2616b612b13c?w=40&h=40&fit=crop&crop=face",
    role: "Candidate - Senior Frontend Developer",
    lastMessage:
      "Thank you for the interview opportunity. I'm very excited about the role and look forward to hearing from you.",
    timestamp: "2m ago",
    unread: 0,
    status: "online",
    type: "candidate",
  },
  {
    id: 2,
    participant: "Marcus Johnson",
    avatar:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&h=40&fit=crop&crop=face",
    role: "Candidate - Product Manager",
    lastMessage:
      "Could we reschedule the interview for tomorrow? Something urgent came up.",
    timestamp: "15m ago",
    unread: 2,
    status: "offline",
    type: "candidate",
  },
  {
    id: 3,
    participant: "Emily Rodriguez",
    avatar:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=40&h=40&fit=crop&crop=face",
    role: "Hiring Manager - Engineering",
    lastMessage:
      "I've reviewed the candidates you sent. Let's discuss the top 3 tomorrow.",
    timestamp: "1h ago",
    unread: 0,
    status: "online",
    type: "internal",
  },
  {
    id: 4,
    participant: "David Kim",
    avatar:
      "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=40&h=40&fit=crop&crop=face",
    role: "Candidate - DevOps Engineer",
    lastMessage:
      "I have completed the technical assessment. Please let me know the next steps.",
    timestamp: "2h ago",
    unread: 1,
    status: "offline",
    type: "candidate",
  },
  {
    id: 5,
    participant: "TechRecruit Agency",
    avatar:
      "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=40&h=40&fit=crop",
    role: "Vendor - Recruitment Partner",
    lastMessage:
      "We have 5 new candidates for the Data Scientist role. Shall I send their profiles?",
    timestamp: "3h ago",
    unread: 0,
    status: "online",
    type: "vendor",
  },
  {
    id: 6,
    participant: "Lisa Park",
    avatar:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=40&h=40&fit=crop&crop=face",
    role: "Candidate - UX Designer",
    lastMessage:
      "I've attached my portfolio. Please review it before our meeting tomorrow.",
    timestamp: "4h ago",
    unread: 0,
    status: "offline",
    type: "candidate",
  },
];

const activeConversation = {
  id: 1,
  participant: "Sarah Chen",
  avatar:
    "https://images.unsplash.com/photo-1494790108755-2616b612b13c?w=40&h=40&fit=crop&crop=face",
  role: "Candidate - Senior Frontend Developer",
  status: "online",
  messages: [
    {
      id: 1,
      sender: "Sarah Chen",
      content:
        "Hi! I wanted to follow up on the interview from yesterday. Thank you again for your time.",
      timestamp: "Yesterday 3:45 PM",
      isOwn: false,
      read: true,
    },
    {
      id: 2,
      sender: "You",
      content:
        "Hi Sarah! Thank you for following up. The team was very impressed with your technical skills and experience.",
      timestamp: "Yesterday 4:10 PM",
      isOwn: true,
      read: true,
    },
    {
      id: 3,
      sender: "You",
      content:
        "We'd like to move forward with the final interview round. Are you available next Tuesday?",
      timestamp: "Yesterday 4:11 PM",
      isOwn: true,
      read: true,
    },
    {
      id: 4,
      sender: "Sarah Chen",
      content:
        "That's wonderful news! Yes, I'm available next Tuesday. What time works best for the team?",
      timestamp: "Yesterday 5:20 PM",
      isOwn: false,
      read: true,
    },
    {
      id: 5,
      sender: "You",
      content:
        "How about 2:00 PM? It will be a panel interview with our CTO and Engineering Manager.",
      timestamp: "Today 9:15 AM",
      isOwn: true,
      read: true,
    },
    {
      id: 6,
      sender: "Sarah Chen",
      content:
        "Perfect! 2:00 PM on Tuesday works great for me. Should I prepare anything specific for the panel interview?",
      timestamp: "Today 9:45 AM",
      isOwn: false,
      read: true,
    },
    {
      id: 7,
      sender: "You",
      content:
        "Just be ready to discuss your experience with React architecture and team leadership. We'll also do a brief system design exercise.",
      timestamp: "Today 10:30 AM",
      isOwn: true,
      read: true,
    },
    {
      id: 8,
      sender: "Sarah Chen",
      content:
        "Thank you for the interview opportunity. I'm very excited about the role and look forward to hearing from you.",
      timestamp: "2 minutes ago",
      isOwn: false,
      read: false,
    },
  ],
};

const messageStats = [
  { title: "Total Messages", value: "247", change: "+12%" },
  { title: "Unread", value: "8", change: "-3" },
  { title: "Response Time", value: "2.3h", change: "-15m" },
  { title: "Active Conversations", value: "23", change: "+5" },
];

export function MessagesCenter() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1>Messages</h1>
          <p className="text-muted-foreground">
            Communicate with candidates and team members
          </p>
        </div>
        <div className="flex space-x-2">
          <Button variant="outline">
            <Filter className="mr-2 h-4 w-4" />
            Filter
          </Button>
          <Button>
            <Plus className="mr-2 h-4 w-4" />
            New Message
          </Button>
        </div>
      </div>

      {/* Message Stats */}
      <div className="grid gap-4 md:grid-cols-4">
        {messageStats.map((stat, index) => (
          <Card key={index}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                {stat.title}
              </CardTitle>
              <MessageSquare className="h-4 w-4 text-muted-foreground" />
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

      {/* Messages Interface */}
      <Card className="h-[600px]">
        <div className="grid grid-cols-12 h-full">
          {/* Conversations List */}
          <div className="col-span-4 border-r">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg">Conversations</CardTitle>
                <Badge variant="secondary">
                  {conversations.filter((c) => c.unread > 0).length}
                </Badge>
              </div>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input placeholder="Search messages..." className="pl-10" />
              </div>
            </CardHeader>
            <ScrollArea className="h-[500px]">
              <div className="p-4 space-y-2">
                {conversations.map((conversation) => (
                  <div
                    key={conversation.id}
                    className={`p-3 rounded-lg cursor-pointer transition-colors hover:bg-muted/50 ${
                      conversation.id === activeConversation.id
                        ? "bg-muted"
                        : ""
                    }`}
                  >
                    <div className="flex items-start space-x-3">
                      <div className="relative">
                        <ImageWithFallback
                          src={conversation.avatar}
                          alt={conversation.participant}
                          className="h-10 w-10 rounded-full"
                        />
                        {conversation.status === "online" && (
                          <div className="absolute -bottom-0.5 -right-0.5 h-3 w-3 bg-green-500 border-2 border-white rounded-full" />
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <h4 className="font-medium truncate">
                            {conversation.participant}
                          </h4>
                          <div className="flex items-center space-x-1">
                            {conversation.unread > 0 && (
                              <Badge
                                variant="default"
                                className="text-xs px-2 py-0.5"
                              >
                                {conversation.unread}
                              </Badge>
                            )}
                            <span className="text-xs text-muted-foreground">
                              {conversation.timestamp}
                            </span>
                          </div>
                        </div>
                        <p className="text-xs text-muted-foreground truncate">
                          {conversation.role}
                        </p>
                        <p className="text-sm text-muted-foreground mt-1 truncate">
                          {conversation.lastMessage}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </ScrollArea>
          </div>

          {/* Active Conversation */}
          <div className="col-span-8 flex flex-col">
            {/* Conversation Header */}
            <div className="p-4 border-b">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="relative">
                    <ImageWithFallback
                      src={activeConversation.avatar}
                      alt={activeConversation.participant}
                      className="h-10 w-10 rounded-full"
                    />
                    {activeConversation.status === "online" && (
                      <div className="absolute -bottom-0.5 -right-0.5 h-3 w-3 bg-green-500 border-2 border-white rounded-full" />
                    )}
                  </div>
                  <div>
                    <h3 className="font-medium">
                      {activeConversation.participant}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {activeConversation.role}
                    </p>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <Button variant="outline" size="sm">
                    <Phone className="h-4 w-4" />
                  </Button>
                  <Button variant="outline" size="sm">
                    <Video className="h-4 w-4" />
                  </Button>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="outline" size="sm">
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem>
                        <Star className="mr-2 h-4 w-4" />
                        Star Conversation
                      </DropdownMenuItem>
                      <DropdownMenuItem>
                        <Archive className="mr-2 h-4 w-4" />
                        Archive
                      </DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem className="text-destructive">
                        <Trash2 className="mr-2 h-4 w-4" />
                        Delete Conversation
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
              </div>
            </div>

            {/* Messages */}
            <ScrollArea className="flex-1 p-4">
              <div className="space-y-4">
                {activeConversation.messages.map((message) => (
                  <div
                    key={message.id}
                    className={`flex ${message.isOwn ? "justify-end" : "justify-start"}`}
                  >
                    <div
                      className={`max-w-md ${message.isOwn ? "order-2" : "order-1"}`}
                    >
                      <div
                        className={`rounded-lg px-4 py-2 ${
                          message.isOwn
                            ? "bg-primary text-primary-foreground"
                            : "bg-muted"
                        }`}
                      >
                        <p className="text-sm">{message.content}</p>
                      </div>
                      <div
                        className={`flex items-center space-x-1 mt-1 ${
                          message.isOwn ? "justify-end" : "justify-start"
                        }`}
                      >
                        <span className="text-xs text-muted-foreground">
                          {message.timestamp}
                        </span>
                        {message.isOwn && (
                          <CheckCheck
                            className={`h-3 w-3 ${
                              message.read
                                ? "text-blue-500"
                                : "text-muted-foreground"
                            }`}
                          />
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </ScrollArea>

            {/* Message Input */}
            <div className="p-4 border-t">
              <div className="flex items-end space-x-2">
                <div className="flex-1">
                  <Textarea
                    placeholder="Type your message..."
                    className="min-h-[40px] resize-none"
                    rows={1}
                  />
                </div>
                <div className="flex space-x-1">
                  <Button variant="outline" size="sm">
                    <Paperclip className="h-4 w-4" />
                  </Button>
                  <Button size="sm">
                    <Send className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Card>

      {/* Quick Templates */}
      <Card>
        <CardHeader>
          <CardTitle>Quick Templates</CardTitle>
          <CardDescription>
            Pre-written message templates for common scenarios
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-2 md:grid-cols-3">
            <Button variant="outline" className="justify-start text-sm">
              Interview Confirmation
            </Button>
            <Button variant="outline" className="justify-start text-sm">
              Interview Reschedule
            </Button>
            <Button variant="outline" className="justify-start text-sm">
              Application Status Update
            </Button>
            <Button variant="outline" className="justify-start text-sm">
              Thank You Note
            </Button>
            <Button variant="outline" className="justify-start text-sm">
              Next Steps Information
            </Button>
            <Button variant="outline" className="justify-start text-sm">
              Follow-up Reminder
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
