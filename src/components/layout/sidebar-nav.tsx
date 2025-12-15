'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  BarChart3,
  Settings,
  PlusCircle,
} from 'lucide-react';

import { cn } from '@/lib/utils';
import { AppLogo } from '../app-logo';
import { Button } from '../ui/button';

const links = [
  { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
  { name: 'Tracker', href: '/dashboard/tracker', icon: BarChart3 },
  { name: 'Settings', href: '/dashboard/settings', icon: Settings },
];

export function SidebarNav({ onAddTaskClick }: { onAddTaskClick: () => void }) {
  const pathname = usePathname();

  return (
    <div className="flex h-full flex-col">
      <div className="p-4">
        <AppLogo />
      </div>
      <nav className="flex-1 space-y-2 px-4 py-2">
        {links.map((link) => (
          <Link
            key={link.name}
            href={link.href}
            className={cn(
              'flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary',
              pathname === link.href && 'bg-accent text-primary'
            )}
          >
            <link.icon className="h-4 w-4" />
            {link.name}
          </Link>
        ))}
      </nav>
      <div className="mt-auto p-4">
        <Button size="sm" className="w-full" onClick={onAddTaskClick}>
          <PlusCircle className="mr-2 h-4 w-4" />
          Add Task
        </Button>
      </div>
    </div>
  );
}
