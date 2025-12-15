import { StatsCards } from "@/components/tracker/stats-cards";
import { WeeklyChart } from "@/components/tracker/weekly-chart";
import { StreakBadges } from "@/components/tracker/streak-badges";

export default function TrackerPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Tracker</h1>
        <p className="text-muted-foreground">
          Analyze your slay. Here's your productivity report.
        </p>
      </div>

      <StatsCards tasksCompleted={128} currentStreak={5} overallProgress={76} />
      
      <div className="grid gap-6 lg:grid-cols-2">
        <WeeklyChart />
        <StreakBadges />
      </div>
    </div>
  );
}
