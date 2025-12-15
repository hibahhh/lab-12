import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle, Flame, Target } from "lucide-react";

interface StatsCardsProps {
  tasksCompleted: number;
  currentStreak: number;
  overallProgress: number;
}

export function StatsCards({ tasksCompleted, currentStreak, overallProgress }: StatsCardsProps) {
  const stats = [
    { title: "Tasks Completed", value: tasksCompleted, icon: CheckCircle, change: "+2 this week" },
    { title: "Current Streak", value: `${currentStreak} days`, icon: Flame, change: "Keep it up!" },
    { title: "Overall Progress", value: `${overallProgress}%`, icon: Target, change: "+5% this month" },
  ];

  return (
    <div className="grid gap-4 md:grid-cols-3">
      {stats.map((stat) => (
        <Card key={stat.title}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
            <stat.icon className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stat.value}</div>
            <p className="text-xs text-muted-foreground">{stat.change}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
