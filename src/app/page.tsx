"use client";

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { AppLogo } from '@/components/app-logo';

const quotes = [
  "Main character energy loading…",
  "Romanticizing productivity ✨",
  "Soft life, hard goals 💻",
  "One task at a time bestie 💖",
];

export default function Splash() {
  const [quote, setQuote] = useState('');
  const router = useRouter();

  useEffect(() => {
    setQuote(quotes[Math.floor(Math.random() * quotes.length)]);
    const timer = setTimeout(() => {
      router.push('/login');
    }, 2500);

    return () => clearTimeout(timer);
  }, [router]);

  return (
    <div className="flex h-screen w-full flex-col items-center justify-center bg-background gap-4">
      <div className="animate-pulse">
        <AppLogo />
      </div>
      <p className="text-muted-foreground font-headline animate-fadeIn text-center">
        {quote}
      </p>
    </div>
  );
}
