'use client';

import { useState } from 'react';
import { Wand2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { generateMotivation } from '@/ai/flows/generate-motivation';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Skeleton } from '../ui/skeleton';

interface MotivationCardProps {
    completedTasks: number;
    totalTasks: number;
}

export function MotivationCard({ completedTasks, totalTasks }: MotivationCardProps) {
  const [affirmation, setAffirmation] = useState('');
  const [loading, setLoading] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  const handleGenerate = async () => {
    setLoading(true);
    setIsOpen(true);
    const userHistory = `User has completed ${completedTasks} out of ${totalTasks} tasks.`;
    try {
      const result = await generateMotivation({ userHistory });
      setAffirmation(result.affirmation);
    } catch (error) {
      console.error('Failed to generate motivation:', error);
      setAffirmation("Couldn't fetch the vibes, but you're still doing great!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Card>
        <CardHeader>
          <CardTitle>Motivation Station</CardTitle>
          <CardDescription>Need a little boost? I got you.</CardDescription>
        </CardHeader>
        <CardContent>
          <Button onClick={handleGenerate} className="w-full">
            <Wand2 className="mr-2 h-4 w-4" />
            Get a Vibe Check
          </Button>
        </CardContent>
      </Card>

      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Here's the tea ☕</DialogTitle>
          </DialogHeader>
          <div className="py-4 text-center">
            {loading ? (
                <div className="space-y-2">
                    <Skeleton className="h-4 w-3/4 mx-auto"/>
                    <Skeleton className="h-4 w-1/2 mx-auto"/>
                </div>
            ) : (
                <p className="text-lg font-medium font-headline">{affirmation}</p>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
