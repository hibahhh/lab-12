import { CheckSquare } from 'lucide-react';

export function AppLogo() {
  return (
    <div className="flex items-center gap-2">
      <CheckSquare className="h-6 w-6 text-primary" />
      <h1 className="text-xl font-bold text-foreground">VibeCheck</h1>
    </div>
  );
}
