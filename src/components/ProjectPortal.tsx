import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Bell, CheckCircle, FileText, ArrowRight, MoreHorizontal } from 'lucide-react';

interface ProjectPortalProps {
  projectName: string;
  userName: string;
  onNavigateToNotes: () => void;
}

const ProjectPortal = ({ projectName, userName, onNavigateToNotes }: ProjectPortalProps) => {
  const currentDate = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  const actionItems = [
    {
      id: 1,
      title: "Review quarterly report",
      status: "pending",
      priority: "high"
    },
    {
      id: 2,
      title: "Update project timeline",
      status: "pending",
      priority: "medium"
    }
  ];

  const announcements = [
    {
      id: 1,
      title: "Team Meeting Scheduled",
      content: "Project sync meeting scheduled for tomorrow at 2 PM",
      type: "meeting"
    },
    {
      id: 2,
      title: "Deadline Reminder",
      content: "Phase 1 deliverables due end of week",
      type: "deadline"
    }
  ];

  return (
    <div className="min-h-screen bg-surface">
      {/* Header */}
      <div className="bg-surface-elevated border-b border-border px-6 py-4">
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-2xl font-semibold text-foreground">
              Good Morning, On Behalf of: {userName}
            </h1>
            <p className="text-sm text-muted-foreground mt-1">
              It's {currentDate}
            </p>
          </div>
          <Button onClick={onNavigateToNotes} className="gap-2">
            <FileText size={16} />
            Upload Notes
            <ArrowRight size={16} />
          </Button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Action Items */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle className="flex items-center gap-2">
                  <CheckCircle className="text-primary" size={20} />
                  Awaiting Your Action
                </CardTitle>
                <Button variant="ghost" size="icon">
                  <MoreHorizontal size={16} />
                </Button>
              </CardHeader>
              <CardContent>
                {actionItems.length > 0 ? (
                  <div className="space-y-3">
                    {actionItems.map((item) => (
                      <div
                        key={item.id}
                        className="flex items-center justify-between p-3 rounded-lg border border-border hover:bg-accent/50 transition-colors"
                      >
                        <div className="flex items-center gap-3">
                          <div className="w-2 h-2 rounded-full bg-primary"></div>
                          <span className="text-sm font-medium">{item.title}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Badge 
                            variant={item.priority === 'high' ? 'destructive' : 'secondary'}
                            className="text-xs"
                          >
                            {item.priority}
                          </Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <p className="text-muted-foreground">You're all caught up on your tasks.</p>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Timely Suggestions */}
            <Card className="mt-6">
              <CardHeader>
                <CardTitle>Timely Suggestions</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center py-8">
                  <p className="text-muted-foreground">Here's where you'll get updates on your active items.</p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Announcements & Quick Actions */}
          <div className="space-y-6">
            {/* Announcements */}
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle className="flex items-center gap-2">
                  <Bell className="text-primary" size={20} />
                  Announcements
                  <Badge variant="secondary" className="ml-2">
                    {announcements.length} of 2
                  </Badge>
                </CardTitle>
                <div className="flex gap-1">
                  <Button variant="ghost" size="icon">
                    <ArrowRight size={16} />
                  </Button>
                  <Button variant="ghost" size="icon">
                    <ArrowRight size={16} className="rotate-180" />
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                {announcements.map((announcement) => (
                  <div
                    key={announcement.id}
                    className="p-3 rounded-lg bg-primary/5 border border-primary/20"
                  >
                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 rounded bg-primary/10 flex items-center justify-center flex-shrink-0">
                        <Bell size={14} className="text-primary" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="font-medium text-sm text-foreground">
                          {announcement.title}
                        </h4>
                        <p className="text-xs text-muted-foreground mt-1">
                          {announcement.content}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Your Top Apps */}
            <Card>
              <CardHeader>
                <CardTitle>Your Top Apps</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center gap-3 p-3 rounded-lg hover:bg-accent/50 transition-colors cursor-pointer">
                  <div className="w-8 h-8 rounded bg-gradient-to-br from-purple-400 to-purple-600 flex items-center justify-center">
                    <span className="text-white text-xs font-bold">F</span>
                  </div>
                  <span className="text-sm font-medium">Finances</span>
                </div>
                
                <div className="flex items-center gap-3 p-3 rounded-lg bg-primary/10 border border-primary/20 cursor-pointer">
                  <div className="w-8 h-8 rounded bg-primary flex items-center justify-center">
                    <span className="text-primary-foreground text-xs font-bold">A</span>
                  </div>
                  <span className="text-sm font-medium">Academics</span>
                </div>
                
                <div className="flex items-center gap-3 p-3 rounded-lg hover:bg-accent/50 transition-colors cursor-pointer">
                  <div className="w-8 h-8 rounded bg-gradient-to-br from-pink-400 to-pink-600 flex items-center justify-center">
                    <span className="text-white text-xs font-bold">P</span>
                  </div>
                  <span className="text-sm font-medium">Personal Information</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectPortal;