'use client';

import { useState, useEffect } from 'react';
import { Clock, Zap } from 'lucide-react';

export default function DealTimer({ endDate, startDate, showStart = false }) {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
    expired: false,
    notStarted: false,
  });

  useEffect(() => {
    const calculateTimeLeft = () => {
      const now = new Date().getTime();
      const end = new Date(endDate).getTime();
      const start = new Date(startDate).getTime();

      // Check if deal hasn't started yet
      if (now < start) {
        const diff = start - now;
        return {
          days: Math.floor(diff / (1000 * 60 * 60 * 24)),
          hours: Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          minutes: Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((diff % (1000 * 60)) / 1000),
          expired: false,
          notStarted: true,
        };
      }

      // Check if deal has expired
      if (now > end) {
        return {
          days: 0,
          hours: 0,
          minutes: 0,
          seconds: 0,
          expired: true,
          notStarted: false,
        };
      }

      // Calculate time remaining
      const diff = end - now;
      return {
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((diff % (1000 * 60)) / 1000),
        expired: false,
        notStarted: false,
      };
    };

    setTimeLeft(calculateTimeLeft());

    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, [endDate, startDate]);

  if (timeLeft.expired) {
    return (
      <div className="flex items-center gap-2 text-red-500 font-semibold">
        <Clock size={16} />
        <span>Deal Expired!</span>
      </div>
    );
  }

  if (timeLeft.notStarted && showStart) {
    return (
      <div className="flex items-center gap-2 text-blue-500 font-semibold">
        <Clock size={16} />
        <span>Starts in: {timeLeft.days}d {timeLeft.hours}h {timeLeft.minutes}m</span>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-3">
      <div className="flex items-center gap-1.5">
        <Zap size={16} className="text-[#eb3223] animate-pulse" />
        <span className="text-sm font-semibold text-[#eb3223]">Ends in:</span>
      </div>
      <div className="flex gap-2">
        {timeLeft.days > 0 && (
          <div className="flex flex-col items-center">
            <div className="bg-[#eb3223] text-white px-2.5 py-1.5 rounded-lg font-bold text-lg min-w-[40px] text-center">
              {String(timeLeft.days).padStart(2, '0')}
            </div>
            <span className="text-xs text-gray-500 mt-1">Days</span>
          </div>
        )}
        <div className="flex flex-col items-center">
          <div className="bg-[#eb3223] text-white px-2.5 py-1.5 rounded-lg font-bold text-lg min-w-[40px] text-center">
            {String(timeLeft.hours).padStart(2, '0')}
          </div>
          <span className="text-xs text-gray-500 mt-1">Hrs</span>
        </div>
        <div className="flex flex-col items-center">
          <div className="bg-[#eb3223] text-white px-2.5 py-1.5 rounded-lg font-bold text-lg min-w-[40px] text-center">
            {String(timeLeft.minutes).padStart(2, '0')}
          </div>
          <span className="text-xs text-gray-500 mt-1">Min</span>
        </div>
        <div className="flex flex-col items-center">
          <div className="bg-[#eb3223] text-white px-2.5 py-1.5 rounded-lg font-bold text-lg min-w-[40px] text-center">
            {String(timeLeft.seconds).padStart(2, '0')}
          </div>
          <span className="text-xs text-gray-500 mt-1">Sec</span>
        </div>
      </div>
    </div>
  );
}
