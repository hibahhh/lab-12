'use client';
import { useState } from 'react';
import { Menu } from 'lucide-react';
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { SidebarNav } from '@/components/layout/sidebar-nav';
import { UserNav } from '@/components/layout/user-nav';
import { AppLogo } from '@/components/app-logo';
import { TaskForm } from '@/components/dashboard/task-form';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isTaskFormOpen, setIsTaskFormOpen] = useState(false);

  return (
    <div className="grid min-h-screen w-full md:grid-cols-[220px_1fr] lg:grid-cols-[280px_1fr]">
      <div className="hidden border-r bg-muted/40 md:block">
        <SidebarNav onAddTaskClick={() => setIsTaskFormOpen(true)} />
      </div>
      <div className="flex flex-col">
        <header className="flex h-14 items-center gap-4 border-b bg-muted/40 px-4 lg:h-[60px] lg:px-6">
          <Sheet>
            <SheetTrigger asChild>
              <Button
                variant="outline"
                size="icon"
                className="shrink-0 md:hidden"
              >
                <Menu className="h-5 w-5" />
                <span className="sr-only">Toggle navigation menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="flex flex-col p-0">
              <SidebarNav onAddTaskClick={() => setIsTaskFormOpen(true)} />
            </SheetContent>
          </Sheet>
          <div className="w-full flex-1 md:hidden">
             <AppLogo />
          </div>
          <div className="ml-auto">
            <UserNav />
          </div>
        </header>
        <main className="flex flex-1 flex-col gap-4 p-4 lg:gap-6 lg:p-6 bg-background">
          {children}
        </main>
      </div>
      <TaskForm
        isOpen={isTaskFormOpen}
        setIsOpen={setIsTaskFormOpen}
        onTaskCreated={() => { /* This would be where you refresh tasks */ }}
      />
    </div>
  );
}
