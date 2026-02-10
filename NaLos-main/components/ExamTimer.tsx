'use client';

import React, { useEffect, useState } from 'react';
import { Clock, AlertTriangle } from 'lucide-react';

interface ExamTimerProps {
  duration: number; // بالدقائق
  onTimeUp: () => void;
  isPaused?: boolean;
}

export const ExamTimer: React.FC<ExamTimerProps> = ({ duration, onTimeUp, isPaused = false }) => {
  const [timeLeft, setTimeLeft] = useState(duration * 60); // بالثواني
  const [isWarning, setIsWarning] = useState(false);

  useEffect(() => {
    if (isPaused) return;

    const interval = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          clearInterval(interval);
          onTimeUp();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [isPaused, onTimeUp]);

  useEffect(() => {
    setIsWarning(timeLeft <= 300); // تحذير آخر 5 دقائق
  }, [timeLeft]);

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  const formattedTime = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;

  return (
    <div className={`
      flex items-center gap-3 px-4 py-3 rounded-lg font-bold
      ${isWarning 
        ? 'bg-red-100 text-red-700 border-2 border-red-500' 
        : 'bg-blue-100 text-blue-700 border-2 border-blue-300'
      }
    `}>
      <Clock size={24} />
      <span className="text-xl">{formattedTime}</span>
      {isWarning && (
        <AlertTriangle size={20} className="animate-pulse" />
      )}
    </div>
  );
};

export default ExamTimer;