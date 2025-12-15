'use client';

import { useState } from 'react';
import type { Mood } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { cn } from '@/lib/utils';

const moods: Mood[] = ['😄', '😐', '😴', '😭'];
const moodLabels: Record<Mood, string> = {
    '😄': 'Happy',
    '😐': 'Meh',
    '😴': 'Tired',
    '😭': 'Stressed',
}

export function MoodTracker() {
  const [selectedMood, setSelectedMood] = useState<Mood | null>(null);

  return (
    <Card>
      <CardHeader>
        <CardTitle>How's the vibe today?</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex justify-around items-center">
          {moods.map((mood) => (
            <div key={mood} className="flex flex-col items-center gap-2">
              <button
                onClick={() => setSelectedMood(mood)}
                className={cn(
                  'text-4xl p-2 rounded-full transition-all duration-200 ease-in-out',
                  selectedMood === mood ? 'bg-accent/30 scale-125' : 'hover:scale-110'
                )}
                aria-label={`Select mood: ${moodLabels[mood]}`}
                aria-pressed={selectedMood === mood}
              >
                {mood}
              </button>
              <span className="text-xs text-muted-foreground">{moodLabels[mood]}</span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
