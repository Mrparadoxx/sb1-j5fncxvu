import { useEffect, useRef, useState } from 'react';
import { Globe } from 'lucide-react';

export default function AnnouncementBar() {
  const [translateY, setTranslateY] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(true);
  const [isPaused, setIsPaused] = useState(false);
  const intervalRef = useRef<number | null>(null);

  useEffect(() => {
    if (!isPaused) {
      intervalRef.current = window.setInterval(() => {
        setIsTransitioning(true);
        setTranslateY((prev) => {
          const next = prev - 34;
          if (next <= -34) {
            setTimeout(() => {
              setIsTransitioning(false);
              setTranslateY(0);
            }, 500);
            return next;
          }
          return next;
        });
      }, 2000);
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isPaused]);

  const handleMouseEnter = () => {
    setIsPaused(true);
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }
  };

  const handleMouseLeave = () => {
    setIsPaused(false);
  };

  return (
    <div
      className="bg-black text-white h-[34px] w-full overflow-hidden relative flex items-start justify-center"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <div
        className={isTransitioning ? 'transition-transform duration-500 ease-in-out' : ''}
        style={{ transform: `translateY(${translateY}px)` }}
      >
        <div className="h-[34px] flex items-center justify-center">
          <p className="text-[10px] uppercase tracking-wider leading-[18px]">
            FREE SHIPPING ON ORDERS OVER $150
          </p>
        </div>
        <div className="h-[34px] flex items-center justify-center">
          <p className="text-[10px] uppercase tracking-wider leading-[18px]">
            FREE SHIPPING ON ORDERS OVER $150
          </p>
        </div>
      </div>

      <button className="absolute right-4 hover:opacity-70 transition-opacity">
        <Globe className="w-3.5 h-3.5" />
      </button>
    </div>
  );
}
