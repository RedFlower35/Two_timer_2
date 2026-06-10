'use client';

import { useState, useEffect, useRef } from 'react';
import { Play, Pause, RotateCcw } from 'lucide-react';

export default function Timer({ teamName, accentColor }: { teamName: string, accentColor: 'blue' | 'emerald' }) {
  const [seconds, setSeconds] = useState(0);
  const [isActive, setIsActive] = useState(false);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const colors = {
    blue: {
      bg: 'bg-blue-600',
      hover: 'hover:bg-blue-500',
      text: 'text-blue-100',
      shadow: 'shadow-blue-900/20',
      border: 'border-blue-500/20',
      label: 'text-blue-400'
    },
    emerald: {
      bg: 'bg-emerald-600',
      hover: 'hover:bg-emerald-500',
      text: 'text-emerald-100',
      shadow: 'shadow-emerald-900/20',
      border: 'border-emerald-500/20',
      label: 'text-emerald-400'
    }
  };

  const color = colors[accentColor];

  useEffect(() => {
    if (isActive) {
      intervalRef.current = setInterval(() => {
        setSeconds((prev) => prev + 1);
      }, 1000);
    } else if (!isActive && intervalRef.current !== null) {
      clearInterval(intervalRef.current);
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isActive]);

  const formatTime = (totalSeconds: number) => {
    const minutes = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    return `${String(minutes).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  };

  return (
    <div className="relative flex flex-col bg-slate-900/50 border border-slate-800 rounded-3xl p-8 overflow-hidden">
      <div className="absolute top-0 right-0 p-4">
        <span className={`px-3 py-1 bg-${accentColor}-500/10 ${color.label} text-xl font-bold rounded-full border ${color.border} tracking-tighter`}>
          {isActive ? '計時中' : (seconds > 0 ? '暫停' : '停止')}
        </span>
      </div>
      
      <div className="mb-4">
        <h2 className="text-2xl font-semibold tracking-tighter">{teamName}</h2>
      </div>

      <div className="flex-1 flex items-center justify-center my-6">
        <div className="text-[80px] font-mono font-medium tracking-tighter leading-none text-white tabular-nums">
          {formatTime(seconds)}
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4 mt-8">
        <button
          onClick={() => setIsActive(true)}
          className={`flex flex-col items-center justify-center ${color.bg} ${color.hover} py-4 rounded-2xl transition-all ${color.shadow} text-white text-2xl`}
        >
          <span className="text-2xl uppercase tracking-widest font-bold opacity-70 mb-1">
            開始
          </span>
        </button>
        <button
          onClick={() => setIsActive(false)}
          className={`flex flex-col items-center justify-center ${color.bg} ${color.hover} py-4 rounded-2xl transition-all ${color.shadow} text-white text-2xl`}
        >
          <span className="text-2xl uppercase tracking-widest font-bold opacity-70 mb-1">
            暫停
          </span>
        </button>
        <button
          onClick={() => {
            setIsActive(false);
            setSeconds(0);
          }}
          className="flex flex-col items-center justify-center bg-slate-800 hover:bg-slate-700 py-4 rounded-2xl transition-all text-white text-2xl"
        >
          <span className="text-2xl uppercase tracking-widest font-bold opacity-70 mb-1">重設</span>
        </button>
      </div>
    </div>
  );
}
