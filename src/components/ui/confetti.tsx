'use client';

import { useEffect, useState } from 'react';

interface ConfettiPiece {
  id: number;
  style: React.CSSProperties;
  color: string;
}

interface ConfettiProps {
    onAnimationComplete: () => void;
}

const colors = ['#BB86FC', '#009688', '#FFD700', '#FF69B4', '#00BFFF'];

const createConfettiPieces = (count: number): ConfettiPiece[] => {
  return Array.from({ length: count }).map((_, i) => {
    const color = colors[Math.floor(Math.random() * colors.length)];
    const animationDuration = Math.random() * 2 + 3; // 3s to 5s
    return {
      id: i,
      color,
      style: {
        left: `${Math.random() * 100}%`,
        animationDuration: `${animationDuration}s`,
        animationDelay: `${Math.random() * 2}s`,
        animationTimingFunction: 'linear',
        animationFillMode: 'forwards',
      },
    };
  });
};

export function Confetti({ onAnimationComplete }: ConfettiProps) {
  const [pieces, setPieces] = useState<ConfettiPiece[]>([]);
  
  useEffect(() => {
    setPieces(createConfettiPieces(150));
    const timer = setTimeout(() => {
        onAnimationComplete();
    }, 5000); // Corresponds to max animation duration + delay

    return () => clearTimeout(timer);
  }, [onAnimationComplete]);


  return (
    <div className="pointer-events-none fixed inset-0 z-[100] overflow-hidden">
      {pieces.map((piece) => (
        <div
          key={piece.id}
          className="absolute top-[-20px] animate-fall"
          style={piece.style}
        >
          <div 
            className="h-3 w-2 rounded-sm" 
            style={{ backgroundColor: piece.color }} 
          />
        </div>
      ))}
    </div>
  );
}
