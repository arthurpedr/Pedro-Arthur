
import { useMemo } from "react";

export default function StarsBackground() {
  const stars = useMemo(
    () =>
      Array.from({ length: 120 }, (_, i) => ({
        id: i,
        left: `${Math.random() * 100}%`,
        top: `${Math.random() * 100}%`,
        size: Math.random() * 2 + 1,
        duration: `${Math.random() * 4 + 2}s`,
        delay: `${Math.random() * 5}s`,
      })),
    []
  );

  const shootingStars = useMemo(
    () =>
      Array.from({ length: 4 }, (_, i) => ({
        id: i,
        left: `${Math.random() * 85}%`,
        top: `${Math.random() * 60}%`,
        delay: `${Math.random() * 15}s`,
        duration: `${Math.random() * 2 + 3}s`,
      })),
    []
  );

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 overflow-hidden pointer-events-none z-0"
    >
      {/* Estrelas */}
      {stars.map((star) => (
        <span
          key={star.id}
          className="absolute block rounded-full bg-white animate-twinkle shadow-[0_0_6px_#00D9FF]"
          style={{
            left: star.left,
            top: star.top,
            width: `${star.size}px`,
            height: `${star.size}px`,
            animationDuration: star.duration,
            animationDelay: star.delay,
          }}
        />
      ))}

      {/* Estrelas cadentes */}
      {shootingStars.map((star) => (
        <span
          key={star.id}
          className="absolute block h-0.5 w-30 rounded-full bg-linear-to-r from-transparent via-cyan-400 to-white shadow-[0_0_8px_#00D9FF] animate-shooting"
          style={{
            left: star.left,
            top: star.top,
            animationDelay: star.delay,
            animationDuration: star.duration,
          }}
        />
      ))}
    </div>
  );
}
