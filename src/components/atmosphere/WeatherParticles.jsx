import { useMemo } from 'react';
import { getWeatherCondition } from '@/lib/utils';

function RainParticles() {
  const drops = useMemo(
    () =>
      Array.from({ length: 40 }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        delay: Math.random() * 2,
        duration: 0.5 + Math.random() * 0.5,
        opacity: 0.2 + Math.random() * 0.4,
      })),
    []
  );

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden -z-[5]">
      {drops.map((drop) => (
        <div
          key={drop.id}
          className="absolute w-[1px] h-[15px] bg-blue-200/40 rounded-full"
          style={{
            left: `${drop.left}%`,
            opacity: drop.opacity,
            animation: `rainFall ${drop.duration}s linear ${drop.delay}s infinite`,
          }}
        />
      ))}
    </div>
  );
}

function SnowParticles() {
  const flakes = useMemo(
    () =>
      Array.from({ length: 30 }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        delay: Math.random() * 5,
        duration: 4 + Math.random() * 4,
        size: 2 + Math.random() * 4,
        opacity: 0.3 + Math.random() * 0.5,
      })),
    []
  );

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden -z-[5]">
      {flakes.map((flake) => (
        <div
          key={flake.id}
          className="absolute rounded-full bg-white"
          style={{
            left: `${flake.left}%`,
            width: flake.size,
            height: flake.size,
            opacity: flake.opacity,
            animation: `snowFall ${flake.duration}s linear ${flake.delay}s infinite`,
          }}
        />
      ))}
    </div>
  );
}

function StormParticles() {
  return (
    <>
      <RainParticles />
      <div className="fixed inset-0 pointer-events-none -z-[5]">
        <div
          className="absolute inset-0 bg-white"
          style={{
            animation: 'lightning 6s ease-in-out 2s infinite',
          }}
        />
        <div
          className="absolute inset-0 bg-white"
          style={{
            animation: 'lightning 8s ease-in-out 5s infinite',
          }}
        />
      </div>
    </>
  );
}

function SunnyParticles() {
  return (
    <div className="fixed inset-0 pointer-events-none -z-[5]">
      <div
        className="absolute top-[-20%] right-[-10%] w-[60vw] h-[60vw] rounded-full animate-pulse-glow"
        style={{
          background: 'radial-gradient(circle, rgba(251,191,36,0.12) 0%, transparent 70%)',
        }}
      />
    </div>
  );
}

export default function WeatherParticles({ weatherCode }) {
  const condition = getWeatherCondition(weatherCode);
  const theme = condition?.theme;

  // Respect user preference for reduced motion
  const prefersReducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (prefersReducedMotion) return null;

  switch (theme) {
    case 'rainy':
      return <RainParticles />;
    case 'snowy':
      return <SnowParticles />;
    case 'stormy':
      return <StormParticles />;
    case 'sunny':
      return <SunnyParticles />;
    default:
      return null;
  }
}
