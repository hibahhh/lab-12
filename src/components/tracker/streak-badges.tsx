import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { streakBadges } from "@/lib/data";
import { cn } from "@/lib/utils";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "../ui/tooltip";

export function StreakBadges() {
    return (
        <Card>
            <CardHeader>
                <CardTitle>Your Badges</CardTitle>
                <CardDescription>For staying on your grind. ✨</CardDescription>
            </CardHeader>
            <CardContent>
                <TooltipProvider>
                    <div className="flex gap-4 sm:gap-6 justify-center sm:justify-start">
                        {streakBadges.map((badge) => (
                            <Tooltip key={badge.name}>
                                <TooltipTrigger>
                                    <div className={cn(
                                        "flex flex-col items-center gap-2 transition-opacity",
                                        !badge.achieved && "opacity-30"
                                    )}>
                                        <div className={cn(
                                            "rounded-full p-4 border-2",
                                            badge.achieved ? "bg-primary/20 border-primary" : "bg-muted border-dashed"
                                        )}>
                                            <badge.icon className={cn(
                                                "h-8 w-8",
                                                badge.achieved ? "text-primary" : "text-muted-foreground"
                                            )} />
                                        </div>
                                        <p className="text-xs font-medium text-center">{badge.name}</p>
                                    </div>
                                </TooltipTrigger>
                                <TooltipContent>
                                    <p>{badge.description}</p>
                                </TooltipContent>
                            </Tooltip>
                        ))}
                    </div>
                </TooltipProvider>
            </CardContent>
        </Card>
    )
}
