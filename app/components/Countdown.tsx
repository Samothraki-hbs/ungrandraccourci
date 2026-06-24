"use client";

import { useEffect, useState } from "react";

function getTimeLeft(target: Date) {
  const diff = target.getTime() - new Date().getTime();

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  return { days, hours, minutes, seconds, diff };
}

export default function Countdown() {
  const target = new Date("2026-08-12T00:00:00");

  const [timeLeft, setTimeLeft] = useState(getTimeLeft(target));

  useEffect(() => {
    const interval = setInterval(() => {
      setTimeLeft(getTimeLeft(target));
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  if (timeLeft.diff <= 0) {
    return (
      <div className="text-green-400 font-bold text-xl text-center">
        🎬 Le film est sorti !
      </div>
    );
  }

  const Box = ({ value, label }: { value: number; label: string }) => (
    <div className="flex flex-col items-center justify-center bg-white/10 backdrop-blur-md border border-white/20 rounded-xl px-4 py-3 min-w-[80px]">
      <div className="text-4xl md:text-5xl font-bold leading-none">
        {value}
      </div>
      <div className="text-[10px] md:text-xs uppercase tracking-[0.25em] text-white/60 mt-2">
        {label}
      </div>
    </div>
  );

  return (
    <div className="flex flex-col items-center text-white gap-6">

      {/* 🎬 TITRE CATCHY */}
      <div className="text-center">
        <p className="text-xs md:text-sm uppercase tracking-[0.3em] text-white/60">
          Le film sort dans
        </p>
      </div>

      {/* ⏳ COMPTEUR */}
      <div className="flex flex-wrap justify-center gap-3 md:gap-4">
        <Box value={timeLeft.days} label="jours" />
        <Box value={timeLeft.hours} label="heures" />
        <Box value={timeLeft.minutes} label="min" />
        <Box value={timeLeft.seconds} label="sec" />
      </div>

    </div>
  );
}