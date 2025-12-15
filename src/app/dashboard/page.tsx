'use client';
import { useState } from 'react';
import { PlusCircle, Flame } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ProgressChart } from '@/components/dashboard/progress-chart';
import { MoodTracker } from '@/components/dashboard/mood-tracker';
import { TaskList } from '@/components/dashboard/task-list';
import { MotivationCard } from '@/components/dashboard/motivation-card';
import { TaskForm } from '@/components/dashboard/task-form';
import { initialTasks } from '@/lib/data';
import type { Task } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import { StatCard } from '@/components/dashboard/stat-card';
import { Confetti } from '@/components/ui/confetti';

export default function DashboardPage() {
  const [tasks, setTasks] = useState<Task[]>(initialTasks);
  const [isTaskFormOpen, setIsTaskFormOpen] = useState(false);
  const [taskToEdit, setTaskToEdit] = useState<Task | null>(null);
  const [taskToDelete, setTaskToDelete] = useState<string | null>(null);
  const [showConfetti, setShowConfetti] = useState(false);

  const { toast } = useToast();

  const handleTaskCreated = (task: Task) => {
    if (taskToEdit) {
      setTasks(tasks.map((t) => (t.id === task.id ? task : t)));
    } else {
      setTasks([...tasks, task]);
    }
    setTaskToEdit(null);
  };
  
  const handleUpdateTask = (updatedTask: Task) => {
    setTasks(tasks.map(task => task.id === updatedTask.id ? updatedTask : task));
    if(updatedTask.completed) {
      toast({
        title: "Slay! 🎉",
        description: "Another one bites the dust."
      });
      setShowConfetti(true);
    }
  };

  const handleEditTask = (task: Task) => {
    setTaskToEdit(task);
    setIsTaskFormOpen(true);
  };

  const confirmDeleteTask = (taskId: string) => {
    setTaskToDelete(taskId);
  };
  
  const handleDeleteTask = () => {
    if(!taskToDelete) return;
    setTasks(tasks.filter(task => task.id !== taskToDelete));
    toast({
        title: "Task Deleted",
        description: "It's gone. Poof.",
        variant: "destructive"
    })
    setTaskToDelete(null);
  };

  const completedTasks = tasks.filter(t => new Date(t.dueDate).toDateString() === new Date().toDateString() && t.completed).length;
  const pendingTasks = tasks.filter(t => new Date(t.dueDate).toDateString() === new Date().toDateString() && !t.completed).length;

  return (
    <>
      {showConfetti && <Confetti onAnimationComplete={() => setShowConfetti(false)} />}
      <div className="flex items-center justify-between">
        <div>
            <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
            <p className="text-muted-foreground">Welcome back! Let's check the vibes.</p>
        </div>
        <Button onClick={() => { setTaskToEdit(null); setIsTaskFormOpen(true); }}>
          <PlusCircle className="mr-2 h-4 w-4" /> Add Task
        </Button>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <ProgressChart completed={completedTasks} pending={pendingTasks} />
        <StatCard
          title="Current Streak"
          value="5 days"
          icon={Flame}
          description="Keep the fire going! 🔥"
        />
        <MoodTracker />
        <MotivationCard completedTasks={completedTasks} totalTasks={completedTasks + pendingTasks} />
      </div>

      <div>
        <TaskList tasks={tasks} onUpdate={handleUpdateTask} onDelete={confirmDeleteTask} onEdit={handleEditTask} />
      </div>

      <TaskForm
        isOpen={isTaskFormOpen}
        setIsOpen={setIsTaskFormOpen}
        onTaskCreated={handleTaskCreated}
        taskToEdit={taskToEdit}
      />

       <AlertDialog open={!!taskToDelete} onOpenChange={(open) => !open && setTaskToDelete(null)}>
            <AlertDialogContent>
                <AlertDialogHeader>
                    <AlertDialogTitle>Are you sure? Don’t ghost your task 👀</AlertDialogTitle>
                    <AlertDialogDescription>
                        This action cannot be undone. This will permanently delete your task.
                    </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                    <AlertDialogCancel onClick={() => setTaskToDelete(null)}>Cancel</AlertDialogCancel>
                    <AlertDialogAction onClick={handleDeleteTask} className="bg-destructive hover:bg-destructive/90">Delete</AlertDialogAction>
                </AlertDialogFooter>
            </AlertDialogContent>
        </AlertDialog>
    </>
  );
}
