'use client';

import { MoreHorizontal } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  Table,
  TableBody,
  TableCell,
  TableRow,
} from '@/components/ui/table';
import type { Task } from '@/lib/types';
import { cn } from '@/lib/utils';
import { format } from 'date-fns';

interface TaskItemProps {
  task: Task;
  onUpdate: (task: Task) => void;
  onDelete: (taskId: string) => void;
  onEdit: (task: Task) => void;
}

const priorityClasses = {
  High: 'bg-red-500/20 text-red-700 dark:text-red-400 border-red-500/30',
  Medium: 'bg-yellow-500/20 text-yellow-700 dark:text-yellow-400 border-yellow-500/30',
  Low: 'bg-green-500/20 text-green-700 dark:text-green-400 border-green-500/30',
};


export function TaskItem({ task, onUpdate, onDelete, onEdit }: TaskItemProps) {
  const handleCheck = () => {
    onUpdate({ ...task, completed: !task.completed });
  };

  return (
    <TableRow className={cn(task.completed && 'bg-muted/50')}>
      <TableCell>
        <Checkbox
          checked={task.completed}
          onCheckedChange={handleCheck}
          aria-label={`Mark task "${task.title}" as ${task.completed ? 'incomplete' : 'complete'}`}
        />
      </TableCell>
      <TableCell>
        <div className="font-medium">{task.title}</div>
        <div className="hidden text-sm text-muted-foreground md:inline">
          {task.description}
        </div>
      </TableCell>
      <TableCell className="hidden md:table-cell">
        <Badge variant="outline">{task.category}</Badge>
      </TableCell>
      <TableCell className="hidden md:table-cell">
        <Badge variant="outline" className={priorityClasses[task.priority]}>
          {task.priority}
        </Badge>
      </TableCell>
      <TableCell className="hidden sm:table-cell">
        {format(task.dueDate, 'MMM d, yyyy')}
      </TableCell>
      <TableCell>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button aria-haspopup="true" size="icon" variant="ghost">
              <MoreHorizontal className="h-4 w-4" />
              <span className="sr-only">Toggle menu</span>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuLabel>Actions</DropdownMenuLabel>
            <DropdownMenuItem onSelect={() => onEdit(task)}>Edit</DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem onSelect={() => onDelete(task.id)} className="text-destructive">
              Delete
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </TableCell>
    </TableRow>
  );
}
