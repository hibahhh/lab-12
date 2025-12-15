import type { Task, StreakBadge } from '@/lib/types';
import { PersonStanding, Laptop, Flame } from 'lucide-react';

export const initialTasks: Task[] = [
  {
    id: '1',
    title: 'Finish project proposal',
    description: 'Complete the final draft for the uni project.',
    dueDate: new Date(new Date().setDate(new Date().getDate() + 1)),
    priority: 'High',
    category: 'Study',
    completed: false,
  },
  {
    id: '2',
    title: 'Morning workout',
    description: '30-minute cardio session.',
    dueDate: new Date(),
    priority: 'Medium',
    category: 'Gym',
    completed: true,
  },
  {
    id: '3',
    title: 'Read a chapter of "Atomic Habits"',
    description: 'Focus on the concept of habit stacking.',
    dueDate: new Date(),
    priority: 'Low',
    category: 'Self-care',
    completed: false,
  },
  {
    id: '4',
    title: 'Reply to work emails',
    description: 'Clear the inbox before EOD.',
    dueDate: new Date(),
    priority: 'Medium',
    category: 'Work',
    completed: true,
  },
  {
    id: '5',
    title: 'Plan weekend trip',
    description: 'Book accommodation and transport.',
    dueDate: new Date(new Date().setDate(new Date().getDate() + 3)),
    priority: 'High',
    category: 'Other',
    completed: false,
  },
];

export const streakBadges: StreakBadge[] = [
    {
        name: "That Girl",
        icon: PersonStanding,
        description: "Completed 5 self-care tasks.",
        achieved: true,
    },
    {
        name: "Locked-In",
        icon: Laptop,
        description: "Completed 10 study/work tasks.",
        achieved: true,
    },
    {
        name: "No-Skip Era",
        icon: Flame,
        description: "Maintained a 7-day task streak.",
        achieved: false,
    }
]
