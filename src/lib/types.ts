import type { LucideIcon } from 'lucide-react';

export type Task = {
  id: string;
  title: string;
  description: string;
  dueDate: Date;
  priority: 'Low' | 'Medium' | 'High';
  category: 'Study' | 'Self-care' | 'Work' | 'Gym' | 'Other';
  completed: boolean;
};

export type Mood = '😄' | '😐' | '😴' | '😭';

export type StreakBadge = {
  name: "That Girl" | "Locked-In" | "No-Skip Era";
  icon: LucideIcon;
  description: string;
  achieved: boolean;
};
